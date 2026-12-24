import { tagFor } from './ne-sync.mjs';
import { Readable } from 'node:stream';

function csv(...values) {
  return (
    values
      .map((v) => {
        let s = String(v ?? '');
        if (/^[\s\p{Cf}]*[=+@\-＝＋＠－]|^[\t\r\n]/u.test(s)) s = "'" + s;
        return '"' + s.replaceAll('"', '""') + '"';
      })
      .join(',') + '\r\n'
  );
}
function ris(record, labels, note = '') {
  const tag = (k, v) => (v ? k + '  - ' + String(v).replace(/[\r\n\u2028\u2029]+/g, ' ') + '\r\n' : '');
  const r = record;
  return (
    tag('TY', r.journal ? 'JOUR' : 'GEN') +
    tag('TI', r.title) +
    r.authors.map((a) => tag('AU', a)).join('') +
    tag('PY', r.year) +
    tag('JO', r.journal) +
    tag('DO', r.doi) +
    tag('AN', r.pmid) +
    tag('LA', r.language) +
    tag('AB', r.abstract) +
    tag('N1', note) +
    [...r.keywords, ...labels].map((k) => tag('KW', k)).join('') +
    'ER  - \r\n\r\n'
  );
}
export function exportsFor(db, p, kind, reply, report, catalog) {
  const formats = {
    exchange: 'ris',
    keep: 'ris',
    exclude: 'ris',
    review: 'ris',
    mapping: 'csv',
    results: 'csv',
    records: 'ris',
    criteria: 'csv',
    reviews: 'csv',
    reasons: 'csv',
    report: 'json',
    flow: 'json',
    versions: 'json',
    audit: 'json',
    archive: 'json',
    diagnostics: 'json',
  };
  if (!Object.hasOwn(formats, kind)) throw Error('not_found');
  const ext = formats[kind];
  reply
    .type(
      {
        csv: 'text/csv; charset=utf-8',
        json: 'application/json',
        ris: 'application/x-research-info-systems',
      }[ext],
    )
    .header('content-disposition', 'attachment; filename="metascreen-' + kind + '.' + ext + '"')
    .header('cache-control', 'no-store');
  const versions = catalog(db, p);
  const tagMap = new Map(versions.flatMap((v) => v.tags.map((t) => [v.id + t.reasonCode, t.labelZh])));
  const label = (v, c) => tagMap.get(v + c) ?? c ?? '';
  if (kind === 'report') return { ...report(db, p), versions };
  if (kind === 'flow')
    return { stage: 'title_abstract', nodes: report(db, p).flow, fullTextCompleted: false };
  if (kind === 'versions')
    return db
      .prepare(
        'SELECT v.id,v.version,d.filename,v.document_id,v.payload FROM criteria_versions v JOIN criteria_documents d ON d.id=v.document_id WHERE d.project_id=?',
      )
      .all(p)
      .map(({ payload, ...r }) => ({ ...r, ...JSON.parse(payload) }));
  if (kind === 'diagnostics')
    return {
      node: process.version,
      sqlite: db.prepare('SELECT sqlite_version() version').get().version,
      migrations: db.prepare('SELECT name FROM migrations').all(),
      jobs: db
        .prepare(
          'SELECT status,reason,calls,charged,elapsed FROM screening_jobs j JOIN batch_settings b ON j.id=b.job_id WHERE j.project_id=?',
        )
        .all(p),
    };
  function* lines() {
    if (['exchange', 'keep', 'exclude', 'review'].includes(kind)) yield '\uFEFF';
    if (ext === 'csv') yield '\uFEFF';
    if (['mapping', 'keep', 'exclude', 'review', 'exchange'].includes(kind)) {
      if (kind === 'mapping')
        yield csv(
          '项目 ID',
          '文献 ID',
          '来源 ID',
          'NoteExpress 库 ID',
          'NoteExpress UID',
          '题名',
          '分集',
          '人工决定',
          '机器建议',
          '主理由代码',
          '主要理由',
          '次要理由',
          '人工说明',
          '版本 ID',
          '拟用标签',
        );
      for (const w of db
        .prepare(
          `SELECT w.*,r.payload,r.external_id,n.library_id,n.external_record_id,e.version,e.needs_reevaluation,
        (SELECT snapshot->>'modelDirect' FROM screening_decisions WHERE id=w.run) directMode,
        (SELECT snapshot->'machineTags' FROM screening_decisions WHERE id=w.run) autoTags
        FROM work_records w JOIN literature_records r ON r.id=w.id
        LEFT JOIN ne_links n ON n.project_id=w.project_id AND n.record_id=w.id
        LEFT JOIN effective_decisions e ON e.id=w.run WHERE w.project_id=? ORDER BY seq`,
        )
        .iterate(p)) {
        const manual = w.human === 'undo' ? null : w.human;
        const auto = w.directMode && !manual && w.task !== 'FAILED' && !w.needs_reevaluation &&
          (w.machine==='EXCLUDE_SUGGESTED'?'exclude':w.machine==='KEEP'?'keep':null);
        const group = auto || (!w.needs_reevaluation && ['keep', 'exclude'].includes(manual) ? manual : 'review');
        const reasons = auto==='exclude'?JSON.parse(w.autoTags??'[]'):[];
        const primary = manual === 'exclude' ? label(w.vid, w.primary_code) : reasons[0]?.display??'';
        const secondary =
          manual === 'exclude' ? JSON.parse(w.secondary ?? '[]').map((c) => label(w.vid, c)) : reasons.slice(1).map(t=>t.display);
        const tag = w.needs_reevaluation ? 'MetaScreen_REEVALUATE' : auto?'MetaScreen_AUTO_'+auto.toUpperCase():tagFor(p, w) || 'MetaScreen_PENDING';
        if (kind === 'mapping')
          yield csv(
            p,
            w.id,
            w.external_id,
            w.library_id,
            w.external_record_id,
            w.title,
            group,
            manual,
            w.machine,
            manual === 'exclude' ? w.primary_code : reasons[0]?.reasonCode??'',
            primary,
            secondary.join(' | '),
            manual ? w.reason : '',
            w.vid,
            tag,
          );
        else if (kind === 'exchange' || kind === group)
          yield ris(
            JSON.parse(w.payload),
            [tag, primary, ...secondary].filter(Boolean),
            [tag, primary, w.vid].filter(Boolean).join(' | '),
          );
      }
      return;
    }
    if (kind === 'reasons') {
      yield csv('规则版本', '标签代码', '名称', '机器主要', '机器次要', '人工主要', '人工次要');
      for (const r of report(db, p).reasons)
        yield csv(
          r.vid,
          r.code,
          label(r.vid, r.code) || '无标签',
          r.machine,
          r.secondary,
          r.human,
          r.additional,
        );
      return;
    }
    const history = ' FROM screening_decisions d JOIN screening_jobs j ON d.job_id=j.id ';
    if (kind === 'archive' || kind === 'audit') {
      yield '[';
      let sep = '';
      const sql =
        kind === 'audit'
          ? 'SELECT * FROM audit_logs WHERE project_id=? ORDER BY id'
          : 'SELECT d.id,d.snapshot' +
            history +
            'WHERE j.project_id=? AND d.snapshot IS NOT NULL ORDER BY d.rowid';
      const get = db.prepare('SELECT * FROM human_reviews WHERE decision_id=? ORDER BY rowid');
      for (const row of db.prepare(sql).iterate(p)) {
        yield (
          sep +
          (kind === 'audit'
            ? JSON.stringify(row)
            : JSON.stringify({ id: row.id, ...JSON.parse(row.snapshot), reviews: get.all(row.id) }))
        );
        sep = ',';
      }
      yield ']';
      return;
    }
    if (kind === 'criteria' || kind === 'reviews') {
      const human = kind === 'reviews';
      yield csv(
        '文献 ID',
        '筛选 ID',
        '版本 ID',
        ...(human
          ? ['日期', '审核人', '操作', '主要标签', '次要标签', '备注', '修订 ID']
          : ['criterion_id', '原始标准', '机器描述', '判断', '解释', '证据']),
      );
      const sql =
        'SELECT d.record_id,d.id run,d.criteria_version_id vid,' +
        (human ? 'h.*' : 'd.snapshot') +
        history +
        (human ? 'JOIN human_reviews h ON h.decision_id=d.id ' : '') +
        'WHERE j.project_id=? AND d.snapshot IS NOT NULL ORDER BY d.rowid' +
        (human ? ',h.rowid' : '');
      for (const r of db.prepare(sql).iterate(p)) {
        const ids = [r.record_id, r.run, r.vid];
        if (human)
          yield csv(
            ...ids,
            r.created_at,
            r.reviewer,
            r.action ?? r.truth,
            label(r.vid, r.primary_code),
            JSON.parse(r.secondary)
              .map((c) => label(r.vid, c))
              .join(' | '),
            r.reason,
            r.id,
          );
        else {
          const snapshot = JSON.parse(r.snapshot);
          const { decision } = snapshot;
          const version = snapshot.clinical?.domainVersion ?? snapshot.version;
          for (const e of decision.evaluations) {
            const rule = version.ir.rules.find((t) => t.id === e.criterionId);
            yield csv(
              ...ids,
              e.criterionId,
              rule?.quote,
              rule?.description,
              e.truth,
              e.reason,
              JSON.stringify(decision.evidence.filter((a) => a.span.criterionId === e.criterionId)),
            );
          }
        }
      }
      return;
    }
    if (kind === 'results')
      yield csv(
        '文献 ID',
        '题名',
        '作者',
        '年份',
        'DOI',
        'PMID',
        '摘要',
        '版本 ID',
        '筛选 ID',
        '机器建议',
        '机器主要',
        '机器次要',
        '人工决定',
        '人工主要',
        '人工次要',
        '备注',
        '最近任务状态',
        '机器排除标签与说明',
        '机器命中标准原文',
        '机器证据编号',
      );
    for (const w of db
      .prepare(
        "SELECT w.*,r.payload,(SELECT snapshot->'machineTags' FROM screening_decisions WHERE id=w.run) machineTags FROM work_records w JOIN literature_records r ON r.id=w.id WHERE w.project_id=? ORDER BY seq",
      )
      .iterate(p)) {
      const machineTags = JSON.parse(w.machineTags ?? '[]');
      const r = JSON.parse(w.payload),
        name = (c) => label(w.vid, c);
      const extra = JSON.parse(w.extra ?? '[]').map((e) => name(e.reasonCode)),
        secondary = JSON.parse(w.secondary ?? '[]').map(name);
      const manual = w.human === 'undo' ? null : w.human;
      if (kind === 'records')
        yield ris(
          r,
          [
            w.machine && '机器/' + w.machine,
            ...machineTags.map(t=>'机器排除建议/'+t.display),
            manual && '人工/' + manual,
            ...(manual === 'exclude' ? [name(w.primary_code), ...secondary] : []),
          ].filter(Boolean),
        );
      else
        yield csv(
          r.id,
          r.title,
          r.authors.join(' | '),
          r.year,
          r.doi,
          r.pmid,
          r.abstract,
          w.vid,
          w.run,
          w.machine,
          name(w.main),
          extra.join(' | '),
          manual,
          name(w.primary_code),
          secondary.join(' | '),
          manual ? w.reason : '',
          w.task,
          machineTags.map(t=>t.display).join(' | '),
          machineTags.map(t=>t.quote).join(' | '),
          machineTags.map(t=>t.evidenceIds.join(',')).join(' | '),
        );
    }
  }
  return reply.send(Readable.from(lines()));
}
