import { useState, useEffect } from 'react';
import { Search, Upload, ArrowRight } from 'lucide-react';
import {
  api,
  Badge,
  ErrorBox,
  Pager,
  date,
  useAction,
  useData,
  useSaved,
  type Row,
  type Props,
  type Entry,
  type Version,
} from './ui';

export type Span = { field: string; start: number; end: number; original: string };
export function Paper({ record: r, span }: { record: Row; span?: Span }) {
  useEffect(() => {
    if (span) document.querySelector('.paper mark')?.scrollIntoView({ block: 'center' });
  }, [span]);
  function field(k: string, value: string) {
    if (!span || span.field !== k || value?.slice(span.start, span.end) !== span.original) return value;
    return (
      <>
        {value.slice(0, span.start)}
        <mark>{span.original}</mark>
        {value.slice(span.end)}
      </>
    );
  }
  return (
    <article className="paper">
      <small>
        {r.journal}　{r.year}　{field('language', r.language)}　
        {field('publicationType', r.publicationTypes.join(' · '))}
      </small>
      <h2>{field('title', r.title)}</h2>
      <p>{r.authors.join(', ')}</p>
      <small>
        DOI {r.doi || '—'}　 PMID {r.pmid || '—'}
      </small>
      <h3>摘要原文</h3>
      {r.tags?.includes('ABSTRACT_TRUNCATED') && (
        <p role="alert">摘要疑似截断，未用于筛选。请核对完整来源。</p>
      )}
      <div className="abstract">{field('abstract', r.abstract || '未提供摘要')}</div>
      <h3>关键词</h3>
      {r.keywords.join(' · ') || '—'}
      <p>MeSH　{r.meshTerms?.join(' · ') || '—'}</p>
      <details>
        <summary>来源 · {r.sourceDatabase} / 原始题录</summary>
        <pre>{r.originalRecord}</pre>
      </details>
    </article>
  );
}
const groupNames: Record<string, string> = {
  IDENTIFIER_CONFLICT: '标识符冲突',
  RELATED_REPORT: '疑似关联报告',
  TITLE_AUTHORS_YEAR: '题名、作者及年份一致',
  FUZZY: '疑似重复',
};
function Duplicates({ base, refresh }: Props & { refresh: () => void }) {
  const [page, to] = useState(1),
    [id, pick] = useState(''),
    [primary, choose] = useState(''),
    [reason, write] = useState(''),
    [reviewer, sign] = useSaved('reviewer', '');
  const root = base + '/literature/groups',
    groups = useData(root + '?limit=10&offset=' + (page - 1) * 10),
    preview = useData(id ? root + '/' + id : ''),
    g = preview.data,
    a = useAction();
  const merged = g?.state === 'merged',
    blocked = ['IDENTIFIER_CONFLICT', 'RELATED_REPORT'].includes(g?.kind);
  function submit() {
    if (
      !g ||
      !confirm(
        '核对题名、DOI、PMID 及来源后，确认' +
          (merged ? '撤销合并' : '合并') +
          g.ids.length +
          ' 条记录？保留所有原件。',
      )
    )
      return;
    void a.run(async () => {
      await api(root + '/' + id + '/' + (merged ? 'undo' : 'confirm'), {
        confirmed: true,
        revision: g.revision,
        memberIds: g.ids,
        primaryId: g.primaryId || primary,
        reason,
        reviewer,
      });
      pick('');
      write('');
      groups.reload();
      refresh();
      return '去重记录已保存';
    });
  }
  return (
    <section>
      <h2>重复组核对</h2>
      <ErrorBox error={groups.error || preview.error} />
      <div className="bar">
        {groups.data?.items.map((x: Row, i: number) => (
          <button
            key={x.id}
            onClick={() => {
              pick(x.id);
              choose('');
            }}
          >
            {i + 1} · {groupNames[x.kind] ?? x.kind} / {x.ids.length} 篇 ·{' '}
            {x.state === 'merged' ? '已合并' : '待核对'}
          </button>
        ))}
      </div>
      <Pager
        page={page}
        total={groups.data?.total || 0}
        size={10}
        on={(n) => {
          pick('');
          to(n);
        }}
      />
      {g && (
        <>
          <p>请选择保留的主记录，合并只关联来源。{blocked && '标识冲突或关联报告需独立核查，禁止合并。'}</p>
          {g.members.map((m: Row) => (
            <label className="line" key={m.id}>
              <input
                type="radio"
                name="primary"
                disabled={merged || blocked}
                checked={(g.primaryId || primary) === m.id}
                onChange={() => choose(m.id)}
              />
              {m.title} · {m.authors.join(', ')} · {m.year} · DOI {m.doi || '—'} · PMID {m.pmid || '—'} ·{' '}
              {m.sourceDatabase} / {m.externalId} · {m.id}
            </label>
          ))}
          {g.history.map((h: Row) => (
            <p key={h.revision}>
              {date(h.createdAt)} · {h.reviewer} · {h.action} · {h.reason}
            </p>
          ))}
          <div className="bar">
            <label>
              核对人
              <input value={reviewer} onChange={(e) => sign(e.target.value)} />
            </label>
            <label>
              核对说明
              <input value={reason} onChange={(e) => write(e.target.value)} />
            </label>
            <button
              disabled={a.busy || blocked || (!merged && !primary) || !reviewer.trim() || !reason.trim()}
              onClick={submit}
            >
              {merged ? '撤销合并' : '确认去重'}
            </button>
          </div>
        </>
      )}
      {a.notice}
    </section>
  );
}
export function Library({ base }: Props) {
  const [tab, switchTo] = useState('文献列表'),
    [page, to] = useState(1),
    [filters, change] = useState<Record<string, string>>({}),
    [q, setQ] = useState(''),
    [id, pick] = useState(''),
    [selected, select] = useSaved<string[]>(base + 'selected', []),
    [file, choose] = useState<File>(),
    [enc, encoding] = useState('auto'),
    [historyPage, turn] = useState(1);
  const rows = useData<{ items: Entry[]; total: number }>(
      base + '/records?' + new URLSearchParams({ ...filters, page: String(page) }),
    ),
    types = useData<string[]>(base + '/types'),
    reasons = useData<{code:string;label:string;n:number;version:number}[]>(base+'/initial-labels'),
    catalog = useData<Version[]>(base + '/catalog'),
    detail = useData(id ? base + '/literature/' + id : ''),
    history = useData<Row[]>(base + '/literature/imports?limit=25&offset=' + (historyPage - 1) * 25),
    a = useAction();
  const filter = (key: string, v: string) => {
    change({ ...filters, [key]: v });
    to(1);
  };
  function upload() {
    if (file)
      void a.run(async () => {
        if (file.size > 64 * 1024 * 1024) throw Error('请将文件拆分为 64 MiB 以内的批次');
        const base64 = await new Promise<string>((ok, no) => {
          const r = new FileReader();
          r.onload = () => ok(String(r.result).split(',')[1]);
          r.onerror = () => no(Error('读取失败'));
          r.readAsDataURL(file);
        });
        const result = await api(base + '/literature/imports', {
          filename: file.name,
          base64,
          encoding: enc,
        });
        history.reload();
        turn(1);
        rows.reload();
        types.reload();
        change({});
        setQ('');
        to(1);
        switchTo('文献列表');
        choose(undefined);
        return (
          '成功导入 ' +
          result.imported +
          ' 条 · 失败 ' +
          result.failed +
          ' 条 ' +
          result.failures
            .slice(0, 5)
            .map((x: Row) => x.index + ' ' + x.reason)
            .join('，')
        );
      });
  }
  const list = rows.data?.items ?? [];
  return (
    <>
      <section>
        <div className="bar">
          {['文献列表', '导入文献', '导入历史', '重复组'].map((x) => (
            <button key={x} className={x === tab ? 'selected' : ''} onClick={() => switchTo(x)}>
              {x}
            </button>
          ))}
          <a className="push" href="#/screen">
            {selected.length ? '筛选已选文献 (' + selected.length + ')' : '前往智能筛选'} <ArrowRight />
          </a>
        </div>
        {a.notice}
        <ErrorBox error={rows.error || detail.error || history.error || types.error || catalog.error} />
        {tab === '导入文献' && (
          <>
            <p>支持 RIS、BibTeX、PubMed XML、CSV、TSV。每批最多 64 MiB。</p>
            <div className="bar">
              <input
                aria-label="题录文件"
                type="file"
                accept=".ris,.bib,.bibtex,.xml,.csv,.tsv"
                onChange={(e) => choose(e.target.files?.[0])}
              />
              <select value={enc} onChange={(e) => encoding(e.target.value)}>
                {['auto', 'utf-8', 'utf-16le', 'utf-16be', 'gb18030', 'big5'].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <button className="primary" disabled={!file || a.busy} onClick={upload}>
                <Upload />
                开始导入
              </button>
            </div>
          </>
        )}
        {tab === '导入历史' && (
          <>
            {history.data?.map((x) => (
              <div className="line spread" key={x.id}>
                <button
                  className="link"
                  onClick={() => {
                    filter('batch', x.id);
                    switchTo('文献列表');
                  }}
                >
                  {x.filename}
                </button>
                <span>
                  {date(x.createdAt)} · {x.encoding} · 成功 {x.imported} / 失败 {x.failed}
                </span>
                <a download href={base + '/literature/imports/' + x.id}>
                  批次明细
                </a>
              </div>
            ))}
            <button disabled={historyPage === 1} onClick={() => turn(historyPage - 1)}>
              上一页
            </button>
            <button disabled={history.data?.length !== 25} onClick={() => turn(historyPage + 1)}>
              下一页
            </button>
          </>
        )}
        {tab === '文献列表' && (
          <>
            <form
              className="bar filters"
              onSubmit={(e) => {
                e.preventDefault();
                filter('query', q.trim());
              }}
            >
              <input placeholder="题名、摘要、DOI 或 PMID" value={q} onChange={(e) => setQ(e.target.value)} />
              <button>
                <Search />
                检索
              </button>
              <select
                aria-label="研究类型"
                value={filters.type || ''}
                onChange={(e) => filter('type', e.target.value)}
              >
                <option value="">全部研究类型</option>
                {types.data?.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <select
                aria-label="筛选状态"
                value={filters.state || ''}
                onChange={(e) => filter('state', e.target.value)}
              >
                <option value="">全部状态</option>
                {Object.entries({
                  unscreened: '未筛选',
                  KEEP: '纳入',
                  EXCLUDE_SUGGESTED: '排除',
                  REVIEW_REQUIRED: '人工复核',
                  initial_review: '初筛优先复核',
                  await_fulltext: '初筛未决 · 待全文核查',
                  failed: '筛选失败',
                  confirmed: '人工已确认',
                  check: '需检查',
                  fulltext: '待全文',
                }).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <select aria-label="初筛命中原因" value={filters.initialLabel||''} onChange={e=>filter('initialLabel',e.target.value)}>
                <option value="">全部初筛原因</option>
                {reasons.data?.map(x=><option key={x.code} value={x.code}>{x.label} · v{x.version}（{x.n}）</option>)}
              </select>
              <select
                aria-label="排除标签"
                value={filters.tag || ''}
                onChange={(e) => filter('tag', e.target.value)}
              >
                <option value="">全部标签</option>
                {catalog.data
                  ?.filter((x) => x.status === 'locked')
                  .flatMap((v) =>
                    v.tags.map((t) => (
                      <option key={v.id + t.reasonCode} value={t.reasonCode}>
                        {t.labelZh} · v{v.version}
                      </option>
                    )),
                  )}
              </select>
              <label>
                <input
                  type="checkbox"
                  checked={!!filters.missing}
                  onChange={(e) => filter('missing', e.target.checked ? '1' : '')}
                />
                缺失摘要
              </label>
              <button
                type="button"
                onClick={() => {
                  change({});
                  setQ('');
                  to(1);
                }}
              >
                重置{filters.batch ? '批次' : ''}
              </button>
            </form>
            <div className="spread">
              <button className="link" onClick={() => select([])}>
                清除勾选 ({selected.length})
              </button>
              <Pager page={page} total={rows.data?.total ?? 0} on={to} />
            </div>
            <table>
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      aria-label="全选本页"
                      checked={!!list.length && list.every((x) => selected.includes(x.id))}
                      onChange={(e) =>
                        select(
                          e.target.checked
                            ? [...new Set([...selected, ...list.map((x) => x.id)])]
                            : selected.filter((id) => !list.some((x) => x.id === id)),
                        )
                      }
                    />
                  </th>
                  <th>文献题名 / 标识符</th>
                  <th>年份 · 类型</th>
                  <th>机器建议</th>
                  <th>人工决定</th>
                </tr>
              </thead>
              <tbody>
                {list.map((x) => (
                  <tr key={x.id}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={'勾选 ' + x.title}
                        checked={selected.includes(x.id)}
                        onChange={(e) =>
                          select(e.target.checked ? [...selected, x.id] : selected.filter((i) => i !== x.id))
                        }
                      />
                    </td>
                    <td>
                      <button className="link" onClick={() => pick(x.id)}>
                        {x.title}
                      </button>
                      <small>
                        {x.doi} {x.pmid} {x.missing ? '缺失摘要' : ''}
                      </small>
                    </td>
                    <td>
                      {x.year} {JSON.parse(x.types).join(', ')}
                    </td>
                    <td>
                      <Badge value={x.machine} />
                      {x.machineReason && <small>{x.machineReason}</small>}
                      {x.task === 'FAILED' && <Badge value="FAILED" />}
                    </td>
                    <td>{x.human ? <Badge value={x.human} /> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!list.length && <p>暂无匹配文献，可切换到“导入文献”或调整检索条件。</p>}
          </>
        )}
      </section>
      {tab === '重复组' && (
        <Duplicates
          base={base}
          refresh={() => {
            rows.reload();
            select([]);
          }}
        />
      )}
      {id && (
        <div className="overlay" onClick={() => pick('')}>
          <section onClick={(e) => e.stopPropagation()}>
            <div className="spread">
              <h2>文献详情</h2>
              <button onClick={() => pick('')}>关闭</button>
            </div>
            <ErrorBox error={detail.error} />
            {detail.data && <Paper record={detail.data.record} />}
            {detail.data?.noteexpress && (
              <details>
                <summary>NoteExpress · 最近导入快照</summary>
                <p>
                  库 ID {detail.data.noteexpress.library_id} · UID{' '}
                  {detail.data.noteexpress.external_record_id}
                </p>
                <p>原有标签　{detail.data.noteexpress.tags || '未提供'}</p>
                <p>备注　{detail.data.noteexpress.memo || '未提供'}</p>
                <small>{new Date(detail.data.noteexpress.at).toLocaleString()} · 以外部最新回读为准</small>
              </details>
            )}
          </section>
        </div>
      )}
    </>
  );
}
