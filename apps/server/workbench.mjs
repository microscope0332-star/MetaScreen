import { randomUUID } from 'node:crypto';
import { transaction } from '@metascreen/database';
import { validateCriteria } from '@metascreen/moonbit-core';
import { audit } from '../../packages/database/hybrid.mjs';
import { statistics } from '../../packages/database/literature.mjs';
import { exportsFor } from './exports.mjs';
import { MCPError } from '@metascreen/noteexpress-adapter';
import { localRoutes } from './local.mjs';

const base = '/api/projects/:project';
// Only current, successful direct decisions leave the manual queue automatically.
const automatic = `(w.machine IN ('KEEP','EXCLUDE_SUGGESTED') AND (w.human IS NULL OR w.human='undo')
 AND w.task IS NOT 'FAILED' AND EXISTS (SELECT 1 FROM screening_decisions d
 JOIN effective_decisions e ON e.id=d.id WHERE d.id=w.run AND NOT e.needs_reevaluation AND d.snapshot->>'modelDirect'=1))`;
const pending = "(human IS NULL OR human IN ('undo','check')) AND NOT "+automatic;
const text = (v, max) => typeof v === 'string' && v.trim() && v.length <= max;
function check(v, code = 'invalid_request') {
  if (!v) throw Error(code);
}
export function catalog(db, p) {
  return db
    .prepare(
      `SELECT v.id,v.version,v.document_id documentId,d.filename,v.payload->>'status' status,
 v.payload->'$.ir.tags' tags FROM criteria_versions v JOIN criteria_documents d ON d.id=v.document_id
 WHERE d.project_id=? ORDER BY v.rowid DESC`,
    )
    .all(p)
    .map((v) => ({ ...v, tags: JSON.parse(v.tags) ?? [] }));
}
function listing(db, p, q) {
  const args = [p],
    parts = ['w.project_id=?'];
  const { page = '1', query, type, state, tag, batch, queue, missing } = q;
  check(
    /^[1-9]\d{0,6}$/.test(page) && Object.values(q).every((v) => typeof v === 'string' && v.length <= 1000),
  );
  if (query) {
    parts.push(
      "(instr(lower(w.title),lower(?)) OR instr(lower(r.abstract),lower(?)) OR instr(lower(r.payload->>'doi'),lower(?)) OR instr(r.payload->>'pmid',?))",
    );
    args.push(query, query, query, query);
  }
  if (type) {
    parts.push("EXISTS(SELECT 1 FROM json_each(r.payload,'$.publicationTypes') WHERE value=?)");
    args.push(type);
  }
  if (batch) {
    parts.push('w.batch_id=?');
    args.push(batch);
  }
  if (missing) parts.push('missing=1');
  if (queue) parts.push('run IS NOT NULL');
  if (state) {
    const filters = {
      pending,
      title_citation: automatic + ` AND w.machine='EXCLUDE_SUGGESTED'
        AND length(trim(coalesce(r.abstract,'')))>0
        AND EXISTS(SELECT 1 FROM screening_decisions d WHERE d.id=w.run
          AND d.snapshot->>'$.clinical.validation'='model_direct'
          AND json_array_length(d.snapshot,'$.decision.evidence')>0
          AND NOT EXISTS(SELECT 1 FROM json_each(d.snapshot,'$.decision.evidence') ev
            WHERE ev.value->>'$.span.field' IS NOT 'title'))`,
      initial_review: pending+" AND w.machine='REVIEW_REQUIRED' AND EXISTS(SELECT 1 FROM screening_decisions d WHERE d.id=w.run AND d.snapshot->>'$.triage.action'='review')",
      await_fulltext: pending+" AND w.machine='REVIEW_REQUIRED' AND EXISTS(SELECT 1 FROM screening_decisions d WHERE d.id=w.run AND d.snapshot->>'$.triage.action'='fulltext')",
      confirmed: "human IN ('keep','exclude','fulltext')",
      unscreened: "run IS NULL AND task IS NOT 'FAILED'",
      failed: "task='FAILED'",
      check: "human='check'",
      fulltext: "human='fulltext'",
    };
    if (Object.hasOwn(filters, state)) parts.push(filters[state]);
    else {
      parts.push('machine=?');
      args.push(state);
    }
  }
  if(q.initialLabel){
    parts.push(`EXISTS(SELECT 1 FROM screening_decisions d,json_each(d.snapshot,'$.machineTags') m
     WHERE d.id=w.run AND w.machine='EXCLUDE_SUGGESTED' AND
     w.vid||'/'||(m.value->>'reasonCode')||'/'||(m.value->>'detail')=?)`);
    args.push(q.initialLabel);
  }
  if (tag) {
    parts.push(`(main=? OR primary_code=? OR EXISTS(SELECT 1 FROM json_each(extra) WHERE value->>'reasonCode'=?)
 OR EXISTS(SELECT 1 FROM json_each(secondary) WHERE value=?))`);
    args.push(tag, tag, tag, tag);
  }
  const from = ' FROM work_records w JOIN literature_records r ON r.id=w.id WHERE ' + parts.join(' AND ');
  const total = db.prepare('SELECT count(*) n' + from).get(...args).n;
  const items = db
    .prepare(
      `SELECT w.*,r.payload->>'year' year,r.payload->>'doi' doi,r.payload->>'pmid' pmid,
 r.payload->'publicationTypes' types,
 (SELECT snapshot->>'$.machineTags[0].display' FROM screening_decisions WHERE id=w.run) machineReason` +
        from +
        ' ORDER BY seq LIMIT 25 OFFSET ?',
    )
    .all(...args, (page - 1) * 25);
  return { total, items };
}
function labelCounts(db,p){
 return db.prepare(`SELECT w.vid,v.version,w.vid||'/'||(m.value->>'reasonCode')||'/'||(m.value->>'detail') code,
 m.value->>'explanation' label, count(DISTINCT w.id) n
 FROM work_records w JOIN screening_decisions d ON d.id=w.run JOIN criteria_versions v ON v.id=w.vid,
 json_each(d.snapshot,'$.machineTags') m
 WHERE w.project_id=? AND w.machine='EXCLUDE_SUGGESTED' AND m.value->>'detail' IS NOT NULL
 AND m.value->>'reasonCode' IS NOT NULL GROUP BY 3,4 ORDER BY n DESC,label`).all(p);
}
export function report(db, p) {
  const rows = db.prepare('SELECT w.*,'+automatic+' autoDecision FROM work_records w WHERE w.project_id=?').iterate(p);
  const result = {
    ...statistics(db, p),
    screened: 0,
    keep: 0,
    exclude: 0,
    pending: 0,
    autoExclude: 0,
    autoKeep: 0,
    fulltext: 0,
    failed: 0,
    machine: { KEEP: 0, EXCLUDE_SUGGESTED: 0, REVIEW_REQUIRED: 0 },
    reasons: [],
    fullTextStage: { completed: false, excluded: null, included: null },
  };
  const reasons = new Map();
  function count(vid, code, kind) {
    const key = vid + ':' + (code ?? '');
    if (!reasons.has(key)) reasons.set(key, { vid, code, machine: 0, secondary: 0, human: 0, additional: 0 });
    reasons.get(key)[kind]++;
  }
  for (const r of rows) {
    if (r.task === 'FAILED') result.failed++;
    if (!r.run) continue;
    result.screened++;
    result.machine[r.machine]++;
    if (r.machine === 'EXCLUDE_SUGGESTED') {
      count(r.vid, r.main, 'machine');
      for (const e of JSON.parse(r.extra ?? '[]')) count(r.vid, e.reasonCode, 'secondary');
    }
    if(r.autoDecision){
      if(r.machine==='EXCLUDE_SUGGESTED') result.autoExclude++;
      else result.autoKeep++;
    } else if (r.human === 'exclude') {
      result.exclude++;
      count(r.vid, r.primary_code, 'human');
      for (const code of JSON.parse(r.secondary)) count(r.vid, code, 'additional');
    } else if (r.human === 'keep' || r.human === 'fulltext') {
      result.keep++;
      if (r.human === 'fulltext') result.fulltext++;
    } else result.pending++;
  }
  result.reasons = [...reasons.values()];
  result.initialLabels=labelCounts(db,p);
  result.cost = db
    .prepare(
      `SELECT coalesce(sum(calls),0) calls,coalesce(sum(charged),0) charged,
 coalesce(sum(elapsed+max(0,?-coalesce(active_since,?))),0) durationMs FROM batch_settings WHERE project_id=?`,
    )
    .get(Date.now(), Date.now(), p);
  Object.assign(
    result.cost,
    db
      .prepare(
        `SELECT coalesce(sum(input),0) input,coalesce(sum(output),0) output,coalesce(sum(input+output),0) tokens,count(*) FILTER(WHERE input IS NULL) unknown
 FROM model_calls c JOIN batch_settings b USING(job_id) WHERE b.project_id=?`,
      )
      .get(p),
  );
  const rates = db
    .prepare('SELECT input_rate inputRate,output_rate outputRate FROM projects WHERE id=?')
    .get(p);
  Object.assign(result.cost, rates, {
    estimatedCNY:
      rates.inputRate === null || rates.outputRate === null
        ? null
        : (rates.inputRate * result.cost.input + rates.outputRate * result.cost.output) / 1e6,
  });
  result.flow = [
    ['导入', result.total],
    ['去重移出', result.merged],
    ['待初筛文献池', result.active],
    ['题摘初筛完成', result.screened],
    ['待人工审核', result.pending],
    ['人工初筛排除', result.exclude],
    ...(result.autoExclude?[['机器直接排除',result.autoExclude]]:[]),
    ['转入全文', result.keep+result.autoKeep],
    ['全文排除', null],
    ['最终纳入', null],
  ];
  return result;
}

