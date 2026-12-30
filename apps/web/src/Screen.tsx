import { triageScope, roleScope, trialRule } from '../../../packages/shared-schema/trial-eligibility.mjs';
import { isComparisonRule, populationDesign, procedureRule } from '../../../packages/shared-schema/design.mjs';
import { useEffect, useState } from 'react';
import { batchDefaults, batchTotals, trialBudget } from './screenBudget';
import { Play, RefreshCw } from 'lucide-react';
import {
  api,
  useData,
  useSaved,
  useAction,
  ErrorBox,
  Badge,
  Metrics,
  ver,
  date,
  type Props,
  type Row,
  type Version,
} from './ui';
const jobReasons: Record<string, string> = {
  user: '用户暂停',
  token_budget: 'Token 预算不足，请调整后继续',
  call_budget: '已到调用上限，请调整后继续',
  ledger_quota: '本机累计额度不足，请核对服务配置',
  budget: '调用预算不足，请核对额度',
  quota: '本机运行目录额度不足',
  authentication: '模型鉴权失败',
  balance: '账户余额不足',
  profile_changed: '服务模型或规则配置与原任务不一致',
  rate_limit: '超出服务限流',
  timeout: '调用超时',
  network: '网络请求失败',
};
const scopeNames: Record<string, string> = {
  sample_size: '样本量',
  age_range: '年龄范围',
  mean_age: '平均年龄',
  minimum_followup: '最短随访',
  median_followup: '中位随访',
  mean_followup: '平均随访',
  total_dose: '总剂量',
  category: '类别',
  concept: '概念',
  participants: '参加者',
  enrolled_participants: '全体入组人数（核对分析分母）',
  enrolled_age: '全体入组者年龄范围（核对分析分母）',
  enrolled_followup: '全体入组者最短随访（核对分析分母）',
  age: '年龄',
  followup: '随访',
  TBI: '全身照射',
  species: '研究物种',
  design: '研究设计',
  index_condition: '题名摘要初筛（唯一目标疾病或移植类型）',
  trial_title_abstract: '题名摘要初筛（人体随机对照试验）',
  clinical_trial_semantics: '人体随机对照试验医学语义核验',
  primary_with_title: '人类原始研究（含缺摘要题名判定）',
  procedure_with_title: '手术人群（含缺摘要题名判定）',
  human_primary_study: '人类原始研究（核对研究对象与设计）',
  surgical_population: '手术人群（核对实际接受的手术）',
  clinical_comparison_extended: '临床比较研究（启用扩展研究设计预筛）',
  clinical_comparison: '临床比较研究（启用分子模拟证据预筛）',
  diagnosis: '诊断',
  publicationType: '出版类型',
  language: '语言',
  study: '整个研究',
  pediatric: '儿童亚组',
  all: '所有组',
  intervention: '干预组',
  control: '对照组',
};
const presets: Record<string, string[]> = {
  count: ['sample_size', 'participants'],
  age: ['age_range', 'age'],
  duration: ['minimum_followup', 'followup'],
  dose: ['total_dose', 'TBI'],
  publication: ['category', 'publicationType'],
  language: ['category', 'language'],
  design: ['category', 'design'],
};
const enrolledSubjects: Record<string, string> = {
  sample_size:'enrolled_participants', age_range:'enrolled_age', minimum_followup:'enrolled_followup',
};
function ScopeForm({
  base,
  v,
  create,
  busy,
  legacy,
  direct,
}: {
  direct: boolean;
  legacy: boolean;
  base: string;
  v: Version;
  create: (body: Row) => void;
  busy: boolean;
}) {
  const rule = useData(base + '/documents/' + v.documentId + '/versions/' + v.version);
  const [scopes, set] = useState<Record<string, Record<string, string>>>({}),
    [valid, validate] = useState(false),
    [trusted, trust] = useState<string[]>([]),
    a = useAction();
  useEffect(() => {
    if (!rule.data) return;
    const rules: Row[] = rule.data.ir.rules;
    set(
      Object.fromEntries(
        rules
          .filter((r) => r.required && r.stage === 'abstract')
          .map((r) => {
            const [measure, subject] = (trialRule(r)&&r.field==='concept'?['concept',rule.data?.ir.tags.some((t:Row)=>t.reasonCode===r.reasonCode&&t.status==='enabled'&&t.initialLabels?.length)?triageScope:'eligibility']:procedureRule(r) ? ['category','design'] : ['contains_concept','not_contains_concept'].includes(r.op)
              ? ['concept', String(r.value).slice(0, 128)]
              : ['in_set','not_in_set','equals','not_equals'].includes(r.op) && r.field === 'concept'
              ? ['category', r.category]
              : r.field === 'dose' && !/TBI|全身照射/i.test(r.quote)
              ? ['total_dose', '']
              : presets[r.field]) ?? ['concept', String(r.value).slice(0, 128)];
            return [r.id, { measure, subject, population: 'study', arm: 'all' }];
          }),
      ),
    );
  }, [rule.data]);
  const check = () =>
    a.run(async () => {
      const res = await api(base + '/validate', { id: v.id, scopes });
      if (!res.valid)
        throw Error(
          '规则校验失败，请核对条件与范围 · ' + res.errors.map((x: Row) => x.path + ' ' + x.code).join('，'),
        );
      validate(true);
      return 'MoonBit 编译通过';
    });
  return (
    <>
      <ErrorBox error={rule.error} />
      <h3>确认判断范围</h3>
      <p>先用本版本的排除标签核对题名与摘要。已判定的记录跳过模型，未判定的记录在授权后由模型对照纳排标准取证。</p>
      <p>任一独立排除项有确证即可建议排除。条目内的组合条件和例外按锁定的逻辑树执行。缺少摘要时，支持的明确排除项会核对题名。仅有关键词或题名含糊时保留复核。</p>
      <p>请核对预填值。study 表示研究总体，all 表示全部组。无法绑定的条件会保留 UNKNOWN。</p>
      {!direct && rule.data && Object.keys(scopes).length>0 && rule.data.ir.rules
        .filter((r: Row)=>r.required && r.stage==='abstract')
        .every((r: Row)=>r.mode==='semantic' || r.op==='semantic_match') && (
        <p role="alert">当前摘要条件全部需要语义复核，模型取证也无法自动决定去留。请检查规则与适用阶段，避免无效调用。</p>
      )}
      {rule.data?.ir.rules.some((r: Row)=>isComparisonRule(r)) && (
        <p>仅限明确要求临床比较研究的设计集合。研究者确认后可勾选下方选项，
          选择原分子模拟规则或扩展预筛。扩展预筛核对病例报告、病例系列、非系统性文献综述、分子研究与随机对照试验的原文证据。
          如需保留这些研究，请关闭预筛。请抽查自动排除结果。</p>
      )}
      <details>
        <summary>常用范围与字段说明</summary>
        <p>
          sample_size / participants 为参加者总数，age_range 为年龄范围，mean_age 为平均年龄，minimum_followup
          为最短随访，median_followup 为中位随访。total_dose / TBI 仅适用于全身照射总剂量。category /
          publicationType 使用可信出版类型。请勿直接套用不适合本研究的预填值。
        </p>
      </details>
      {Object.entries(scopes).map(([id, s]) => (
        <div className="line" key={id}>
          {rule.data?.ir.rules.some((r: Row)=>r.id===id && trialRule(r) && r.field==='concept') && (
            <label><input type="checkbox" disabled={a.busy || s.population!=='study'||s.arm!=='all'}
              checked={s.subject===triageScope}
              onChange={e=>{validate(false);set({...scopes,[id]:{...s,measure:'concept',subject:e.target.checked?triageScope:'eligibility'}})}} />
              我确认只纳入人体原始随机对照试验，启用题名摘要初筛。明确的回顾性研究或主题无关记录可直接标注原因并建议排除。允许其他设计、部分人群或需保留综述时请关闭。复合条件未核实仍转复核。
            </label>
          )}
          {rule.data?.ir.rules.some((r: Row)=>r.id===id && r.type==='include' && r.mode==='hybrid' && r.field==='concept' && r.op==='contains_concept' && r.quote===r.value) && (
            <label><input type="checkbox" checked={s.subject==='index_condition'} disabled={a.busy||s.population!=='study'||s.arm!=='all'}
              onChange={e=>{validate(false);set({...scopes,[id]:{...s,measure:'concept',subject:e.target.checked?'index_condition':String(rule.data?.ir.rules.find((r:Row)=>r.id===id)?.value).slice(0,128)}})}} />
              我确认此项限定全组的主要疾病或移植类型。题名与摘要明确研究其他疾病时允许标为主题无关。存在其他可接受人群时请关闭。
            </label>
          )}
          <b>{rule.data?.ir.rules.find((r: Row) => r.id === id)?.description}</b>
          {rule.data?.ir.rules.some((r: Row)=>r.id===id && isComparisonRule(r)) && (
            <label>
              我确认本项仅纳入临床比较研究
              <select disabled={a.busy || s.measure!=='category' || s.population!=='study' || s.arm!=='all'}
                value={['clinical_comparison','clinical_comparison_extended','human_primary_study','primary_with_title',roleScope,triageScope].includes(s.subject)?s.subject:'design'}
                onChange={e=>{
                  validate(false);
                  set({...scopes,[id]:{...s,subject:e.target.value}});
                }}>
                <option value="design">关闭设计预筛（默认）</option>
                {rule.data?.ir.rules.some((r: Row)=>r.id===id && trialRule(r)) &&
                 <><option value={triageScope}>仅人体原始随机对照试验（题名摘要初筛）</option>
                 <option value={roleScope}>仅人体原始随机对照试验（原医学语义核验）</option></>}
                <option value="clinical_comparison">仅分子模拟预筛</option>
                <option value="primary_with_title">仅人类原始比较研究（含缺摘要题名判定）</option>
                <option value="human_primary_study">仅人类原始比较研究（核对综述、动物实验和观察性设计等）</option>
                <option value="clinical_comparison_extended">扩展研究设计预筛（含病例与叙述性综述）</option>
              </select>
            </label>
          )}
          {rule.data?.ir.rules.some((r: Row)=>r.id===id && (populationDesign(r)==='observational'||procedureRule(r))) && (
            <label>
              <input type="checkbox" disabled={a.busy || s.population!=='study' || s.arm!=='all'}
                checked={['human_primary_study','surgical_population','primary_with_title','procedure_with_title'].includes(s.subject)}
                onChange={e=>{
                  const r=rule.data?.ir.rules.find((x: Row)=>x.id===id);
                  const subject=procedureRule(r)?'procedure_with_title':'primary_with_title';
                  validate(false);
                  set({...scopes,[id]:{...s,measure:'category',subject:e.target.checked?subject:'design'}});
                }} />
              本条为必要条件，启用原始研究人群或手术类别核对（含缺摘要题名判定）。仅限人类原始研究。需要保留综述、混合人群或有例外时请关闭。
            </label>
          )}
          {rule.data?.ir.rules.some((r: Row)=>r.id===id && ['include','exclude'].includes(r.type) &&
            r.mode!=='semantic' && ['greater_than','greater_or_equal','less_than','less_or_equal','between','equals'].includes(r.op) &&
            presets[r.field]?.[0]===s.measure && Object.hasOwn(enrolledSubjects,s.measure)) && (
            <label>
              <input type="checkbox" disabled={a.busy || s.population!=='study' || s.arm!=='all'}
                checked={s.subject===enrolledSubjects[s.measure]}
                onChange={e=>{
                  const preset=presets[rule.data?.ir.rules.find((r: Row)=>r.id===id).field][1];
                  validate(false);
                  set({...scopes,[id]:{...s,subject:e.target.checked?enrolledSubjects[s.measure]:preset}});
                }} />
              本条件适用于全体入组者，启用入组人数与分析人数一致的结构化摘要预筛
            </label>
          )}
          <div className="bar">
            {Object.entries(s).map(([k, value], i) => (
              <label key={k}>
                {['指标', '对象', '人群', '组别'][i]}{' '}
                {Object.hasOwn(scopeNames, value) ? ' · ' + scopeNames[value] : ''}
                <input
                  list={'scope' + i}
                  disabled={a.busy}
                  value={value}
                  onChange={(e) => {
                    validate(false);
                    set({ ...scopes, [id]: { ...s, [k]: e.target.value } });
                  }}
                />
              </label>
            ))}
          </div>
        </div>
      ))}
      {[
        [
          'sample_size',
          'age_range',
          'mean_age',
          'minimum_followup',
          'median_followup',
          'mean_followup',
          'total_dose',
          'category',
          'concept',
        ],
        [
          'participants',
          'age',
          'followup',
          'TBI',
          'species',
          'design',
          'diagnosis',
          'publicationType',
          'language',
        ],
        ['study', 'pediatric'],
        ['all', 'intervention', 'control'],
      ].map((opts, i) => (
        <datalist key={i} id={'scope' + i}>
          {opts.map((x) => (
            <option key={x} value={x}>
              {scopeNames[x]}
            </option>
          ))}
        </datalist>
      ))}
      <div className="bar">
        {legacy && ['publicationType', 'language'].map((x, i) => (
          <label key={x}>
            <input
              type="checkbox"
              checked={trusted.includes(x)}
              onChange={(e) => trust(e.target.checked ? [...trusted, x] : trusted.filter((k) => k !== x))}
            />
            信任题录{i ? '语言' : '出版类型'}
          </label>
        ))}
        <button disabled={!rule.data || a.busy} onClick={check}>
          校验规则
        </button>
        <button
          className="primary"
          disabled={!valid || busy || a.busy}
          onClick={() => create({ scopes, confirmedScopes: true, trustedFields: legacy ? trusted : [] })}
        >
          <Play />
          确认范围并启动
        </button>
      </div>
      {a.notice}
    </>
  );
}
const fmt = (n: number) => n.toLocaleString('en-US');
function useQuota(needed: number, enabled: boolean) {
  const local = useData(enabled ? '/api/local' : '', enabled ? 15000 : 0);
  const [optIn, select] = useState('');
  const previous = local.data?.limit;
  const left = local.data?.usage?.remaining;
  const short = typeof left === 'number' && left < needed;
  const next = local.data?.usage?.charged + needed;
  const offer = short && local.data?.canRaiseLimit && Number.isSafeInteger(next)
    ? [previous, next, needed].join('/') : '';
  useEffect(() => { select(''); }, [offer]);
  const raise = !!offer && optIn === offer;
  const summary = raise
    ? '同时确认将本机累计上限从 ' + fmt(previous) + ' 提至 ' + fmt(next) + ' tokens，保留已用量，所有项目共享，重启后仍生效。'
    : short ? '本机剩余 ' + fmt(left) + ' tokens，未提高累计上限，用尽前任务可能暂停。' : '';
  async function apply() {
    if (!raise) return;
    try {
      await api('/api/local/token-limit', {confirmed: true, previous, next, needed});
    } catch {
      throw Error('未能确认本机额度，任务未启动。请核对最新用量后再试。');
    } finally {
      select('');
      local.reload();
    }
  }
  const info = enabled && <div>
    <p>{typeof left === 'number' ? <>
      本机剩余 {fmt(left)} tokens，所有项目共享。
      {short && <strong>比本任务剩余预算少 {fmt(needed - left)} tokens，可能提前暂停。</strong>}
    </> : '请在系统设置核对本机剩余额度。'}
    每次请求先预留额度，长摘要、二次核对或重试会增加用量。</p>
    {offer && <label>
      <input type="checkbox" checked={raise} onChange={e => select(e.target.checked ? offer : '')} />
      启动时将本机累计上限从 {fmt(previous)} 提至 {fmt(next)} tokens（已用及预留 + 本任务剩余预算）。确认后长期生效。
    </label>}
  </div>;
  return {info, summary, apply};
}
function Workload({job}: {job:Row}) {
  const w=job.workload;
  if(!w)return null;
  const pct=(rate:number|undefined)=>rate==null?'暂无结果':(100*rate).toFixed(2)+'%';
  const done=job.total>0 && w.completed===job.total;
  return <div className="workload">
    <div className="spread"><strong>{done?'本次任务':'截至当前'} · 人工复核率 {pct(w.review_rate)}</strong>
      <span>待复核 {job.review} / 已出结果 {w.completed} 篇</span></div>
    {!done && <p>另有 {w.failed} 篇失败，{w.remaining} 篇未完成或已取消。两者均未计入复核率。</p>}
    {job.config.allowModel ? <>
      {w.live>0 ? <p>本次取得有效 API 回复并出结果 {w.live} 篇，覆盖已出结果的 {pct(w.coverage)}。
        其中纳入 {w.live_decisions.keep} 篇，排除 {w.live_decisions.exclude} 篇，复核 {w.live_decisions.review} 篇（{pct(w.live_review_rate)}）。</p>
        : <p>{job.calls?'已发出请求，尚无通过校验并出结果的在线题录。':'本次尚未调用 API。请核对本地规则和缓存命中情况。'}</p>}
      <details><summary>查看统计口径和调用质量</summary>
        <p>共请求 {job.calls} 次，返回通过结构校验 {job.validCalls} 次，结构不合格 {job.schemaErrors} 次。
        同一篇多次请求只计一篇。缓存不算本次在线判断。结构校验通过不代表医学判断一定正确。</p>
        <p>复核包括待全文核查。没有逐篇参考答案，无法计算召回率。建议抽查自动排除。</p>
      </details>
    </> : <p>本任务仅使用本地规则，未启用在线模型。</p>}
  </div>;
}
function Job({ base, id, changed }: Props & { id: string; changed: () => void }) {
  const root = base + '/screening-jobs/' + id;
  const [poll, tick] = useState(1200),
    job = useData(root, poll),
    j = job.data,
    a = useAction(),
    [page, to] = useState(0),
    [budget, set] = useState<Row>({});
  const quota = useQuota(Math.max(0, (budget.tokenBudget ?? j?.tokenBudget ?? 0) - (j?.charged ?? 0)),
    !!j?.config.allowModel && ['QUEUED', 'PAUSED', 'FAILED', 'COMPLETED_WITH_ERRORS'].includes(j.status));
  const errors = useData<Row[]>(
    j?.failed ? root + '/items?status=FAILED&limit=20&offset=' + page * 20 : '',
    poll,
  );
  useEffect(() => {
    if (j) tick(['RUNNING', 'CANCELLING', 'PAUSED'].includes(j.status) || j.running ? 1200 : 0);
  }, [j]);
  if (!j) return <ErrorBox error={job.error} />;
  const actions: Record<string, string[]> = {
    start: ['QUEUED'],
    pause: ['RUNNING'],
    resume: ['PAUSED'],
    cancel: ['QUEUED', 'PAUSED', 'RUNNING', 'FAILED'],
    retry: ['COMPLETED_WITH_ERRORS', 'FAILED'],
  };
  return (
    <section>
      <div className="spread">
        <h2>
          任务进度　
          <Badge value={j.status} />
        </h2>
        <button onClick={() => job.reload()}>
          <RefreshCw />
          刷新
        </button>
      </div>
      <p>
        {date(j.createdAt)} · v{j.config.version} · {j.profile.model || '仅规则'} · 并发{' '}
        {j.config.concurrency} · {j.reason ? (jobReasons[j.reason] ?? j.reason) : j.id}
      </p>
      <b>
        已处理 {j.processed} / {j.total} 篇
      </b>
      <progress value={j.processed} max={j.total} />
      <Metrics
        items={{
          纳入: j.keep,
          排除: j.exclude,
          人工复核: j.review,
          筛选失败: j.failed,
          纯规则解决: j.deterministic,
          尝试调用模型: j.modelItems,
        }}
      />
      <Workload job={j} />
      <p>
        {j.config.modelDirect && j.config.allowModel && <>已启用模型直接排除，可在结果中查看标签和原句。<br /></>}
        {j.config.allStudyMinimum && <>已确认统一样本量下限，按移植项目标签优先排除。<br /></>}
        {j.config.initial && <>未决 {j.review} 篇，含初筛优先复核 {j.initialReview} 篇、待全文核查 {j.deferredReview} 篇。初筛纳入不代表最终纳入。<br /></>}
        API {j.calls} / {j.callBudget} 次 · 输入 {j.inputTokens} / 输出 {j.outputTokens} tokens · 已计及预留{' '}
        {j.charged} / {j.tokenBudget} · 用量未知 {j.unknownUsage} 次 · 缓存命中 {j.factHits + j.decisionHits}{' '}
        篇 · {(j.durationMs / 1000).toFixed(1)} 秒
      </p>
      {['PAUSED', 'FAILED', 'COMPLETED_WITH_ERRORS'].includes(j.status) && j.config.allowModel && (
        <div className="bar">
          {['callBudget', 'tokenBudget'].map((k, i) => (
            <label key={k}>
              {i ? 'Token' : '调用'}预算
              <input
                type="number"
                min="0"
                value={budget[k] ?? j[k]}
                onChange={(e) => set({ ...budget, [k]: +e.target.value })}
              />
            </label>
          ))}
          <button type="button" onClick={() => set(batchTotals(
            budget.callBudget ?? j.callBudget, budget.tokenBudget ?? j.tokenBudget
          ))}>填入大批量预算</button>
        </div>
      )}
      {quota.info}
      <div className="bar">
        {Object.entries(actions).map(
          ([key, states], i) =>
            states.includes(j.status) && (
              <button
                key={key}
                disabled={a.busy}
                onClick={() => {
                  if (
                    (key === 'cancel' || (j.config.allowModel && key !== 'pause')) &&
                    !confirm(
                      key === 'cancel'
                        ? '取消未处理项？已完成结果保留。'
                        : '本任务总上限为 ' + fmt(budget.callBudget ?? j.callBudget) + ' 次、' +
                          fmt(budget.tokenBudget ?? j.tokenBudget) + ' tokens，含已用额度。' + quota.summary + '调用可能产生费用，确认继续？',
                    )
                  )
                    return;
                  void a.run(async () => {
                    if (j.config.allowModel && ['start','resume','retry'].includes(key)) await quota.apply();
                    await api(root + '/' + key, ['resume', 'retry'].includes(key) ? budget : {});
                    job.reload();
                    changed();
                  });
                }}
              >
                {['启动任务', '暂停', '继续', '取消任务', '重试失败项'][i]}
              </button>
            ),
        )}
        <a href="#/review">进入人工复核 →</a>
      </div>
      {a.notice}
      <ErrorBox error={job.error || errors.error} />
      {!!j.failed && (
        <>
          <h3>失败原因</h3>
          {errors.data?.map((x) => (
            <p key={x.id}>
              {x.recordId} · {jobReasons[x.lastError] ?? x.lastError} · 已尝试 {x.attempts} 次
            </p>
          ))}
          <button disabled={!page} onClick={() => to(page - 1)}>
            上一页
          </button>
          <button disabled={(page + 1) * 20 >= j.failed} onClick={() => to(page + 1)}>
            下一页
          </button>
        </>
      )}
    </section>
  );
}
export function Screen({ base, reviewUrl }: Props & { reviewUrl?: string }) {
  const root = base + '/screening-jobs',
    catalog = useData<Version[]>(base + '/catalog'),
    model = useData('/api/screening/model'),
    imports = useData<Row[]>(base + '/literature/imports?limit=200'),
    jobs = useData<Row[]>(root + '?limit=200'),
    a = useAction();
  const [selected] = useSaved<string[]>(base + 'selected', []),
    [selection, pick] = useState(selected.length ? 'selected' : 'all'),
    [id, setJob] = useSaved(base + 'job', ''),
    [vid, choose] = useState(''),
    [allowModel, allow] = useState(false),
    [confirmedVersion, confirmVersion] = useState(''),
    [workflow, setWorkflow] = useState('direct'),
    [concurrency, setC] = useState(Number(localStorage.getItem('ms:concurrency') || 2)),
    [calls, setCalls] = useState<number>(batchDefaults.callBudget),
    [tokens, setTokens] = useState<number>(batchDefaults.tokenBudget),
    [cache, setCache] = useState('use'),
    [truth, show] = useState('');
  const quota = useQuota(tokens, allowModel);
  const locked = catalog.data?.filter((x) => x.status === 'locked') ?? [],
    v = locked.find((x) => x.id === vid) ?? locked[0],
    active = jobs.data?.find((j) => j.id === id)?.id ?? jobs.data?.[0]?.id;
  function create(extra: Row) {
    if (!v) return;
    if (
      allowModel &&
      !confirm(
        (workflow === 'legacy' ? '将题名、摘要、关键词、主题词、年份、语言、出版类型、适用的纳排标准及已启用的原因标签发送到 ' : workflow === 'direct' ? '模型建议排除将直接归入排除，可能误排。将题名、摘要、适用的纳排标准、对应问题的答复和标签发送到 ' : '将题名、摘要、题录编号、适用的纳排标准和标签发送到 ') +
          model.data?.provider +
          '，最多 ' +
          fmt(calls) +
          ' 次，预算 ' +
          fmt(tokens) +
          ' tokens。' + quota.summary + '在线调用可能产生费用，确认启动？',
      )
    )
      return;
    void a.run(async () => {
      const scope =
        selection === 'all'
          ? { allActive: true }
          : selection === 'selected'
            ? { recordIds: selected }
            : { batchId: selection };
      const result = await api(root, {
        ...scope,
        ...extra,
        requestId: crypto.randomUUID(),
        version: v.version,
        documentId: v.documentId,
        allowModel,
        ...(workflow === 'legacy' ? {} : {initial:true, modelDirect: workflow === 'direct', exclusionOnly: workflow === 'exclude', ...(confirmedVersion === v.id ? {allStudyMinimum:true} : {})}),
        concurrency,
        cache,
        callBudget: allowModel ? calls : 0,
        tokenBudget: allowModel ? tokens : 0,
        maxRetries: 2,
        timeoutMs: 90000,
        requestsPerSecond: 4,
      });
      try {
        if (allowModel) await quota.apply();
        await api(root + '/' + result.id + '/start', {});
      } finally {
        setJob(result.id);
        jobs.reload();
      }
      window.scrollTo(0, 0);
    });
  }
  return (
    <>
      <ErrorBox error={model.error || catalog.error || jobs.error || imports.error} />
      {active && (
        <>
          <div className="bar">
            <label>
              任务记录
              <select value={active} onChange={(e) => setJob(e.target.value)}>
                {jobs.data?.map((j) => (
                  <option key={j.id} value={j.id}>
                    {date(j.createdAt)} · {j.id.slice(0, 8)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Job key={active} id={active} base={base} changed={jobs.reload} />
        </>
      )}
      <section>
        <h2>新建题名与摘要筛选</h2>
        {!v ? (
          <p>
            没有可执行的锁定版本。请前往<a href="#/criteria">纳排标准</a>，解决歧义、校验逻辑并锁定版本。
          </p>
        ) : (
          <>
            <div className="bar">
              <label>
                文献范围
                <select value={selection} onChange={(e) => pick(e.target.value)}>
                  <option value="all">去重后全部文献</option>
                  <option value="selected" disabled={!selected.length}>
                    已勾选 {selected.length} 篇
                  </option>
                  {imports.data?.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.filename} · {date(b.createdAt)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                锁定规则
                <select value={v.id} onChange={(e) => choose(e.target.value)}>
                  {locked.map((x) => (
                    <option key={x.id} value={x.id}>
                      {ver(x)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                筛选流程
                <select value={workflow} onChange={(e) => setWorkflow(e.target.value)}>
                  <option value="direct">初筛 · 模型建议排除即排除</option>
                  <option value="three">初筛 · 保留原证据核验流程</option>
                  <option value="exclude">题名摘要 · 只判断排除</option>
                  <option value="legacy">兼容模式 · 可用授权元数据</option>
                </select>
              </label>
              <label>
                筛选模型
                <select value={+allowModel} onChange={(e) => allow(e.target.value === '1')}>
                  <option value="0">仅 MoonBit 规则</option>
                  <option value="1" disabled={!model.data?.ready}>
                    {model.data?.model || 'LLM'}
                    {!model.data?.ready ? ' · 未配置' : ''}
                  </option>
                </select>
              </label>
            </div>
            {workflow !== 'legacy' && v && <label>
              <input type="checkbox" checked={confirmedVersion === v.id} onChange={e=>confirmVersion(e.target.checked?v.id:'')} />
              移植研究 · 按标签优先排除。我确认当前版本的人数下限适用于所有研究设计，混龄且题摘未单报儿童结果可排除。
              单组人数、事件数和年龄中位数不能单独触发排除。仅适用于已启用相应标签的儿童移植标准。
            </label>}
            {workflow !== 'legacy' && <p>先匹配启用的标签，满足任一独立排除标准即排除。
              {workflow !== 'exclude' ? '全部初筛必要条件满足才建议纳入。全文条件留待复筛。' : '本模式不自动纳入。'}
              缺少信息的记录保留待全文核查，证据冲突的记录优先人工复核。两者均计入未决总数。{allowModel && (workflow === 'direct' ? '未决题录再调用 API。模型命中一项并返回有效的题名或摘要句子编号即归入排除，不再独立核验医学判断，可能误排。移植项目的纳入判断可能调用两次，按次计费。' : '未决题录再调用 API，部分候选排除需二次核对，两次分别计费。')}</p>}
            {allowModel ? <>
              <div className="bar">
                <strong>任务预算</strong>
                <button type="button" onClick={() => {
                  setCalls(batchDefaults.callBudget); setTokens(batchDefaults.tokenBudget);
                }}>大批量 · 默认</button>
                <button type="button" onClick={() => {
                  setCalls(trialBudget.callBudget); setTokens(trialBudget.tokenBudget);
                }}>小样本试跑</button>
                <span>最多 {fmt(calls)} 次 · {fmt(tokens)} tokens</span>
              </div>
              {quota.info}
            </> : <p>离线模式仅在本地核验，不调用模型。</p>}
            <div className="bar">
              <label>
                并发数
                <input
                  type="number"
                  min="1"
                  max="32"
                  value={concurrency}
                  onChange={(e) => setC(+e.target.value)}
                />
              </label>
              <label>
                调用上限
                <input
                  type="number"
                  min="0"
                  disabled={!allowModel}
                  value={allowModel ? calls : 0}
                  onChange={(e) => setCalls(+e.target.value)}
                />
              </label>
              <label>
                Token 预算
                <input
                  type="number"
                  min="0"
                  disabled={!allowModel}
                  value={allowModel ? tokens : 0}
                  onChange={(e) => setTokens(+e.target.value)}
                />
              </label>
              <label>
                缓存
                <select value={cache} onChange={(e) => setCache(e.target.value)}>
                  <option value="use">复用已验证缓存</option>
                  <option value="reevaluate">重新判定</option>
                  <option value="refresh">重新抽取</option>
                </select>
              </label>
            </div>
            <ScopeForm direct={workflow === 'direct'} legacy={workflow === 'legacy'} key={v.id} base={base} v={v} busy={a.busy} create={create} />
          </>
        )}
        {a.notice}
      </section>
      {reviewUrl && (
        <section>
          <h3>独立合成演示与引擎自检</h3>
          <div className="bar">
            <button
              onClick={() => a.run(async () => show((await api('/api/core/tbi', { doseGy: null })).truth))}
            >
              运行 MoonBit 判定
            </button>
            <output>{truth}</output>
            <a href={reviewUrl + '/#run'}>打开筛选流程</a>
          </div>
        </section>
      )}
    </>
  );
}
