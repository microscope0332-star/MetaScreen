import { InitialLabels } from './InitialLabels';
import { questionReview, type ReviewCard } from '../../../packages/document-parser/question-review.mjs';
import { useEffect, useState } from 'react';
import options from '../../../packages/shared-schema/criteria-options.json';
const { categories, fields, operators } = options;

type Block = {
  index: number;
  text: string;
  section: string;
  location: string;
  heading: boolean;
  level?: string;
  listId?: string;
};
type Source = { id: string; filename: string; sha256: string; blocks: Block[] };
type Rule = {
  id: string;
  p: number;
  quote: string;
  description: string;
  category: string;
  type: string;
  stage: string;
  mode: string;
  required: boolean;
  field: string;
  op: string;
  value: string | number | boolean | (string | number)[];
  unit: string;
  en: string;
  reasonCode: string;
  unknownPolicy: 'review';
  ambiguityFlags: string[];
};
type Question = { id: string; p: number; text: string; answer: string };
type Tag = {
  initialLabels?: import('./InitialLabels').InitialLabel[];
  reasonCode: string;
  labelZh: string;
  labelEn: string;
  priority: number;
  status: string;
  origin: string;
  relatedCriterionIds: string[];
};
type Tree = { atom: string } | { op: 'NOT'; child: Tree } | { op: 'AND' | 'OR'; children: Tree[] };
type IR = {
  reviewCards?: ReviewCard[];
  schemaVersion: 2;
  framework: string;
  method: string;
  rules: Rule[];
  tree: Tree | null;
  questions: Question[];
  tags: Tag[];
};
type Head = { id: string; version: number; status: string };
type Info = { source: Source; versions: Head[]; live: boolean; limit: number };
const errors: Record<string, string> = {
  document_size: '文件超过解析上限（2 MiB、400 段或 6 万字符）。',
  unsupported_format: '请选择 DOCX、TXT 或 Markdown。PDF 和扫描件请先转成可核对的文字。',
  unreadable_docx: 'Word 正文无法完整读取，可能含图片、修订或嵌入对象。请提供可核对的纯文字版本。',
  invalid_text_encoding: '文本编码无法读取，请保存为 UTF-8 或带 BOM 的 UTF-16。',
  empty_document: '没有可读取的文字。',
  unresolved_review: '请补全规则树，并逐项回答待确认问题。',
  invalid_tree: '逻辑树需包含每项必需规则，排除条件须在 NOT 下。',
  invalid_rule: '请核对规则的来源引文、原文取值、单位、运算符和适用阶段。',
  invalid_ir: '有必填字段为空或格式无效。',
  version_conflict: '已有更新版本，请重新打开文档核对。',
  quota: '本地 token 额度不足。',
  missing_key: '本地服务未加载 DeepSeek Key。',
  invalid_extraction: '模型结果未通过校验，可继续人工编辑。',
};
async function api<T>(url: string, body?: unknown): Promise<T> {
  const res = await fetch(
    url,
    body === undefined
      ? {}
      : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  );
  const data = await res.json();
  if (!res.ok)
    throw Error(
      data.error?.code === 'project_changed'
        ? '项目名称已在其他窗口修改，请重新核对名称。'
        : (errors[data.error?.code] ?? '请求失败 ' + (data.error?.code ?? res.status)),
    );
  return data;
}
const labels: Record<string, string> = {
  population: '人群',
  intervention: '干预',
  exposure: '暴露',
  comparator: '对照',
  outcome: '结局',
  design: '研究设计',
  sample: '样本量',
  followup: '随访',
  language: '语言',
  duplicate: '重复发表',
  analysis: '补充分析',
  other: '其他',
  include: '纳入',
  exclude: '排除',
  context: '背景或补充',
  abstract: '题名与摘要',
  fulltext: '全文',
  cross_record: '跨题录核对',
  extraction: '后续提取',
  deterministic: '确定性判断',
  semantic: '语义判断',
  hybrid: '提取事实后判断',
  age: '年龄',
  dose: '剂量',
  count: '数量',
  duration: '时长',
  proportion: '比例',
  concept: '概念',
  publication: '出版类型',
  subgroup: '亚组',
  reporting: '报告情况',
  equals: '等于',
  not_equals: '不等于',
  contains_concept: '包含概念',
  not_contains_concept: '明确不含概念',
  in_set: '属于集合',
  not_in_set: '不属于集合',
  greater_than: '大于',
  greater_or_equal: '大于或等于',
  less_than: '小于',
  less_or_equal: '小于或等于',
  between: '区间',
  exists: '存在性',
  semantic_match: '语义匹配',
  suggested: '建议，待确认',
  enabled: '已启用',
  disabled: '停用',
};
function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((v) => (
          <option value={v} key={v}>
            {labels[v] ?? v}
          </option>
        ))}
      </select>
    </label>
  );
}
function group(rules: Rule[]): Tree | null {
  const nodes = rules
    .filter((r) => r.required)
    .map((r): Tree => (r.type === 'exclude' ? { op: 'NOT', child: { atom: r.id } } : { atom: r.id }));
  return nodes.length > 1 ? { op: 'AND', children: nodes } : (nodes[0] ?? null);
}
function Branch({ node, onChange, rules }: { node: Tree; onChange: (n: Tree) => void; rules: Rule[] }) {
  const leaf = () => ({ atom: rules[0]?.id ?? '' });
  const kind = 'atom' in node ? '条件' : node.op;
  function change(k: string) {
    if (k === '条件') onChange(leaf());
    else if (k === 'NOT') onChange({ op: 'NOT', child: node });
    else onChange({ op: k as 'AND' | 'OR', children: 'children' in node ? node.children : [node, leaf()] });
  }
  return (
    <div className="branch">
      <Select label="逻辑" value={kind} onChange={change} options={['条件', 'AND', 'OR', 'NOT']} />
      {'atom' in node ? (
        <label>
          条件
          <select value={node.atom} onChange={(e) => onChange({ atom: e.target.value })}>
            {rules.map((r) => (
              <option value={r.id} key={r.id}>
                {r.description}
              </option>
            ))}
          </select>
        </label>
      ) : node.op === 'NOT' ? (
        <Branch node={node.child} rules={rules} onChange={(child) => onChange({ op: 'NOT', child })} />
      ) : (
        <>
          {node.children.map((c, i) => (
            <div key={i}>
              <Branch
                node={c}
                rules={rules}
                onChange={(v) =>
                  onChange({ ...node, children: node.children.map((x, j) => (j === i ? v : x)) })
                }
              />
              <button
                onClick={() => {
                  const rest = node.children.filter((_, j) => j !== i);
                  onChange(rest.length === 1 ? rest[0] : { ...node, children: rest });
                }}
              >
                移除此分支
              </button>
            </div>
          ))}
          <button onClick={() => onChange({ ...node, children: [...node.children, leaf()] })}>
            添加分支
          </button>
        </>
      )}
    </div>
  );
}
function operand(op: string, text: string): Rule['value'] {
  if (!text.trim()) return '';
  if (op === 'between') return text.split(/[|｜]/).map((v) => (v.trim() ? Number(v) : ''));
  if (op.endsWith('_set')) return text.split(/[|｜]/).map((x) => x.trim());
  if (op === 'exists') return text === 'true' ? true : text === 'false' ? false : text;
  if (['less_than', 'greater_than', 'less_or_equal', 'greater_or_equal'].includes(op)) return Number(text);
  return text;
}
type Change = { kind: string; key: string; before: unknown; after: unknown };
function describe(value: unknown): string {
  if (value == null) return '无';
  if (Array.isArray(value)) return value.map(describe).join('、');
  if (typeof value === 'boolean') return value ? '是' : '否';
  if (typeof value !== 'object') return labels[String(value)] ?? String(value);
  const obj = value as Record<string, unknown>;
  if (obj.atom) return String(obj.atom);
  if (obj.op === 'NOT') return 'NOT (' + describe(obj.child) + ')';
  if (Array.isArray(obj.children)) return '(' + obj.children.map(describe).join(' ' + obj.op + ' ') + ')';
  const fields: Record<string, string> = {
    description: '说明',
    quote: '引文',
    p: '段落索引',
    category: '类别',
    type: '方向',
    stage: '阶段',
    mode: '判定方式',
    field: '字段',
    op: '运算符',
    value: '取值',
    unit: '单位',
    required: '必需',
    labelZh: '中文',
    labelEn: '英文',
    status: '状态',
    priority: '优先级',
    text: '问题',
    answer: '答复',
    title: '标题',
    kind: '类型',
    en: '英文说明',
  };
  return Object.entries(obj)
    .filter(([k]) => Object.hasOwn(fields, k))
    .map(([k, v]) => fields[k] + ' ' + describe(v))
    .join(' · ');
}
function summarize(d: { changes: Change[]; status: string[] }) {
  const sections: Record<string, string> = {
    rules: '原子条件',
    tree: '逻辑树',
    questions: '审核问题',
    tags: '排除标签',
    framework: '框架',
    method: '解析方法',
    reviewCards: '审核卡',
  };
  return [
    d.status.join(' → '),
    ...d.changes.map(
      (c) =>
        (sections[c.kind] ?? c.kind) +
        ' ' +
        c.key +
        '\n原版　' +
        describe(c.before) +
        '\n此版　' +
        describe(c.after),
    ),
  ].join('\n\n');
}
function DocumentReview({ url }: { url: string }) {
  const [info, setInfo] = useState<Info>(),
    [ir, setIR] = useState<IR>(),
    [ver, setVer] = useState(0),
    [busy, wait] = useState(false),
    [msg, setMsg] = useState(''),
    [diff, setDiff] = useState('');
  const [phase, progress] = useState(''),
    [progressError, warn] = useState('');
  useEffect(() => {
    let live = true,
      timer: number;
    const stages: Record<string, string> = {
      extract: '模型正在提取原文条件',
      tree_rejected: '正在修复未通过校验的规则树',
      tree_repaired: '已修复规则树',
      questions: '正在整理审核问题',
      refine: '正在整理审核问题',
    };
    async function poll() {
      try {
        const r = await api<{ phase: string | null; version: number }>(url + '/progress');
        if (!live) return;
        warn('');
        progress(r.phase ? stages[r.phase] : '');
        if (r.phase) timer = window.setTimeout(poll, 1200);
        else if (!busy && info && r.version > info.versions[0].version && !dirty) await load();
      } catch {
        if (live) {
          progress('');
          warn('进度暂不可用，请检查本地服务');
        }
      }
    }
    if (info) timer = window.setTimeout(poll, busy ? 400 : 0);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [url, busy, info]);
  const [focus, locate] = useState(-1),
    [operation, op] = useState('');
  function point(n: number) {
    locate(n);
    const el = document.getElementById('source-' + n);
    if (el?.parentElement) el.parentElement.scrollTop = el.offsetTop - 35;
  }
  const [dirty, setDirty] = useState(false);
  function edit(next: IR) {
    if (ir && (next.rules !== ir.rules || next.tree !== ir.tree)) delete next.reviewCards;
    setIR(next);
    setDirty(true);
    setMsg('');
  }
  useEffect(() => {
    if (!dirty) return;
    function warnBeforeExit(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener('beforeunload', warnBeforeExit);
    return () => window.removeEventListener('beforeunload', warnBeforeExit);
  }, [dirty]);
  async function load(v?: number) {
    const d = await api<Info>(url),
      n = v ?? d.versions[0].version,
      r = await api<{ ir: IR }>(url + '/versions/' + n);
    setInfo(d);
    setIR(r.ir);
    setVer(n);
    setDirty(false);
    setDiff('');
  }
  async function run(f: () => Promise<void>) {
    wait(true);
    setMsg('');
    try {
      await f();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void run(() => load());
  }, [url]);
  if (!info || !ir) return <p role="status">{msg || '正在读取规则…'}</p>;
  const source = info.source,
    head = info.versions[0],
    selected = info.versions.find((h) => h.version === ver)!;
  const cards = questionReview(ir, source),
    decisions = cards.filter((c) => c.kind === 'decision');
  const questions = new Map(ir.questions.map((q) => [q.id, q]));
  function evidence(card: ReviewCard) {
    return (
      <details>
        <summary>查看依据和原始问题</summary>
        {card.sources.map((p) => (
          <blockquote key={p}>
            {source.blocks[p].location} · {source.blocks[p].text}
          </blockquote>
        ))}
        {card.ids.map((id) => {
          const q = questions.get(id)!;
          return (
            <p key={id}>
              {q.text}
              {q.answer && '　答复：' + q.answer}
            </p>
          );
        })}
      </details>
    );
  }
  const readonly = ver !== head.version || selected.status === 'locked';
  const patch = (r: Rule, part: Partial<Rule>) =>
    edit({ ...ir, rules: ir.rules.map((x) => (x.id === r.id ? { ...r, ...part } : x)) });
  async function save(action: string) {
    if (
      action === 'extract' &&
      !window.confirm(
        '向 DeepSeek 发送本文件的编号段落，提取规则并整理审核问题？使用本机账户计费，运行目录累计上限 ' +
          info!.limit +
          ' tokens。',
      )
    )
      return;
    if (
      action === 'refine' &&
      !window.confirm(
        '向 DeepSeek 发送此文档的段落、规则和问题，生成新版本的审核题？按本机账户计费，运行目录累计上限 ' +
          info!.limit +
          ' tokens。',
      )
    )
      return;
    if (action === 'lock' && !window.confirm('已核对原文、逻辑、问题答复及标签，锁定当前规则版本？')) return;
    op(action);
    await run(async () => {
      const saved = await api<Head>(url + '/versions', {
        baseVersion: ver,
        action,
        confirmed: true,
        ir: ['lock', 'save'].includes(action) ? ir : undefined,
      });
      await load(saved.version);
      setMsg('版本 ' + saved.version + ' 已保存');
    });
  }
  function addRule() {
    if (!ir) return;
    const b = source.blocks.find((b) => !b.heading) ?? source.blocks[0];
    const rule: Rule = {
      id: 'u_' + crypto.randomUUID(),
      p: b.index,
      quote: b.text,
      description: b.text,
      category: 'other',
      type: 'include',
      stage: 'abstract',
      mode: 'semantic',
      required: false,
      field: 'concept',
      op: 'semantic_match',
      value: b.text,
      unit: '',
      en: 'Criterion not satisfied',
      reasonCode: 'pending',
      unknownPolicy: 'review',
      ambiguityFlags: [],
    };
    edit({ ...ir, rules: [...ir.rules, rule] });
  }
  return (
    <section className="protocol">
      <h2>{source.filename}</h2>
      <p>
        <a href={url + '/original'}>下载原件</a> ·{' '}
        <a href={url + '/versions/' + ver} download>
          导出此版 IR
        </a>{' '}
        · {source.blocks.length} 个非空段落
      </p>
      <div className="compare">
        <div className="source">
          <h3>原始标准 · 只读</h3>
          <details>
            <summary>文档 SHA-256</summary>
            <code>{source.sha256}</code>
          </details>
          {source.blocks.map((b) => (
            <div id={'source-' + b.index} className={focus === b.index ? 'point' : ''} key={b.index}>
              <small>
                § {b.index + 1}　{b.location}　{b.section}
              </small>
              <p className={b.heading ? 'heading' : ''}>{b.text}</p>
            </div>
          ))}
        </div>
        <div className="rules">
          <h3>机器规则 · {ir.framework}</h3>
          {progressError && <p role="alert">{progressError}</p>}
          <fieldset disabled={busy || !!phase}>
            <label>
              规则版本
              <select
                value={ver}
                onChange={(e) => {
                  if (!dirty || confirm('放弃未保存的编辑并切换版本？'))
                    void run(() => load(+e.target.value));
                }}
              >
                {info.versions.map((v) => (
                  <option value={v.version} key={v.id}>
                    v{v.version} · {v.status === 'locked' ? '已锁定' : '草稿'}
                  </option>
                ))}
              </select>
            </label>
            {ver > 1 && (
              <button
                onClick={() =>
                  void run(async () => {
                    const d = await api<{ changes: Change[]; status: string[] }>(
                      url + '/diff?from=' + (ver - 1) + '&to=' + ver,
                    );
                    setDiff(summarize(d));
                  })
                }
              >
                与上一版比较
              </button>
            )}
            {diff && <pre>{diff}</pre>}
            {!readonly && (
              <button disabled={!info.live || dirty} onClick={() => save('extract')}>
                DeepSeek 解析全文
              </button>
            )}
            {!info.live && <p>当前为离线模式，可人工整理规则。启用模型解析请用 -WithDeepSeek 启动工作台。</p>}
            <fieldset disabled={readonly}>
              <label>
                研究框架
                <input value={ir.framework} onChange={(e) => edit({ ...ir, framework: e.target.value })} />
              </label>
              <h3>待确认问题</h3>
              {!readonly && info.live && ir.questions.length > 0 && (
                <button disabled={dirty} onClick={() => save('refine')}>
                  重新整理审核问题
                </button>
              )}
              <p>
                已答 {decisions.filter((c) => questions.get(c.id)?.answer.trim()).length} / {decisions.length}{' '}
                题。可直接选一个口径，也可填写自己的决定。保存草稿后可继续修改。
              </p>
              {decisions.map((card) => {
                const q = questions.get(card.id)!;
                const answer = (value: string) =>
                  edit({
                    ...ir,
                    questions: ir.questions.map((x) => (x.id === q.id ? { ...x, answer: value } : x)),
                  });
                return (
                  <div className="question" key={q.id}>
                    <h4>{card.title}</h4>
                    {card.example && <p>{card.example}</p>}
                    {card.choices.map((choice) => (
                      <label key={choice}>
                        <input
                          type="radio"
                          name={q.id}
                          checked={q.answer === choice}
                          onChange={() => answer(choice)}
                        />
                        {choice}
                      </label>
                    ))}
                    <label>
                      本研究采用的口径
                      <textarea
                        value={q.answer}
                        maxLength={2000}
                        placeholder="选择上面的选项，或直接填写"
                        onChange={(e) => answer(e.target.value)}
                      />
                    </label>
                    {evidence(card)}
                  </div>
                );
              })}
              {decisions.length > 0 && (
                <p>答复会随版本保存。若选择的口径与下方规则不同，请在锁定前同步修改规则。</p>
              )}
              {(['case', 'note'] as const).map((kind) => {
                const rows = cards.filter((c) => c.kind === kind);
                return (
                  rows.length > 0 && (
                    <details key={kind}>
                      <summary>
                        {kind === 'case' ? '遇到具体论文时再判' : '已核对的原文与技术提示'}（{rows.length}）
                      </summary>
                      {rows.map((c) => (
                        <div key={c.id}>
                          <p>{c.title}</p>
                          {evidence(c)}
                        </div>
                      ))}
                    </details>
                  )
                );
              })}
              <h3>原子条件（{ir.rules.length}）</h3>
              {ir.rules.map((r, i) => (
                <details key={r.id} onClick={() => point(r.p)}>
                  <summary>
                    {i + 1}. {r.description}{' '}
                    <small>
                      {' '}
                      · {labels[r.category]} / {labels[r.stage]} · § {r.p + 1}
                    </small>
                  </summary>
                  <small>{r.id}</small>
                  <label>
                    来源位置
                    <select
                      value={r.p}
                      onChange={(e) => {
                        const b = source.blocks[+e.target.value];
                        point(b.index);
                        patch(r, { p: b.index, quote: b.text });
                      }}
                    >
                      {source.blocks.map((b) => (
                        <option key={b.index} value={b.index}>
                          {b.location} · {b.text.slice(0, 40)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <blockquote>{source.blocks[r.p].text}</blockquote>
                  <label>
                    逐字引文
                    <textarea value={r.quote} onChange={(e) => patch(r, { quote: e.target.value })} />
                  </label>
                  <label>
                    条件说明
                    <input
                      value={r.description}
                      onChange={(e) => patch(r, { description: e.target.value })}
                    />
                  </label>
                  <div className="choices">
                    {(
                      [
                        ['category', '类别', categories],
                        ['type', '纳排方向', ['include', 'exclude', 'context']],
                        ['stage', '适用阶段', ['abstract', 'fulltext', 'cross_record', 'extraction']],
                        ['mode', '判断方式', ['deterministic', 'semantic', 'hybrid']],
                        ['field', '事实字段', fields],
                        ['op', '运算符', operators],
                      ] as [keyof Rule, string, string[]][]
                    ).map(([key, label, opts]) => (
                      <Select
                        key={key}
                        label={label}
                        options={opts}
                        value={String(r[key])}
                        onChange={(v) => patch(r, { [key]: v })}
                      />
                    ))}
                  </div>
                  <label>
                    比较值（区间和集合用 | 分隔，存在性取 true 或 false）
                    <input
                      key={ver + ':' + r.op}
                      defaultValue={Array.isArray(r.value) ? r.value.join('|') : String(r.value)}
                      onBlur={(e) => {
                        if (e.target.value !== String(Array.isArray(r.value) ? r.value.join('|') : r.value))
                          patch(r, { value: operand(r.op, e.target.value) });
                      }}
                    />
                  </label>
                  <label>
                    单位
                    <input value={r.unit} onChange={(e) => patch(r, { unit: e.target.value })} />
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={r.required}
                      onChange={(e) => patch(r, { required: e.target.checked })}
                    />
                    必需条件
                  </label>
                  <button onClick={() => edit({ ...ir, rules: ir.rules.filter((x) => x.id !== r.id) })}>
                    移除条件
                  </button>
                </details>
              ))}
              <button onClick={addRule}>添加原子条件</button>
              <h3>纳入逻辑</h3>
              <p>AND 要求全部满足，OR 要求至少一项满足，NOT 表示取反。独立排除项应分别取反后用 AND 连接，命中任一项即可建议排除。组合条件与例外须按原文分组。未报告的事实保留 UNKNOWN。</p>
              <details>
                <summary>{ir.tree ? '查看或编辑逻辑树' : '建立逻辑树'}</summary>
                {ir.tree ? (
                  <Branch
                    node={ir.tree}
                    rules={ir.rules.filter((r) => r.required)}
                    onChange={(tree) => edit({ ...ir, tree })}
                  />
                ) : (
                  <p>待建立逻辑树。</p>
                )}
                <button onClick={() => edit({ ...ir, tree: group(ir.rules) })}>
                  用当前必需条件建立 AND 草稿
                </button>{' '}
                <button onClick={() => edit({ ...ir, tree: null })}>清空逻辑树</button>
              </details>
              <h3>排除标签（{ir.tags.length}）</h3>
              {ir.tags.map((t) => (
                <details key={t.reasonCode}>
                  <summary>
                    {t.labelZh} · {t.origin === 'explicit' ? '原文排除' : '反向推导'}
                  </summary>
                  <InitialLabels items={t.initialLabels} update={initialLabels=>edit({...ir,tags:ir.tags.map(x=>x===t?{...x,initialLabels}:x)})}/>
                  {(['labelZh', 'labelEn', 'priority', 'status'] as const).map((k, i) => {
                    const update = (v: string) =>
                      edit({
                        ...ir,
                        tags: ir.tags.map((x) =>
                          x === t ? { ...x, [k]: k === 'priority' ? Number(v) : v } : x,
                        ),
                      });
                    return k === 'status' ? (
                      <Select
                        key={k}
                        label="标签状态"
                        options={['suggested', 'enabled', 'disabled']}
                        value={t[k]}
                        onChange={update}
                      />
                    ) : (
                      <label key={k}>
                        {['中文标签', '英文标签', '优先级'][i]}
                        <input value={t[k]} onChange={(e) => update(e.target.value)} />
                      </label>
                    );
                  })}
                </details>
              ))}
            </fieldset>
            <div className="actions">
              {!readonly && (!ir.tree || decisions.some((c) => !questions.get(c.id)?.answer.trim())) && (
                <p>无法锁定 · 请完成逻辑树并答复全部待确认问题。新发现的问题请保存草稿后核对。</p>
              )}
              {!readonly && (
                <>
                  <button onClick={() => save('save')}>保存草稿</button>
                  <button
                    className="primary"
                    disabled={!ir.tree || decisions.some((c) => !questions.get(c.id)?.answer.trim())}
                    onClick={() => save('lock')}
                  >
                    确认并锁定版本
                  </button>
                </>
              )}
              {ver === head.version && selected.status === 'locked' && (
                <button onClick={() => save('fork')}>从锁定版创建草稿</button>
              )}
            </div>
          </fieldset>
          <p role="status">
            {phase ||
              (busy
                ? operation === 'extract'
                  ? '正在等待模型解析与校验…'
                  : '处理中…'
                : msg || (dirty ? '有未保存的编辑' : ''))}
          </p>
        </div>
      </div>
    </section>
  );
}
function ProjectDocuments({ project }: { project: string }) {
  const root = '/api/projects/' + project + '/documents';
  const [docs, setDocs] = useState<{ id: string; filename: string }[]>([]),
    [doc, open] = useState(''),
    [file, setFile] = useState<File | null>(null),
    [text, setText] = useState(''),
    [msg, setMsg] = useState(''),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    api<typeof docs>(root)
      .then((rows) => {
        setDocs(rows);
        open(rows.find((r) => r.id === localStorage.getItem(root))?.id ?? rows[0]?.id ?? '');
      })
      .catch((e) => setMsg(e.message));
  }, [root]);
  async function importFile() {
    setBusy(true);
    setMsg('');
    try {
      const f = file ?? new File([text], '粘贴标准.txt', { type: 'text/plain' });
      if (f.size > 2097152) throw Error(errors.document_size);
      const base64 = await new Promise<string>((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result).split(',')[1]);
        r.onerror = () => reject(Error('文件读取失败'));
        r.readAsDataURL(f);
      });
      const { id } = await api<{ id: string }>(root, { filename: f.name, base64 });
      setDocs(await api<typeof docs>(root));
      open(id);
      localStorage.setItem(root, id);
      setFile(null);
      setText('');
      setMsg('原文已导入。');
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <section className="protocol">
        <details open={!docs.length}>
          <summary>导入纳排标准</summary>
          <label>
            选择文件（DOCX、TXT、Markdown）
            <input
              key={doc}
              type="file"
              accept=".docx,.txt,.md,.markdown"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <label>
            或粘贴标准
            <textarea disabled={!!file} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <button disabled={busy || (!file && !text.trim())} onClick={importFile}>
            导入到本项目
          </button>{' '}
          <span role="status">{msg}</span>
        </details>
        {docs.length > 0 && (
          <label>
            项目文档
            <select
              value={doc}
              onChange={(e) => {
                open(e.target.value);
                localStorage.setItem(root, e.target.value);
              }}
            >
              {docs.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.filename} · {d.id.slice(0, 5)}
                </option>
              ))}
            </select>
          </label>
        )}
      </section>
      {doc && <DocumentReview key={doc} url={root + '/' + doc} />}
    </>
  );
}
export type Project = { id: string; name: string; createdAt: string };
export function CriteriaEditor({
  projects,
  onSaved,
  onSelect,
}: {
  onSelect: (id: string) => void;
  projects: Project[];
  onSaved: (p: Project) => void;
}) {
  const [selected, select] = useState<string>(),
    [entry, setEntry] = useState<string>(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState('');
  const project = selected === undefined ? projects[0] : projects.find((p) => p.id === selected);
  const name = entry ?? project?.name ?? '';
  async function save() {
    const trimmed = name.trim();
    if (busy || !trimmed || trimmed === project?.name) return;
    setBusy(true);
    setMessage('');
    try {
      const saved = project
        ? await api<Project>('/api/projects/' + project.id + '/rename', {
            name: trimmed,
            previousName: project.name,
          })
        : await api<Project>('/api/projects', { name: trimmed });
      onSaved(saved);
      select(saved.id);
      setEntry(undefined);
      setMessage(project ? '项目名称已保存。' : '项目已创建。');
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <section>
        <form
          className="bar"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <label>
            研究项目
            <input
              placeholder="输入研究项目名称"
              value={name}
              maxLength={160}
              required
              disabled={busy}
              onChange={(e) => {
                setEntry(e.target.value);
                setMessage('');
              }}
            />
          </label>
          <button disabled={busy || !name.trim() || name.trim() === project?.name}>
            {project ? '保存项目名称' : '创建项目'}
          </button>
          {projects.length > 0 && (
            <label>
              切换项目
              <select
                disabled={busy}
                value={project?.id ?? ''}
                onChange={(e) => {
                  select(e.target.value);
                  if (e.target.value) onSelect(e.target.value);
                  setEntry(undefined);
                  setMessage('');
                }}
              >
                {projects.map((p) => (
                  <option value={p.id} key={p.id}>
                    {p.name}
                  </option>
                ))}
                <option value="">新建项目…</option>
              </select>
            </label>
          )}
        </form>
        {message && <p role="status">{message}</p>}
      </section>
      {project && <ProjectDocuments key={project.id} project={project.id} />}
    </>
  );
}
