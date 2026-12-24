import { randomUUID } from 'node:crypto';
import { transaction } from '@metascreen/database';
import { check, digest, MCPError } from '@metascreen/noteexpress-adapter';
import { metadata } from './ne-import.mjs';

const json = JSON.stringify;
const statuses = { keep: 'KEEP', exclude: 'EXCLUDE', check: 'REVIEW', fulltext: 'FULLTEXT' };
export function tagFor(p, w) {
  const code = w.human === 'exclude' && w.primary_code ? '_' + w.primary_code : '';
  return statuses[w.human]
    ? 'MetaScreen_' + p + '_' + statuses[w.human] + code + '_V' + w.version + '_' + w.vid
    : null;
}
const delta = (before, after) => ({
  add: after.filter((t) => !before.includes(t)),
  remove: before.filter((t) => !after.includes(t)),
});
function state(row) {
  const raw = row.fields.Tags;
  const values =
    raw == null || raw === ''
      ? []
      : Array.isArray(raw)
        ? raw
        : typeof raw === 'string'
          ? raw.split(';')
          : null;
  check(
    values &&
      values.every((t) => typeof t === 'string' && t && t === t.trim() && !/[;\r\n\0]/.test(t)) &&
      new Set(values.map((t) => t.toLowerCase())).size === values.length,
    'mcp_tags',
  );
  return {
    tags: values.sort(),
    content: digest(metadata(row)),
    memo: digest([row.fields.Memo ?? null, row.notes ?? []]),
    fingerprint: digest(row),
  };
}
const same = (a, b) => json(a) === json(b);
function local(db, p, id) {
  return db
    .prepare(
      `SELECT w.id,w.title,w.human,w.primary_code,w.revision,w.vid,e.version,e.needs_reevaluation,
   n.library_key,n.library_id,n.external_record_id uid,n.content_hash,
   (SELECT payload->>'labelZh' FROM reason_labels WHERE criteria_version_id=w.vid AND reason_code=w.primary_code) reasonLabel
   FROM work_records w LEFT JOIN effective_decisions e ON w.run=e.id
   LEFT JOIN ne_links n ON n.project_id=w.project_id AND n.record_id=w.id
   WHERE w.project_id=? AND w.id=?`,
    )
    .get(p, id);
}
function lastSuccess(db, p, id) {
  return db
    .prepare(
      `SELECT l.sync_job_id,l.after_state,i.plan FROM external_sync_logs l JOIN ne_items i
    ON i.sync_job_id=l.sync_job_id AND i.record_id=l.record_id
    WHERE l.project_id=? AND l.record_id=? AND l.status='VERIFIED' ORDER BY l.id DESC LIMIT 1`,
    )
    .get(p, id);
}
function expected(db, p, w, before, source) {
  check(before.content === w.content_hash, 'mcp_changed');
  const last = lastSuccess(db, p, w.id);
  const prior = last && JSON.parse(last.plan);
  const owned = prior?.next ?? null;
  const reserved = before.tags.filter((t) =>
    t.toLowerCase().startsWith(('MetaScreen_' + p + '_').toLowerCase()),
  );
  check(same(reserved, owned ? [owned] : []), 'mcp_ownership');
  let next;
  if (source) {
    check(last?.sync_job_id === source && same(JSON.parse(last.after_state), before), 'mcp_changed');
    next = prior.owned;
  } else {
    next = tagFor(p, w);
    check(next && w.revision && w.version && !w.needs_reevaluation, 'mcp_review');
    check(/^[a-zA-Z0-9_-]{1,120}$/.test(next), 'mcp_tag_format');
  }
  const target = before.tags.filter((t) => t !== owned);
  if (next) target.push(next);
  target.sort();
  return {
    before,
    owned,
    next,
    target,
    changes: delta(before.tags, target),
    localHash: digest(w),
    previous: last?.sync_job_id ?? null,
  };
}
function params(lib, uid) {
  return { library_id: lib.id, uid, main_fields_only: false };
}
async function validatePatch(m, lib, uid, target) {
  const args = params(lib, uid);
  const editable = await m.call('noteexpress_update_ref', { ...args, action: 'list_editable' });
  check(
    editable.editable_fields?.some((f) => f.title === 'Tags' && f.type === 'string_list'),
    'mcp_tags',
  );
  const patch = { ...args, action: 'update', fields: { Tags: target.join(';') } };
  const dry = await m.call('noteexpress_update_ref', { ...patch, dry_run: true });
  check(dry.validated === true, 'mcp_dry_run');
  return patch;
}
function log(db, job, item, status, error = null, before = null, after = null) {
  const { id, uid, changes } = item;
  db.prepare(
    `INSERT INTO external_sync_logs(project_id,record_id,system,operation,external_id,status,at,
    sync_job_id,expected_changes,actual_changes,before_state,after_state,error_reason)
    VALUES(?,?,'NoteExpress',?,?,?,?,?,?,?,?,?,?)`,
  ).run(
    job.project_id,
    id,
    job.operation,
    uid,
    status,
    Date.now(),
    job.sync_job_id,
    json(changes ?? null),
    before && after ? json(delta(before.tags, after.tags)) : null,
    json(before ?? item.before ?? null),
    json(after),
    error,
  );
}
export function loadJob(db, p, jobId) {
  const job = db.prepare('SELECT * FROM ne_jobs WHERE project_id=? AND sync_job_id=?').get(p, jobId);
  check(job, 'not_found');
  const items = db
    .prepare(
      `SELECT status,plan,(SELECT error_reason FROM external_sync_logs l
    WHERE l.sync_job_id=i.sync_job_id AND l.record_id=i.record_id ORDER BY l.id DESC LIMIT 1) error
    FROM ne_items i WHERE project_id=? AND sync_job_id=? ORDER BY rowid`,
    )
    .all(p, jobId)
    .map(({ status, plan, error }) => ({ ...JSON.parse(plan), status, error }));
  return { ...job, items };
}
export async function preview(db, p, m, { key, ids, source = null }) {
  check(m.capabilities.tags, 'mcp_schema');
  const lib = await m.guard(key);
  check(
    Array.isArray(ids) &&
      ids.length &&
      ids.length <= 200 &&
      new Set(ids).size === ids.length &&
      ids.every((v) => typeof v === 'string'),
    'mcp_selection',
  );
  if (source !== null) {
    check(typeof source === 'string' && source, 'mcp_selection');
    const orig = loadJob(db, p, source);
    check(
      orig.operation === 'sync' &&
        orig.library_key === key &&
        ids.every((id) => orig.items.some((i) => i.id === id && i.status === 'VERIFIED')),
      'mcp_selection',
    );
  }
  const job = { project_id: p, sync_job_id: randomUUID(), operation: source ? 'undo' : 'sync' };
  const items = [];
  for (const id of ids) {
    const w = local(db, p, id);
    check(w, 'mcp_selection');
    const item = {
      id,
      title: w.title,
      uid: w.uid,
      version: w.vid,
      revision: w.revision,
      reason: w.reasonLabel,
    };
    try {
      check(w.uid && w.library_key === key && w.library_id === lib.id, 'mcp_unmatched');
      if (!source) check(statuses[w.human] && w.revision && !w.needs_reevaluation, 'mcp_review');
      const before = state(await m.get(lib.id, w.uid));
      Object.assign(item, expected(db, p, w, before, source));
      if (same(before.tags, item.target)) item.status = 'UNCHANGED';
      else {
        await validatePatch(m, lib, w.uid, item.target);
        item.status = 'READY';
      }
    } catch (e) {
      if (!(e instanceof MCPError)) throw e;
      item.status = 'BLOCKED';
      item.error = e.message;
    }
    items.push(item);
  }
  transaction(db, () => {
    db.prepare('INSERT INTO ne_jobs VALUES(?,?,?,?,?,?,?)').run(
      job.sync_job_id,
      p,
      lib.id,
      key,
      job.operation,
      source,
      Date.now(),
    );
    for (const { status, error, ...item } of items) {
      db.prepare('INSERT INTO ne_items VALUES(?,?,?,?,?,?)').run(
        p,
        job.sync_job_id,
        item.id,
        item.uid,
        json(item),
        status,
      );
      log(db, job, item, status, error);
    }
  });
  return loadJob(db, p, job.sync_job_id);
}