function decide(db, p, body) {
  const { items, action, reason, reviewer, primary = null, secondary = [], confirmed } = body ?? {};
  const truths = { keep: 'TRUE', exclude: 'FALSE', fulltext: 'UNKNOWN', check: 'UNKNOWN', undo: 'UNKNOWN' };
  check(
    Array.isArray(items) &&
      items.length >= 1 &&
      items.length <= 200 &&
      Object.hasOwn(truths, action) &&
      text(reviewer, 160) &&
      text(reason, 2000),
  );
  check(
    Array.isArray(secondary) &&
      secondary.length <= 512 &&
      new Set(secondary).size === secondary.length &&
      !secondary.includes(primary),
  );
  check(action === 'exclude' || (!primary && !secondary.length));
  check(
    items.length === 1 || (['exclude', 'keep', 'check', 'fulltext'].includes(action) && confirmed === true),
  );
  return transaction(db, () => {
    const insert = db.prepare(
      'INSERT INTO human_reviews(id,decision_id,truth,reason,reviewer,created_at,action,primary_code,secondary) VALUES(?,?,?,?,?,?,?,?,?)',
    );
    for (const item of items) {
      check(text(item?.id, 64));
      const row = db
        .prepare(
          `SELECT w.*,d.job_id,v.payload->'$.ir.tags' tags,d.snapshot->'$.machineTags' machineTags FROM work_records w
 JOIN screening_decisions d ON d.id=w.run JOIN criteria_versions v ON v.id=w.vid WHERE w.project_id=? AND w.id=?`,
        )
        .get(p, item.id);
      check(row && row.run === item.run && row.revision === item.revision, 'review_changed');
      const active = row.human && row.human !== 'undo';
      if (action === 'undo') check(active);
      if (items.length > 1 || (action === 'exclude' && body.useMachine))
        check(!active && (action !== 'exclude' || row.machine === 'EXCLUDE_SUGGESTED'), 'review_changed');
      const code = action === 'exclude' && body.useMachine ? row.main : primary;
      const tags = JSON.parse(row.tags).filter((t) => t.status === 'enabled');
      // A generated group code is valid only on the decision that produced it.
      if(code && code===row.main && /^gate_(?:[PICODN]|G[1-9][0-9]?)$/.test(code) &&
        JSON.parse(row.machineTags??'[]').some(t=>t.reasonCode===code&&'gate_'+t.criterionId===code))
        tags.push({reasonCode:code});
      check(
        [...(code === null ? [] : [code]), ...secondary].every((c) => tags.some((t) => t.reasonCode === c)) &&
          !secondary.includes(code),
        'invalid_tags',
      );

      const id = randomUUID();
      insert.run(
        id,
        row.run,
        truths[action],
        reason.trim(),
        reviewer.trim(),
        new Date().toISOString(),
        action,
        code,
        JSON.stringify(secondary),
      );
      audit(db, p, row.job_id, 'human_review', {
        recordId: row.id,
        decisionId: row.run,
        reviewId: id,
        previousReviewId: row.revision,
        action,
      });
    }
    return { saved: items.length };
  });
}
export async function workbench(app, opts) {
  const { db } = opts;
  app.setErrorHandler((e, req, reply) => {
    const status = e instanceof MCPError && e.message.startsWith('mcp_') ? (['mcp_network','mcp_timeout'].includes(e.message)?503:409) : {
      invalid_request: 400,
      invalid_tags: 400,
      review_changed: 409,
      not_found: 404,
      mcp_unavailable: 503,
      backup_unavailable: 409,
      project_changed: 409,
    }[e.message];
    if (!status) throw e;
    reply.code(status).send({ error: { code: e.message, requestId: req.id } });
  });
  app.addHook('preHandler', async (req) => {
    if (req.params.project && !db.prepare('SELECT 1 FROM projects WHERE id=?').get(req.params.project))
      throw Error('not_found');
  });
  localRoutes(app, opts);
  app.get('/api/workspace', () =>
    db
      .prepare(
        'SELECT id,name,topic,archived,created_at createdAt FROM projects ORDER BY archived,rowid DESC',
      )
      .all(),
  );
  app.post(base + '/profile', (req) => {
    const { name, topic, archived, previous } = req.body ?? {};
    check(
      text(name, 160) &&
        typeof topic === 'string' &&
        topic.length <= 2000 &&
        [0, 1].includes(archived) &&
        previous,
    );
    const r = db
      .prepare(
        'UPDATE projects SET name=?,topic=?,archived=? WHERE id=? AND name=? AND topic=? AND archived=?',
      )
      .run(
        name.trim(),
        topic.trim(),
        archived,
        req.params.project,
        previous.name,
        previous.topic,
        previous.archived,
      );
    check(r.changes, 'project_changed');
    return { saved: true };
  });
  app.get(base + '/records', (req) => listing(db, req.params.project, req.query));
  app.get(base + '/types', (req) =>
    db
      .prepare(
        "SELECT DISTINCT value FROM literature_records,json_each(payload,'$.publicationTypes') WHERE project_id=? ORDER BY value",
      )
      .all(req.params.project)
      .map((r) => r.value),
  );
  app.get(base + '/catalog', (req) => catalog(db, req.params.project));
  app.post(base + '/validate', { bodyLimit: 512 * 1024 }, (req) => {
    const row = db
      .prepare(
        'SELECT v.id,v.version,v.payload FROM criteria_versions v JOIN criteria_documents d ON v.document_id=d.id WHERE v.id=? AND d.project_id=?',
      )
      .get(req.body?.id ?? '', req.params.project);
    check(row);
    return validateCriteria(
      { id: row.id, version: row.version, ...JSON.parse(row.payload) },
      req.body.scopes,
    );
  });
  app.post(base + '/pricing', (req) => {
    const { inputRate, outputRate } = req.body ?? {};
    check([inputRate, outputRate].every((x) => x === null || (Number.isFinite(x) && x >= 0 && x <= 1e9)));
    db.prepare('UPDATE projects SET input_rate=?,output_rate=? WHERE id=?').run(
      inputRate,
      outputRate,
      req.params.project,
    );
    return { saved: true };
  });
  app.get(base + '/initial-labels', (req) => labelCounts(db,req.params.project));
  app.get(base + '/report', (req) => report(db, req.params.project));
  app.post(base + '/decide', { bodyLimit: 512 * 1024 }, (req) => decide(db, req.params.project, req.body));
  app.get(base + '/download/:kind', (req, reply) =>
    exportsFor(db, req.params.project, req.params.kind, reply, report, catalog),
  );
}
