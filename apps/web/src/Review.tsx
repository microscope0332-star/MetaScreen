import { useState, useEffect } from 'react';
import { Check, X, History } from 'lucide-react';
import { Paper, type Span } from './Library';
import {
  api,
  Badge,
  names,
  useAction,
  useSaved,
  useData,
  ErrorBox,
  Pager,
  date,
  type Entry,
  type Props,
  type Tag,
  type Row,
} from './ui';
const dimensions: Record<string,string> = {P:'人群',I:'干预',C:'对照',O:'结局',D:'研究类型',N:'总人数'};
const explanation: Record<string, string> = {
  model_direct: '模型直接排除', model_support: '模型判断全部初筛条件符合', unsupported_direct: '无可独立判断的初筛条件',
  not_confirmed: '仅一轮提出该排除理由',
  possible_target_endpoint: '题摘还有可能符合标准的结局或未列明的其他结局',
  eligible_age_or_subgroup: '年龄或亚组信息可能符合纳入条件',
  possible_partial_count: '人数可能只对应部分受试者',
  possible_eligible_drug: '题摘存在可能符合标准的用药',
  possible_exposure_contrast: '可能存在剂量或时机对照',
  unverified_anchor: '原句未充分证明本研究满足排除条件',
  model_schema: 'API 返回结构不合格', model_incomplete: 'API 返回不完整', model_invalid_json: 'API 返回无法解析',
  verified: '已通过题摘证据核验', no_inclusion_gate: '未设置必要纳入标准', exclusion_only: '仅判断排除',
  reviewer_disagreement: '两次核对的标准或理由不一致', evidence_disagreement: '两次引证不一致',
  no_explicit_exclusion: '未发现明确排除证据', possible_eligibility: '二次判断认为仍可能符合',
  non_verbatim: '引文与原文不一致', no_index_evidence: '缺少本研究直接证据', design_anchor: '研究设计证据不足',
  unsafe_attribution: '无法确认引文属于本研究', trial_overlap: '存在试验线索', partial_population: '可能为混合人群',
  synthesis_scope: '未确认属于综述', open_comparison: '干预对比未核清', study_owner: '证据归属不清',
  unverified_contrast: '候选排除证据尚不充分', insufficient_evidence: '题名与摘要不足以核清全部条件',
  label_disabled: '该排除标签已停用',
  randomized: '随机试验', observational: '观察性研究', synthesis: '证据合成', case: '病例报告',
  qualitative: '定性研究', laboratory: '实验室研究', diagnostic: '诊断研究', single_arm: '单臂研究',
  protocol: '研究方案', unknown: '类型未确定', incomplete_roles: '未定位到顺序明确的方法和结果',
  invalid_role_context: '模型定位的句子与所在段落或研究角色不符',
  reason_conflict: '模型所选原因与独立核验结果不一致',
  role_unknown: '研究类型未确定', no_independent_proof: '原文不足以独立证明与纳排标准冲突',
  ambiguous_context: '存在混合研究或归属歧义', incomplete_source: '题名或摘要信息不完整',
  source_limit: '原文超过本地核验范围', conflicting_roles: '研究设计证据相互冲突',
  semantic_analysis_required: '需要审核语义或适用情形',
  cross_record: '需跨文献核对',
  verified_fact: '已按范围核对事实',
  unreported: '原文未报告',
  no_fact: '没有可用事实',
  no_matching_scope: '未找到范围一致的事实',
  conflicting_facts: '存在冲突事实',
  fulltext_deferred: '留待全文复筛',
  scope_unresolved: '人群、组别或指标不一致',
  semantic_unverified: '语义解释仍需审核',
  not_reported: '未报告',
  quote_not_found: '证据校验失败 · 原文未找到',
  bounded_context: '限定上下文已核验',
  model_not_authorized: '未授权模型提取',
  missing_abstract: '缺失摘要',
  ambiguous_or_fulltext: '存在歧义或需查全文',
  unbound_scope: '未绑定适用范围',
  unverified_fact: '事实尚未核验',
  unparseable_fact: '数值或单位无法解析',
  indeterminate_comparison: '比较结果不确定',
  value_or_polarity_unverified: '数值或否定表述未验证',
};
const explain = (s: string) => explanation[s] ?? s;
function Evidence({ s, highlight }: { s: Row; highlight: (v: Span) => void }) {
  const d = s.decision,
    ir = s.clinical?.domainVersion?.ir ?? s.version.ir;
  return (
    <>
      <h3>{s.triage ? '题名摘要初筛' : '逐条规则判断'}</h3>
      {s.triage && <>
        <p>后续处理　{d.status==='KEEP' ? '初筛纳入，进入全文复筛' : s.triage.action==='exclude' ? (s.modelDirect ? '初筛排除，可人工改判' : '建议排除，核对排除依据') : s.triage.action==='fulltext' ? '信息未齐，待全文核查（未纳入）' : '优先人工复核'}</p>
        {!!s.triage.pending.length && <details>
          <summary>全文复筛条件 · {s.triage.pending.length} 项</summary>
          {s.version.ir.rules.filter((r:Row)=>s.triage.pending.includes(r.id)).map((r:Row)=><p key={r.id}>{r.quote}</p>)}
        </details>}
      </>}
      {s.clinical?.scopeConfirmation && <p>{s.clinical.scopeConfirmation} 混龄且题摘未单报儿童数据可排除。</p>}
      {s.model?.skip==='local_label' && <p>本地命中排除标签，未调用 API。</p>}
      {s.clinical?.validation === 'model_direct' && <p><strong>模型直接排除</strong> · 已定位题名或摘要原句，未独立核验医学判断。请抽查误排。</p>}
      {s.clinical?.validation==='model_direct' && s.record?.abstract?.trim() && d.evidence?.length>0 &&
        d.evidence.every((e:Row)=>e.span?.field==='title') && <p><strong>请核对摘要</strong>　这条排除判断只引用了题名。题名没有提及某项条件，不能证明研究不符合该条件。</p>}
      {!!s.clinical?.domainResponses?.length && <details>
        <summary>API 分组核对 · {explain(s.clinical.validation)}</summary>
        <p>正数为支持证据，负数为反对证据，0 表示不确定。1 为题名，从 2 起按摘要原句编号。</p>
        {s.clinical.domainResponses.map((x:Row,i:number)=><p key={i}>第 {i+1} 次　{Object.entries(x).map(([k,n])=><span key={k}>{dimensions[k] ?? k} {String(n)}　</span>)}</p>)}
        {!!s.clinical.domainChecks?.length && <ul>
          {s.clinical.domainChecks.map((x:Row)=><li key={x.key}>
            {dimensions[x.key] ?? x.key} · 第 {[...new Set(x.lines)].join('、')} 句 · {explain(x.status)}
          </li>)}
        </ul>}
        {s.clinical.domainFindings?.map((x:Row)=><p key={x.key}>{x.broad?'宽口径建议，请核对原文。':''}{x.reason}</p>)}
      </details>}
      <p>原文匹配仅核验引用位置，医学语义仍需审核。</p>
      {d.reviewReasons.length > 0 && <p>{d.reviewReasons.map(explain).join(' · ')}</p>}
      {!!s.clinical?.responses?.length && <details>
        <summary>API 核对记录 · {explain(s.clinical.validation)}</summary>
        {s.clinical.responses.map((x: Row,i: number) => <p key={i}>
          第 {i+1} 次 · {x.rule ? <>标准片段「{x.target}」 · {x.line ? '摘要' : '题名'}「{x.quote}」</> : '未确认排除'}
        </p>)}
        <small>仅最终核验通过的排除理由会生成标签。</small>
      </details>}
      {d.evaluations.map((e: Row) => {
        const r = ir.rules.find((x: Row) => x.id === e.criterionId),
          checks = s.checks.filter((x: Row) => x.criterionId === e.criterionId),
          quotes = d.evidence.filter((x: Row) => x.span.criterionId === e.criterionId);
        const tag = ir.tags.find((t: Tag) => t.reasonCode === r?.reasonCode);
        return (
          <div className="criterion" key={e.criterionId}>
            <div className="spread">
              <code>{e.criterionId}</code>
              <Badge value={e.truth} />
            </div>
            <p>原始标准 · {r?.quote}</p>
            <b>机器规则 · {r?.description}</b>
            <p>
              {tag?.labelZh}　{e.reason==='verified_fact' && ['model_direct','model_support'].includes(s.clinical?.validation) ? '模型判断 · 已定位原句' : explain(e.reason)}
            </p>
            {!['model_direct','model_support'].includes(s.clinical?.validation) && d.facts
              .filter((f: Row) => f.criterionId === e.criterionId)
              .map((f: Row, i: number) => (
                <small key={i}>
                  取值 {Array.isArray(f.value) ? f.value.join(' – ') : String(f.value ?? '未报告')} {f.unit} ·{' '}
                  {f.scope.subject} / {f.scope.population} / {f.scope.arm}
                </small>
              ))}
            {s.clinical?.proofs.filter((p: Row)=>p.criterionId===e.criterionId).map((p: Row)=>(
              <p key={p.criterionId}>医学语义核验 · {s.machineTags?.find((tag: Row)=>tag.criterionId===p.criterionId)?.explanation ?? p.design} · {p.source==='local'?'本地原文核验':'模型定位后本地复核'}</p>
            ))}
            {s.clinical && !s.clinical.domainResponses && !s.clinical.candidate && !s.clinical.proofs.length && (
              <p>未贴排除标签 · {explain(s.clinical.validation)}</p>
            )}
            {s.clinical?.candidate && !s.clinical.proofs.length && (
              <p>候选研究类型 {explain(s.clinical.candidate.design)} · 未贴排除标签（{explain(s.clinical.validation)}）</p>
            )}
            {checks.map((c: Row) => (
              <div key={c.factId}>
                {explain(c.validation)}{' '}
                {c.validation === 'bounded_context' &&
                  e.reason === 'verified_fact' &&
                  ['count', 'dose', 'duration', 'age', 'proportion'].includes(r?.field) &&
                  ' · 程序数值校验通过'}
              </div>
            ))}
            {s.medicalFacts
              .filter((f: Row) => f.criterion_id === e.criterionId)
              .map((f: Row) => (
                <div key={f.fact_id}>
                  {f.uncertainty_reason}
                  {f.evidence.map(
                    (q: Row, i: number) =>
                      !quotes.some((a: Row) => a.span.quote === q.quote) && (
                        <p key={i}>
                          候选引文未核验 · {q.source_field} · {q.quote}
                        </p>
                      ),
                  )}
                </div>
              ))}
            {quotes.length ? (
              quotes.map(({ span, match }: Row) => (
                <button
                  className="quote"
                  disabled={!match}
                  key={span.id}
                  onClick={() => highlight({ ...match, field: span.field })}
                >
                  <small>
                    {match ? '原文匹配成功' : '证据校验失败'} · {span.field} · {span.start}–{span.end}
                  </small>
                  {span.quote}
                </button>
              ))
            ) : (
              <small>无已定位原文证据</small>
            )}
          </div>
        );
      })}
      {d.evidenceErrors.map((x: Row, i: number) => (
        <p role="alert" key={i}>
          证据校验失败 · {x.code} {x.path}
        </p>
      ))}
    </>
  );
}
const keyOf = (r: Entry) => ({ id: r.id, run: r.run, revision: r.revision });
function Reader({
  base,
  row,
  refresh,
  reviewer,
}: {
  base: string;
  row: Entry;
  refresh: () => void;
  reviewer: string;
}) {
  const root = base + '/literature/' + row.id + '/screenings',
    [run, select] = useState(row.run),
    url = root + '/' + run,
    history = useData<Row[]>(root),
    result = useData(url),
    reviews = useData<Row[]>(url + '/reviews'),
    s = result.data;
  const [span, highlight] = useState<Span>(),
    [reason, write] = useState(''),
    [primary, choose] = useState(row.human === 'exclude' ? row.primary_code || '' : row.main || ''),
    [secondary, set] = useState<string[]>(row.human === 'exclude' ? JSON.parse(row.secondary) : []),
    a = useAction();
  const tags: Tag[] = s?.version.ir.tags ?? [],
    enabled = tags.filter((t) => t.status === 'enabled').sort((a, b) => a.priority - b.priority);
  const group = s?.machineTags?.find((t:Row)=>t.reasonCode===row.main && t.reasonCode==='gate_'+t.criterionId);
  const label = (code: string) => tags.find((t) => t.reasonCode === code)?.labelZh || s?.machineTags?.find((t:Row)=>t.reasonCode===code)?.display || code || '未指定';
  const active = run === row.run,
    prior = reviews.data?.at(-1);
  const submit = (action: string) => {
    if (!active || !reviewer.trim() || a.busy || !s || !reviews.data || (prior?.id ?? null) !== row.revision)
      return;
    if (action === 'exclude' && !primary && !reason.trim()) {
      void a.run(async () => {
        throw Error('请选择主要排除原因或填写说明');
      });
      return;
    }
    if (action === 'undo' && !confirm('取消本次人工决定？原审核记录继续保留。')) return;
    void a.run(async () => {
      await api(base + '/decide', {
        items: [keyOf(row)],
        action,
        reviewer,
        reason: reason.trim() || names[action],
        ...(action === 'exclude' ? { primary: primary || null, secondary } : {}),
      });
      reviews.reload();
      refresh();
      return '已保存人工决定';
    });
  };
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        (e.target as HTMLElement).matches('input,textarea,select,button') ||
        e.repeat ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      if (e.key === 'k') submit('keep');
      if (e.key === 'x') submit('exclude');
      if (e.key === 'f') submit('fulltext');
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  if (!s)
    return (
      <section>
        <ErrorBox error={result.error} />
      </section>
    );
  return (
    <>
      <section className="reading">
        <div className="spread">
          <Badge value={s.decision.status} />
          <small>机器原始建议 · v{s.version.version}</small>
        </div>
        {history.data?.some((h) => h.id === run && h.needsReevaluation === 1) && (
          <p role="alert">此结果使用历史规则，已有新版锁定。请核对版本并按需重新筛选。</p>
        )}
        <Paper record={s.record} span={span} />
        <h3>
          <History /> 历史筛选与修改
        </h3>
        <ErrorBox error={history.error || reviews.error} />
        <select
          aria-label="历史筛选"
          value={run}
          onChange={(e) => {
            select(e.target.value);
            highlight(undefined);
          }}
        >
          {history.data?.map((h) => (
            <option key={h.id} value={h.id}>
              {date(h.createdAt)} · {names[h.status]} · {h.id.slice(0, 6)}{' '}
              {h.needsReevaluation ? '有新规则' : ''}
            </option>
          ))}
        </select>
        {reviews.data?.map((x) => (
          <div key={x.id} className="line">
            <small>
              {x.reviewer} · {date(x.createdAt)}
            </small>
            {names[x.action] ?? x.truth} {x.primaryCode && label(x.primaryCode)}{' '}
            {JSON.parse(x.secondary || '[]')
              .map(label)
              .join(' · ')}
            <p>{x.reason}</p>
          </div>
        ))}
        {!reviews.data?.length && <p>暂无人工修改</p>}
      </section>
      <section className="checks">
        {s.decision.primaryReason && <small>机器主要排除原因 · {s.machineTags?.[0]?.display ?? label(s.decision.primaryReason.reasonCode)}</small>}
        {s.decision.secondaryReasons.map((x: Row) => (
          <small key={x.criterionId}>次要 · {label(x.reasonCode)}</small>
        ))}
        {active ? (
          <>
            <div className="spread">
              <h3>人工决定</h3>
              {row.human ? <Badge value={row.human} /> : <small>尚未确认</small>}
            </div>
            <label>
              主要排除原因
              <select
                value={primary}
                onChange={(e) => {
                  choose(e.target.value);
                  set(secondary.filter((x) => x !== e.target.value));
                }}
              >
                <option value="">未指定 · 可填写说明</option>
                {group && !enabled.some(t=>t.reasonCode===group.reasonCode) && <option value={group.reasonCode}>{group.display}</option>}
                {enabled.map((t) => (
                  <option key={t.reasonCode} value={t.reasonCode}>
                    {t.labelZh}
                  </option>
                ))}
              </select>
            </label>
            <details>
              <summary>次要排除原因 ({secondary.length})</summary>
              {enabled
                .filter((t) => t.reasonCode !== primary)
                .map((t) => (
                  <label key={t.reasonCode}>
                    <input
                      type="checkbox"
                      checked={secondary.includes(t.reasonCode)}
                      onChange={(e) =>
                        set(
                          e.target.checked
                            ? [...secondary, t.reasonCode]
                            : secondary.filter((c) => c !== t.reasonCode),
                        )
                      }
                    />
                    {t.labelZh}
                  </label>
                ))}
            </details>
            <textarea
              placeholder="人工说明或需要核查的问题"
              value={reason}
              onChange={(e) => write(e.target.value)}
              maxLength={2000}
            />
            {(!reviewer.trim() || !reviews.data) && <small>填写复核人并载入历史后可提交。</small>}
            {(prior?.id ?? null) !== row.revision && reviews.data && (
              <button onClick={refresh}>记录有更新，请重新读取</button>
            )}
            <fieldset
              disabled={a.busy || !reviewer.trim() || !reviews.data || (prior?.id ?? null) !== row.revision}
              className="bar"
            >
              <button className="primary" onClick={() => submit('keep')}>
                <Check />
                确认保留
              </button>
              <button className="danger" onClick={() => submit('exclude')}>
                <X />
                确认排除
              </button>
              <button onClick={() => submit('fulltext')}>待全文复筛</button>
              <button onClick={() => submit('check')}>进一步检查</button>
              {row.human && row.human !== 'undo' && (
                <button onClick={() => submit('undo')}>取消人工决定</button>
              )}
            </fieldset>
            {a.notice}
          </>
        ) : (
          <p>
            历史快照 · 只读{' '}
            <button
              onClick={() => {
                select(row.run);
                highlight(undefined);
              }}
            >
              回到最新结果
            </button>
          </p>
        )}
        <Evidence s={s} highlight={highlight} />
      </section>
    </>
  );
}
export function Review({ base }: Props) {
  const [state, filter] = useSaved(base + 'filter', 'pending'),
    [page, to] = useSaved(base + 'page', 1),
    [initialLabel,setLabel]=useState(''),
    reasons=useData<Row[]>(base+'/initial-labels'),
    [id, pick] = useSaved(base + 'review', ''),
    [reviewer, sign] = useSaved('reviewer', ''),
    [checked, select] = useState<string[]>([]),
    [q, search] = useState(''),
    [query, find] = useState(''),
    a = useAction();
  const rows = useData<{ items: Entry[]; total: number }>(
      base + '/records?' + new URLSearchParams({ queue: '1', page: String(page), state, query, initialLabel }),
    ),
    items = rows.data?.items ?? [],
    index = Math.max(
      0,
      items.findIndex((r) => r.id === id),
    ),
    row = items[index],
    selection = items.filter((r) => checked.includes(r.id));
  const move = (i: number) => {
    if (items[i]) pick(items[i].id);
    else if (i >= items.length && page * 25 < (rows.data?.total ?? 0)) {
      pick('');
      select([]);
      to(page + 1);
    } else if (i < 0 && page > 1) {
      pick('last');
      select([]);
      to(page - 1);
    }
  };
  useEffect(() => {
    if (rows.data && !items.length && page > 1) to(page - 1);
    else if (id === 'last' && items.length) pick(items.at(-1)!.id);
  }, [rows.data]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.target as HTMLElement).matches('input,textarea,select') || e.altKey || e.ctrlKey || e.metaKey)
        return;
      if (e.key === 'ArrowLeft') move(index - 1);
      if (e.key === 'ArrowRight') move(index + 1);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  function batch(action: string) {
    if (
      !confirm(
        '将对本页勾选的 ' +
          selection.length +
          ' 篇未确认文献执行“' +
          names[action] +
          '”。' +
          (action === 'exclude'
            ? '沿用各自机器主要理由（可能无标签），存在误排风险，请先逐篇核查原文。'
            : '') +
          '不删除原文。\n' +
          selection.map((x) => x.title).join('\n'),
      )
    )
      return;
    void a.run(async () => {
      await api(base + '/decide', {
        action,
        items: selection.map(keyOf),
        reviewer,
        confirmed: true,
        useMachine: action === 'exclude',
        reason: '批量复核 · ' + names[action],
      });
      rows.reload();
      select([]);
      return '已追加 ' + selection.length + ' 条审核记录';
    });
  }
  return (
    <>
      <div className="bar reviewbar">
        <label>
          复核人
          <input
            value={reviewer}
            placeholder="姓名或代号"
            maxLength={160}
            onChange={(e) => sign(e.target.value)}
          />
        </label>
        <button disabled={!row || (index === 0 && page === 1)} onClick={() => move(index - 1)}>
          ← 上一条
        </button>
        <button
          disabled={!row || (page - 1) * 25 + index + 1 >= (rows.data?.total || 0)}
          onClick={() => move(index + 1)}
        >
          下一条 →
        </button>
        <small>K 保留　X 排除　F 全文　← → 切换</small>
        <button className="push" onClick={rows.reload}>
          刷新队列
        </button>
      </div>
      <ErrorBox error={rows.error} />
      <div className="review">
        <section className="queue">
          <h2>复核队列</h2>
          <select aria-label="按初筛原因过滤" value={initialLabel} onChange={e=>{setLabel(e.target.value);to(1);select([]);pick('');if(e.target.value) filter('EXCLUDE_SUGGESTED')}}>
            <option value="">全部初筛原因</option>
            {reasons.data?.map(x=><option key={x.code} value={x.code}>{x.label} · v{x.version}（{x.n}）</option>)}
          </select>
          <select
            aria-label="队列过滤"
            value={state}
            onChange={(e) => {
              filter(e.target.value);setLabel('');
              to(1);
              select([]);
              pick('');
            }}
          >
            {[
              'pending',
              'initial_review',
              'await_fulltext',
              'title_citation',
              '',
              'REVIEW_REQUIRED',
              'EXCLUDE_SUGGESTED',
              'KEEP',
              'confirmed',
              'fulltext',
              'check',
            ].map((x) => (
              <option key={x} value={x}>
                {names[x] || '全部已筛选'}
              </option>
            ))}
          </select>
          {state==='title_citation' && <p>仅列出尚未人工确认的模型直接排除。请对照摘要，核查题名未提及的亚组、干预或结局。此筛选不改变机器决定。</p>}
          <form
            className="bar"
            onSubmit={(e) => {
              e.preventDefault();
              find(q);
              to(1);
              select([]);
            }}
          >
            <input placeholder="检索后按回车" value={q} onChange={(e) => search(e.target.value)} />
          </form>
          <Pager
            page={page}
            total={rows.data?.total ?? 0}
            on={(n) => {
              to(n);
              select([]);
              pick('');
            }}
          />
          {!!selection.length && (
            <div className="bar">
              <small>已选 {selection.length} 篇</small>
              <button disabled={!reviewer.trim() || a.busy} onClick={() => batch('keep')}>
                批量保留
              </button>
              <button
                disabled={
                  !reviewer.trim() || a.busy || selection.some((x) => x.machine !== 'EXCLUDE_SUGGESTED')
                }
                onClick={() => batch('exclude')}
              >
                批量确认建议排除
              </button>
            </div>
          )}
          {a.notice}
          {items.map((x) => (
            <div key={x.id} className={'entry ' + (row === x ? 'active' : '')}>
              <input
                type="checkbox"
                aria-label={'复核 ' + x.title}
                disabled={!!x.human && x.human !== 'undo'}
                checked={checked.includes(x.id)}
                onChange={(e) =>
                  select(e.target.checked ? [...checked, x.id] : checked.filter((k) => k !== x.id))
                }
              />
              <button onClick={() => pick(x.id)}>
                {x.title}
                <div>
                  <Badge value={x.machine} />
                  {x.machineReason && <small>{x.machineReason}</small>}
                  {x.human && <Badge value={x.human} />}
                </div>
              </button>
            </div>
          ))}
          {!row && rows.data && <p>当前队列为空。可切换至全部已筛选查看历史。</p>}
        </section>
        {row && (
          <Reader
            key={row.run + row.revision}
            row={row}
            reviewer={reviewer}
            base={base}
            refresh={() => {
              select([]);
              rows.reload();
            }}
          />
        )}
      </div>
    </>
  );
}
