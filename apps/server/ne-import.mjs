import { randomUUID, createHash } from 'node:crypto';
import { transaction } from '@metascreen/database';
import { matchData } from '@metascreen/moonbit-core';
import { fromNoteExpress, abstractStatus } from '@metascreen/literature-parser';
import { validate } from '@metascreen/shared-schema';
import { check, digest } from '@metascreen/noteexpress-adapter';
import { audit } from '../../packages/database/hybrid.mjs';

const sha = (s) => createHash('sha256').update(s).digest('hex');
export function metadata(row) {
  const r = fromNoteExpress(row),
    f = r.fields;
  check(typeof r.abstract === 'string' && typeof r.title === 'string' && r.title.trim());
  return {
    title: r.title,
    authors: r.authors,
    year: Number(String(r.year).match(/\b[12]\d{3}\b/)?.[0]) || null,
    journal: f.Journal || null,
    doi: r.doi || null,
    pmid: r.pmid || null,
    language: f.Language || null,
    keywords: r.keywords,
    abstract: r.abstract,
    template: row.template ?? null,
  };
}
function makeRecord(row, projectId, importBatchId, at) {
  const { template, abstract: text, ...data } = metadata(row);
  const truncated =
    row.abstract_truncated === true ||
    row.truncated === true ||
    /(?:…|\.\.\.|\[truncated\]|摘要截断)\s*$/i.test(text);
  // Keep verbatim offsets even when text contains RIS tags, markup or embedded instructions.
  const start = data.title.length + 1,
    originalRecord = data.title + '\n' + text;
  const parts =
    truncated || !text.trim()
      ? []
      : [
          {
            text,
            field: {},
            map: [
              { start: 0, end: text.length, rawStart: start, rawEnd: originalRecord.length, token: false },
            ],
          },
        ];
  const status = abstractStatus(parts, 'NoteExpress', at);
  if (truncated) status.tags.push('ABSTRACT_TRUNCATED');
  const r = {
    schemaVersion: 1,
    id: randomUUID(),
    projectId,
    importBatchId,
    externalId: row.uid,
    ...data,
    sourceDatabase: 'NoteExpress',
    publicationTypes: [],
    meshTerms: [],
    originalRecord,
    recordHash: sha(originalRecord),
    fieldMap: [
      { key: 'Title', name: 'title', start: 0, end: start - 1 },
      { key: 'Abstract', name: 'abstract', start, end: originalRecord.length },
    ],
    ...status,
  };
  check(validate('LiteratureRecord', r), 'mcp_data');
  return r;
}
// Freeze the requested scope before the first write. Only page digests cross
// the HTTP boundary. Every batch still verifies membership, title and library.
export async function planImport(m, { key, category, total }) {
  check(Number.isSafeInteger(total) && total > 0, 'mcp_count');
  const pages = [], seen = new Set();
  for (let page = 1; page <= Math.ceil(total / 50); page++) {
    const data = await m.page(key, category, page);
    check(data.total === total && data.items.length === Math.min(50, total - seen.size), 'mcp_count');
    for (const { uid } of data.items) {
      check(!seen.has(uid.toLowerCase()), 'mcp_identity');
      seen.add(uid.toLowerCase());
    }
    pages.push(digest([key, category, page, data]));
  }
  check(seen.size === total, 'mcp_count');
  return { pages };
}
export async function importSelected(db, p, m, { key, category, page, selected, pageDigest }) {
  const lib = await m.guard(key);
  const current = await m.page(key, category, page);
  if (pageDigest !== undefined) {
    check(pageDigest === digest([key, category, page, current]), 'mcp_selection');
    selected = current.items.map(x => x.uid);
  }
  check(
    Array.isArray(selected) &&
      selected.length &&
      selected.length <= 50 &&
      new Set(selected).size === selected.length,
    'mcp_selection',
  );
  const rows = [];
  for (const uid of selected) {
    const match = current.items.find((x) => x.uid === uid);
    check(match, 'mcp_selection');
    const r = await m.get(lib.id, uid);
    check(r.fields.Title === match.title, 'mcp_identity');
    rows.push(r);
  }
  await m.guard(key);
  return transaction(db, () => {
    const batch = randomUUID(),
      at = new Date().toISOString();
    const result = {
      requested: selected.length,
      read: rows.length,
      imported: 0,
      unchanged: 0,
      updated: 0,
      conflicts: [],
      warnings: [],
      records: [],
    };
    const fresh = [];
    const snapshot = db.prepare(
      'INSERT INTO ne_snapshots(project_id,record_id,category_id,raw,at) VALUES(?,?,?,?,?)',
    );
    for (const row of rows) {
      const uid = row.uid,
        hash = digest(metadata(row)),
        raw = JSON.stringify(row);
      const link = db
        .prepare('SELECT * FROM ne_links WHERE project_id=? AND library_id=? AND external_record_id=?')
        .get(p, lib.id, uid);
      const r = makeRecord(row, p, batch, at);
      if (r.tags.length) result.warnings.push({ uid, tags: r.tags });
      if (!link) {
        fresh.push({ row, r, hash });
        result.records.push({ uid, id: r.id });
        continue;
      }
      if (link.library_key !== key || link.content_hash !== hash) {
        result.conflicts.push({
          uid,
          id: link.record_id,
          reason: link.library_key !== key ? 'mcp_library' : 'mcp_changed',
        });
        continue;
      }
      result.records.push({ uid, id: link.record_id });
      const prev = db
        .prepare(
          'SELECT category_id,raw FROM ne_snapshots WHERE project_id=? AND record_id=? ORDER BY id DESC LIMIT 1',
        )
        .get(p, link.record_id);
      if (prev.raw === raw && prev.category_id === category) result.unchanged++;
      else {
        snapshot.run(p, link.record_id, category, raw, Date.now());
        result.updated++;
      }
    }
    result.imported = fresh.length;
    if (fresh.length) {
      const bytes = Buffer.from(JSON.stringify(fresh.map((x) => x.row)));
      db.prepare('INSERT INTO literature_imports VALUES (?,?,?,?,?,?,?,?,?,?,?)').run(
        batch,
        p,
        'NoteExpress-' + category + '.json',
        'noteexpress',
        'utf-8',
        at,
        sha(bytes),
        bytes,
        fresh.length,
        fresh.length,
        '[]',
      );
      const insert = db.prepare(
        'INSERT INTO literature_records(id,project_id,external_id,title,abstract,payload,batch_id,ordinal,match_data) VALUES(?,?,?,?,?,?,?,?,?)',
      );
      for (const [i, { row, r, hash }] of fresh.entries()) {
        insert.run(
          r.id,
          p,
          row.uid,
          r.title,
          r.abstract,
          JSON.stringify(r),
          batch,
          i + 1,
          JSON.stringify(matchData(r)),
        );
        db.prepare('INSERT INTO ne_links VALUES(?,?,?,?,?,?)').run(p, r.id, lib.id, key, row.uid, hash);
        snapshot.run(p, r.id, category, JSON.stringify(row), Date.now());
      }
      result.batch = batch;
    }
    check(
      result.requested === result.imported + result.unchanged + result.updated + result.conflicts.length,
      'mcp_count',
    );
    audit(db, p, null, 'noteexpress_import', { ...result, key, category });
    return result;
  });
}