const reason = (e) => (e instanceof MCPError ? e.message : 'mcp_data');
const matches = (item, after) =>
  after &&
  same(after.tags, item.target) &&
  after.content === item.before.content &&
  after.memo === item.before.memo;
export async function execute(db, p, m, { jobId, id, key, confirmed, retry = false, reconcile = false }) {
  check(confirmed === true && typeof jobId === 'string' && typeof id === 'string', 'mcp_confirmation');
  const job = loadJob(db, p, jobId),
    item = job.items.find((x) => x.id === id);
  check(item && job.library_key === key && m.capabilities.tags, 'mcp_selection');
  if (item.status === 'VERIFIED') return item;
  const lib = await m.guard(key);
  check(lib.id === job.library_id, 'mcp_library');
  const finish = (status, error, before, after) =>
    transaction(db, () => {
      const r = db
        .prepare(
          "UPDATE ne_items SET status=? WHERE sync_job_id=? AND record_id=? AND status IN ('RUNNING','UNCERTAIN')",
        )
        .run(status, jobId, id);
      check(r.changes, 'mcp_busy');
      log(db, job, item, status, error, before, after);
      return { ...item, status, error };
    });
  if (reconcile === true) {
    check(['UNCERTAIN', 'RUNNING'].includes(item.status), 'mcp_selection');
    const started = db
      .prepare(
        "SELECT max(at) t FROM external_sync_logs WHERE sync_job_id=? AND record_id=? AND status='RUNNING'",
      )
      .get(jobId, id);
    check(item.status === 'UNCERTAIN' || Date.now() - started.t > 300000, 'mcp_busy');
    const after = state(await m.get(lib.id, item.uid));
    // A lost response cannot establish ownership. Require manual inspection, never replay.
    return finish('CONFLICT', matches(item, after) ? 'mcp_uncertain' : 'mcp_changed', item.before, after);
  }
  check(item.status === (retry === true ? 'FAILED' : 'READY'), 'mcp_selection');
  transaction(db, () => {
    check(
      !db
        .prepare(
          `SELECT 1 FROM ne_items i JOIN ne_jobs j USING(sync_job_id)
      WHERE j.library_id=? AND i.external_record_id=? AND i.status IN ('RUNNING','UNCERTAIN')`,
        )
        .get(lib.id, item.uid),
      'mcp_busy',
    );
    check(
      db
        .prepare("UPDATE ne_items SET status='RUNNING' WHERE sync_job_id=? AND record_id=? AND status=?")
        .run(jobId, id, item.status).changes,
      'mcp_busy',
    );
    log(db, job, item, 'RUNNING');
  });
  let sent = false,
    before,
    after;
  try {
    const patch = await validatePatch(m, lib, item.uid, item.target);
    await m.guard(key);
    before = state(await m.get(lib.id, item.uid));
    const w = local(db, p, id);
    check(w && digest(w) === item.localHash && same(before, item.before), 'mcp_changed');
    const plan = expected(db, p, w, before, job.source_job);
    check(plan.previous === item.previous && same(plan.target, item.target), 'mcp_changed');
    sent = true;
    let failure;
    try {
      await m.call('noteexpress_update_ref', patch);
    } catch (e) {
      failure = reason(e);
    }
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await m.guard(key);
        after = state(await m.get(lib.id, item.uid));
        if (matches(item, after) || !same(after, before)) break;
      } catch (e) {
        if (attempt === 2) throw e;
      }
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    if (matches(item, after) && !failure) return finish('VERIFIED', null, before, after);
    if (failure && ['mcp_timeout', 'mcp_network', 'mcp_busy'].includes(failure))
      return finish('UNCERTAIN', failure, before, after);
    return finish(same(before, after) ? 'FAILED' : 'CONFLICT', failure ?? 'mcp_readback', before, after);
  } catch (e) {
    return finish(
      sent
        ? 'UNCERTAIN'
        : ['mcp_changed', 'mcp_ownership', 'mcp_library', 'mcp_identity'].includes(reason(e))
          ? 'CONFLICT'
          : 'FAILED',
      reason(e),
      before,
      after,
    );
  }
}
