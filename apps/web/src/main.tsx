import { createRoot } from 'react-dom/client';
import { Component, useEffect, useState } from 'react';
import {
  FlaskConical,
  Layers,
  LayoutDashboard,
  NotebookTabs,
  LibraryBig,
  ScanLine,
  BookOpenCheck,
  Tags,
  ChartNoAxesCombined,
  Plug,
  Settings,
  ArrowRight,
  Plus,
  Database,
  FolderOpen,
} from 'lucide-react';
import { currentPage, routes, type Page } from './routes';
import { CriteriaEditor } from './CriteriaEditor';
import { Library } from './Library';
import { Screen } from './Screen';
import { Review } from './Review';
import { SettingsPage, TagsPage } from './Manage';
import {
  api,
  useAction,
  useData,
  useSaved,
  Metrics,
  Downloads,
  Badge,
  ErrorBox,
  date,
  ver,
  type Row,
  type Project,
  type Version,
} from './ui';
import './style.css';
import { Demo } from './Demo';
const icons = {
  overview: LayoutDashboard,
  criteria: NotebookTabs,
  library: LibraryBig,
  screen: ScanLine,
  review: BookOpenCheck,
  tags: Tags,
  statistics: ChartNoAxesCombined,
  demo: FlaskConical,
  integrations: Plug,
  settings: Settings,
};
function Backups() {
  const { data, error, reload } = useData('/api/local'),
    a = useAction();
  const [name, pick] = useState('');
  return (
    <details>
      <summary>数据库备份与恢复</summary>
      <ErrorBox error={error} />
      <p>
        完整备份包含本机所有项目和文献原件，不含密钥。恢复将生成独立副本，重启后切换，不覆盖当前库。请先暂停任务。
      </p>
      <div className="bar">
        <button
          disabled={!data?.configurable || a.busy}
          onClick={() =>
            a.run(async () => {
              const r = await api('/api/local/backup', {});
              reload();
              pick(r.name);
              return '已备份并通过完整性检查';
            })
          }
        >
          创建本地备份
        </button>
        <select aria-label="恢复来源" value={name} onChange={(e) => pick(e.target.value)}>
          <option value="">默认数据库</option>
          {data?.backups.map((n: string) => (
            <option key={n} value={n}>
              {new Date(+n.split('-')[1]).toLocaleString()}
            </option>
          ))}
        </select>
        <button
          disabled={!data?.configurable || a.busy}
          onClick={() =>
            confirm('下次启动切换到' + (name ? '备份副本' : '默认数据库') + '？') &&
            a.run(async () => {
              await api('/api/local/restore', { name, confirmed: true });
              reload();
              return '已设置，请关闭服务并重新启动';
            })
          }
        >
          {name ? '恢复到副本' : '切回默认库'}
        </button>
      </div>
      {a.notice}
      <p>当前库 · {data?.file}</p>
    </details>
  );
}
function Pricing({ base, cost, reload }: { base: string; cost: Row; reload: () => void }) {
  const [input, rate] = useState(String(cost.inputRate ?? '')),
    [output, price] = useState(String(cost.outputRate ?? '')),
    a = useAction();
  return (
    <details>
      <summary>
        已知用量费用估算 · {cost.estimatedCNY === null ? '未设置单价' : '¥ ' + cost.estimatedCNY.toFixed(6)}
      </summary>
      <p>按本项目所有批量任务统一估算，不含未知用量或标准解析。请以实际账单为准。留空清除单价。</p>
      <form
        className="bar"
        onSubmit={(e) => {
          e.preventDefault();
          void a.run(async () => {
            await api(base + '/pricing', {
              inputRate: input ? +input : null,
              outputRate: output ? +output : null,
            });
            reload();
            return '估算已更新';
          });
        }}
      >
        <label>
          输入元 / 百万 tokens
          <input type="number" min="0" step="any" value={input} onChange={(e) => rate(e.target.value)} />
        </label>
        <label>
          输出元 / 百万 tokens
          <input type="number" min="0" step="any" value={output} onChange={(e) => price(e.target.value)} />
        </label>
        <button>保存单价</button>
      </form>
      {a.notice}
    </details>
  );
}
function Dashboard({ base, stats = false }: { base: string; stats?: boolean }) {
  const { data: r, error, reload } = useData(base + '/report'),
    catalog = useData<Version[]>(base + '/catalog'),
    jobs = useData<Row[]>(base + '/screening-jobs?limit=5');
  const versions = catalog.data ?? [],
    latest = versions.find((v) => v.status === 'locked');
  if (!r) return <ErrorBox error={error} />;
  return (
    <>
      <ErrorBox error={catalog.error || jobs.error} />
      <Metrics
        items={{
          导入文献: r.total,
          去重后: r.active,
          题摘初筛完成: r.screened,
          待人工审核: r.pending,
          人工确认排除: r.exclude,
          机器直接排除: r.autoExclude,
          保留至全文: r.keep + r.autoKeep,
        }}
      />
      <div className="two">
        <section>
          <h2>{stats ? 'PRISMA · 研究流程' : '初筛进度'}</h2>
          <div className="spread">
            <b>
              {r.screened} / {r.active} 篇
            </b>
            <strong>{r.active ? Math.round((100 * r.screened) / r.active) : 0}%</strong>
          </div>
          <progress max={r.active || 1} value={r.screened} />
          {stats ? (
            <>
              {r.flow.map(([k, n]: [string, number | null]) => (
                <div className="line spread" key={k}>
                  {k}
                  <b>{n ?? '未完成'}</b>
                </div>
              ))}
              <p>机器直接纳入、人工保留及人工标为待全文复筛的记录计入转入全文。全文阶段尚未实施。</p>
            </>
          ) : (
            <>
              <p>最近锁定 · {latest ? ver(latest) : '暂无，先确认纳排标准'}</p>
              <div className="bar">
                {(['criteria', 'library', 'screen', 'review'] as const).map((k) => (
                  <a aria-label={'前往' + routes[k]} key={k} href={'#/' + k}>
                    {routes[k]} <ArrowRight />
                  </a>
                ))}
              </div>
            </>
          )}
        </section>
        <section>
          <h2>{stats ? '机器建议与批量用量' : '近期任务'}</h2>
          {stats ? (
            <>
              {Object.entries(r.machine).map(([k, n]) => (
                <div className="line spread" key={k}>
                  <Badge value={k} />
                  {String(n)}
                </div>
              ))}
              <p>
                最近任务失败 {r.failed} 篇 · 累计运行 {(r.cost.durationMs / 1000).toFixed(1)} 秒
              </p>
              <p>
                API 调用 {r.cost.calls} 次 · 已知 {r.cost.tokens} tokens · 含预留 {r.cost.charged} · 未知用量{' '}
                {r.cost.unknown} 次
              </p>
              <Pricing base={base} cost={r.cost} reload={reload} />
            </>
          ) : jobs.data?.length ? (
            jobs.data.map((j) => (
              <div key={j.id} className="line spread">
                <a
                  href="#/screen"
                  onClick={() => localStorage.setItem('ms:' + base + 'job', JSON.stringify(j.id))}
                >
                  {date(j.createdAt)}
                </a>
                <Badge value={j.status} />
              </div>
            ))
          ) : (
            <p>还没有批量任务。锁定规则并导入题录后即可开始。</p>
          )}
        </section>
      </div>
      <section>
        <h2>主要排除原因</h2>
        <p>
          每篇按最近成功筛选统计，机器建议与人工决定分别计数。直接模式的自动纳入和排除不进入待人工审核，可按机器结果抽查和改判。
        </p>
        {r.reasons.length ? (
          <table>
            <thead>
              <tr>
                <th>规则版本</th>
                <th>排除标签</th>
                <th>机器建议</th>
                <th>人工确认</th>
              </tr>
            </thead>
            <tbody>
              {r.reasons.map((x: Row, i: number) => {
                const v = versions.find((t) => t.id === x.vid);
                return (
                  <tr key={i}>
                    <td>{v && ver(v)}</td>
                    <td>{v?.tags.find((t) => t.reasonCode === x.code)?.labelZh ?? r.initialLabels?.find((item:Row)=>item.vid===x.vid && item.code.startsWith(x.vid+'/'+x.code+'/'))?.label ?? '未指定标签'}</td>
                    <td>{x.machine}</td>
                    <td>{x.human}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <small>暂无排除记录</small>
        )}
      </section>
      {stats && <Downloads base={base} />}
    </>
  );
}
function Overview({
  projects,
  select,
  p,
  refresh,
}: {
  projects: Project[];
  select: (id: string) => void;
  p?: Project;
  refresh: () => void;
}) {
  const a = useAction(),
    [newName, setName] = useState(''),
    [name, rename] = useState(p?.name ?? ''),
    [topic, setTopic] = useState(p?.topic ?? '');
  const save = (archived: number) =>
    a.run(async () => {
      await api('/api/projects/' + p!.id + '/profile', { name, topic, archived, previous: p });
      refresh();
      return '项目已更新';
    });
  return (
    <>
      {p && (
        <section>
          <div className="spread">
            <h2>
              {p.name} {p.archived ? '· 已归档' : ''}
            </h2>
            <small>创建于 {date(p.createdAt)}</small>
          </div>
          <p>{p.topic || '尚未填写研究主题'}</p>
          <details>
            <summary>编辑项目及归档</summary>
            <div className="bar">
              <label>
                研究项目
                <input value={name} onChange={(e) => rename(e.target.value)} maxLength={160} />
              </label>
              <label>
                研究主题
                <input value={topic} maxLength={2000} onChange={(e) => setTopic(e.target.value)} />
              </label>
              <button onClick={() => save(p.archived)}>保存项目</button>
              <button onClick={() => save(1 - p.archived)}>{p.archived ? '取消归档' : '归档项目'}</button>
            </div>
          </details>
        </section>
      )}
      {a.notice}
      {p && <Dashboard base={'/api/projects/' + p.id} />}
      {!p && <section className="welcome">
        <div className="intro"><span>METASCREEN　/　文献初筛</span>
          <h2>从一个研究问题开始</h2>
          <p>为每个项目保存独立的文献库、筛选标准和复核记录。<br/>数据保存在本机，在线模型按需启用。</p>
        </div>
        <div className="steps">
          {([
            [NotebookTabs,'核对纳排标准','导入研究方案，确认规则和标签。'],
            [LibraryBig,'导入题录','读取 RIS 或连接 NoteExpress。'],
            [ScanLine,'运行初筛','按题名和摘要判断，查看排除原因。'],
            [BookOpenCheck,'复核与导出','检查未决题录，导出分组结果。']
          ] as const).map(([Icon,title,detail])=><div key={title}><Icon/><b>{title}</b><span>{detail}</span></div>)}
        </div>
      </section>}
      <section id="projects">
        <h2>{p ? '项目管理' : '创建第一个研究项目'}</h2>
        <form
          className="bar"
          onSubmit={(e) => {
            e.preventDefault();
            void a.run(async () => {
              const r = await api('/api/projects', { name: newName });
              setName('');
              select(r.id);
              refresh();
            });
          }}
        >
          <label>
            项目名称
            <input
              placeholder="例如：运动干预与睡眠质量"
              value={newName}
              onChange={(e) => setName(e.target.value)}
              maxLength={160}
            />
          </label>
          <button className="primary" disabled={!newName.trim() || a.busy}>
            <Plus />
            创建项目
          </button>
        </form>
        {projects.map((x) => (
          <div className="line spread" key={x.id}>
            <button
              className="link"
              onClick={() => {
                select(x.id);
                scrollTo(0, 0);
              }}
            >
              <FolderOpen />
              {x.name}
            </button>
            <small>
              {x.archived ? '已归档 · ' : ''}
              {date(x.createdAt)}
            </small>
          </div>
        ))}
        <Backups />
      </section>
    </>
  );
}
function App() {
  const [page, go] = useState<Page>(currentPage(location.hash)),
    [id, select] = useSaved('project', ''),
    projects = useData<Project[]>('/api/workspace'),
    health = useData('/api/health');
  useEffect(() => {
    function change() {
      go(currentPage(location.hash));
      scrollTo(0, 0);
    }
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  if (page === 'demo') return <Demo desktop />;
  const all = projects.data ?? [],
    p = all.find((x) => x.id === id) ?? all[0],
    base = p ? '/api/projects/' + p.id : '';
  return (
    <>
      <aside>
        <div className="brand">
          <Layers /> MetaScreen
        </div>
        <small>研究工作台</small>
        <nav>
          {(Object.keys(routes) as Page[]).map((k) => {
            const Icon = icons[k];
            return (
              <a key={k} aria-current={page === k ? 'page' : undefined} href={'#/' + k}>
                <Icon />
                {routes[k]}
              </a>
            );
          })}
        </nav>
        <div className="local">
          <Database />
          {health.data ? '本地 SQLite' : '服务未连接'}
        </div>
      </aside>
      <main>
        <header>
          <h1>{routes[page]}</h1>
          <div className="bar">
            {page === 'overview' && <a className="button" href="#/demo"><FlaskConical />体验离线筛选</a>}
            {p && page !== 'criteria' && (
              <select
                aria-label="当前项目"
                value={p.id}
                onChange={(e) => {
                  select(e.target.value);
                }}
              >
                {all.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.archived ? '已归档 · ' : ''}
                    {x.name}
                  </option>
                ))}
              </select>
            )}
            <a
              className="button"
              href="#/overview"
              onClick={() => setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 50)}
            >
              <Plus />
              新建项目
            </a>
          </div>
        </header>
        <ErrorBox error={projects.error || health.error} />
        {projects.data && (
          <div key={page === 'criteria' ? page : base + page}>
            {page === 'overview' ? (
              <Overview projects={all} p={p} select={select} refresh={projects.reload} />
            ) : page === 'criteria' ? (
              <CriteriaEditor
                projects={p ? [p, ...all.filter((x) => x !== p)] : []}
                onSaved={(x) => {
                  select(x.id);
                  projects.reload();
                }}
                onSelect={select}
              />
            ) : page === 'settings' || page === 'integrations' ? (
              <SettingsPage base={base} integrations={page === 'integrations'} />
            ) : !p ? (
              <section>
                请先在<a href="#/overview">项目概览</a>创建研究项目。
              </section>
            ) : page === 'library' ? (
              <Library base={base} />
            ) : page === 'screen' ? (
              <Screen base={base} reviewUrl={health.data?.reviewUrl} />
            ) : page === 'review' ? (
              <Review base={base} />
            ) : page === 'tags' ? (
              <TagsPage base={base} />
            ) : (
              <Dashboard base={base} stats />
            )}
          </div>
        )}
      </main>
    </>
  );
}
class WorkspaceBoundary extends Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){
    if(this.state.failed)return (
      <section role="alert">
        <h2>工作台暂时无法显示</h2>
        <p>请重新打开项目概览。尚未保存的编辑可能丢失。</p>
        <button className="primary" onClick={()=>location.replace('/?reload='+Date.now())}>重新打开项目概览</button>
      </section>
    );
    return <App />;
  }
}
createRoot(document.getElementById('root')!).render(<WorkspaceBoundary />);
