import { useState, useEffect, useRef } from 'react';
import { Cable, Download, FileDown, ListChecks } from 'lucide-react';
import { api, errors, useAction, useData, useSaved, type Row, type Props } from './ui';

const labels: Record<string, string> = {
  READY: '待确认',
  BLOCKED: '已阻止',
  VERIFIED: '回读通过',
  UNCHANGED: '无变化',
  CONFLICT: '冲突',
  FAILED: '失败',
  UNCERTAIN: '结果未知',
  RUNNING: '执行中',
};
function Exchange({ base }: Props) {
  return (
    <section>
      <h2>
        <FileDown size={17} /> RIS 与 CSV 文件交换
      </h2>
      <p>
        在 NoteExpress 导出 RIS，再到 <a href="#/library">文献库</a>{' '}
        导入，可补充摘要。文件来源不会自动绑定外部 UID。
      </p>
      <p>
        按当前项目去重后题录导出。直接模式的机器纳入、排除进入对应分集并标记 AUTO，人工决定优先。待全文和需重评项归待复核。4.4
        实测重导生成新记录，状态进入关键词和备注，不更新原记录标签。
      </p>
      {base && (
        <div className="bar">
          {Object.entries({
            exchange: '全部 RIS',
            keep: '保留 RIS',
            exclude: '排除 RIS',
            review: '待复核 RIS',
            mapping: 'ID 与理由 CSV',
            reasons: '筛选理由报告 CSV',
          }).map(([k, v]) => (
            <a download key={k} href={base + '/download/' + k}>
              {v}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
export function NoteExpress({ base, cfg }: Props & { cfg: Row }) {
  const a = useAction(),
    [port, setPort] = useState<number>(cfg.preferences.port || 49527),
    [server, setServer] = useState<Row>(),
    [key, pick] = useState('');
  const lib = server?.libraries.find((x: Row) => x.key === key);
  const custom = cfg.mcpFixed || !cfg.configurable;
  return (
    <>
      <section>
        <h2>
          <Cable size={18} /> NoteExpress · MCP
        </h2>
        <div className="bar">
          {custom ? (
            <strong>{cfg.mcpAddress}</strong>
          ) : (
            <label>
              服务端本机端口
              <input
                type="number"
                min={1}
                max={65535}
                value={port}
                onChange={(e) => {
                  setServer(undefined);
                  setPort(+e.target.value);
                }}
              />
            </label>
          )}
          <button
            className="primary"
            disabled={a.busy}
            onClick={() =>
              a.run(async () => {
                setServer(undefined);
                pick('');
                setServer(await api('/api/local/mcp', custom ? {} : { port, authorized: true }));
              })
            }
          >
            授权并检测连接
          </button>
          <small>
            {server
              ? '已连接 ' + server.app + ' · ' + server.version + ' · ' + server.count + ' 项工具'
              : a.busy
                ? '检测中…'
                : '尚未连接'}
          </small>
        </div>
        {a.notice}
        {server ? (
          <>
            <p>
              {server.address}　读取 {server.capabilities.read ? '可用' : '不可用'}　分组{' '}
              {server.capabilities.groups ? '可用' : '不可用'}　标签与撤销{' '}
              {server.capabilities.tags ? '需逐条预检' : '不可用'}　备注写入已禁用
            </p>
            <details>
              <summary>查看本次发现的工具</summary>
              <pre>{server.tools.join('\n')}</pre>
            </details>
            {base &&
              server.capabilities.read &&
              (server.libraries.length ? (
                <label>
                  已打开的文献库
                  <select value={key} onChange={(e) => pick(e.target.value)}>
                    <option value="">请选择目标库</option>
                    {server.libraries.map((x: Row) => (
                      <option key={x.key} value={x.key}>
                        {x.path} · {x.id}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <p>请先在 NoteExpress 打开目标库，再检测连接。</p>
              ))}
          </>
        ) : (
          <p>
            127.0.0.1 指运行 MetaScreen 后端的电脑。跨环境请在服务端设置已授权的 HTTPS 地址
            METASCREEN_NOTEEXPRESS_URL 并重启。
          </p>
        )}
        {!base && <p>请先选择项目。</p>}
      </section>
      {base && lib && <Library key={base + key} base={base} lib={lib} capabilities={server!.capabilities} />}
      <Exchange base={base} />
    </>
  );
}
function Library({ base, lib, capabilities }: Props & { lib: Row; capabilities: Row }) {
  const root = base + '/noteexpress',
    key = lib.key,
    a = useAction(),
    [groups, setGroups] = useState<Row[]>([]),
    [category, choose] = useState(0),
    [page, setPage] = useState(1),
    [list, setList] = useState<Row>(),
    [ids, select] = useState<string[]>([]),
    [result, setResult] = useState<Row>();
  const [all, selectAll] = useState(false), [progress, report] = useState(''),
    stopped = useRef(false);
  useEffect(() => () => { stopped.current = true; }, []);
  async function importAll() {
    if (!list || !all || !list.total) return;
    const total = list.total;
    const scope = category ? groups.find(g=>g.id===category)?.title : '全库（含子组）';
    if (!window.confirm('将从 ' + lib.path + ' 的「' + scope + '」导入全部 ' + total +
      ' 条到当前项目。分批保存，重复题录按来源 UID 核对。请保持本页和 NoteExpress 打开。')) return;
    stopped.current = false;
    let done = 0;
    const sum: Row = {requested: total, read: 0, imported: 0, unchanged: 0, updated: 0, conflicts: [], warnings: []};
    setResult(undefined);
    report('正在核对全部 ' + total + ' 条题录的来源及范围…');
    try {
      const {pages} = await api(root + '/plan', {key, category, total});
      for (const pageDigest of pages) {
        if (stopped.current) return '已停止，已保存的批次会保留。重新全选导入可跳过重复题录。';
        report('正在导入第 ' + (done + 1) + ' / ' + pages.length + ' 批，已读取 ' + sum.read + ' / ' + total + ' 条');
        const batch = await api(root + '/import', { key, category, page: done + 1, pageDigest });
        for (const k of ['read','imported','unchanged','updated']) sum[k] += batch[k];
        sum.conflicts.push(...batch.conflicts);
        sum.warnings.push(...batch.warnings);
        done++;
        setResult({...sum});
      }
      selectAll(false);
      return '已处理全部 ' + total + ' 条，请核对下方统计。';
    } catch (e) {
      throw Error((e as Error).message + '。已完成 ' + done + ' 批。请重新读取并全选，已保存的记录不会重复添加。');
    } finally { report(''); }
  }
  function read(n: number, reset = false) {
    a.run(async () => {
      setList(undefined);
      if (reset) selectAll(false);
      select([]);
      setResult(undefined);
      const data = await api(root + '/page', { key, category, page: n });
      if (data.total !== list?.total) selectAll(false);
      setList(data);
      setPage(n);
    });
  }
  return (
    <>
      <section>
        <h2>
          <Download size={17} /> 从 NoteExpress 导入
        </h2>
        <div className="bar">
          <button
            disabled={a.busy || !capabilities.groups}
            onClick={() =>
              a.run(async () => {
                setGroups((await api(root + '/groups', { key })).items);
              })
            }
          >
            读取分组
          </button>
          <label>
            目标文献集
            <select
              disabled={a.busy}
              value={category}
              onChange={(e) => {
                selectAll(false);
                choose(+e.target.value);
                select([]);
                setList(undefined);
                setResult(undefined);
              }}
            >
              <option value={0}>全库（含子组）</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title} · {g.id}
                </option>
              ))}
            </select>
          </label>
          <button disabled={a.busy} onClick={() => read(1, true)}>
            读取题录
          </button>
        </div>
        {list && (
          <>
            <div className="bar">
              <button disabled={a.busy || page === 1} onClick={() => read(page - 1)}>
                上一页
              </button>
              <small>
                第 {page} 页 · 共 {list.total} 条
              </small>
              <button disabled={a.busy || page * 50 >= list.total} onClick={() => read(page + 1)}>
                下一页
              </button>
              <button disabled={!list.total || a.busy} aria-pressed={all}
                onClick={()=>{selectAll(!all); select([]); setResult(undefined);}}>
                {all ? '取消全部选择' : (category ? '全选此文献集' : '全选数据库') + '（跨页共 ' + list.total + ' 条）'}
              </button>
              <button
                className="primary push"
                disabled={(!all && !ids.length) || a.busy}
                onClick={() =>
                  all ? a.run(importAll) : a.run(async () => {
                    setResult(undefined);
                    setResult(await api(root + '/import', { key, category, page, selected: ids }));
                  })
                }
              >
                {all ? '导入全部' : '导入所选'} ({all ? list.total : ids.length})
              </button>
            </div>
            {all && <p role="status">已跨页选择全部 {list.total} 条。{progress}</p>}
            {progress && <button onClick={()=>{stopped.current=true;report('正在停止，已提交的批次会保留…')}}>本批后停止</button>}
            <div className="ne-list">
              <table>
                <thead>
                  <tr>
                    <th>
                      <input
                        aria-label="本页全选"
                        type="checkbox"
                        disabled={a.busy || all}
                        checked={all || (!!ids.length && ids.length === list.items.length)}
                        onChange={(e) => select(e.target.checked ? list.items.map((i: Row) => i.uid) : [])}
                      />
                    </th>
                    <th>题名</th>
                    <th>NoteExpress UID</th>
                  </tr>
                </thead>
                <tbody>
                  {list.items.map((r: Row) => (
                    <tr key={r.uid}>
                      <td>
                        <input
                          type="checkbox"
                          disabled={a.busy || all}
                          aria-label={r.title}
                          checked={all || ids.includes(r.uid)}
                          onChange={(e) =>
                            select(e.target.checked ? [...ids, r.uid] : ids.filter((id) => id !== r.uid))
                          }
                        />
                      </td>
                      <td>{r.title}</td>
                      <td>{r.uid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <small>表头仅选本页 50 条，翻页清空单页勾选。跨页全选保留选择，每批最多保存 50 条。导入时逐篇读取详情。疑似截断的摘要按缺失处理。</small>
          </>
        )}
        {a.notice}
        {result && (
          <>
            <p role="status">
              已读取 {result.read} / {result.requested} · 新增 {result.imported} · 重复 {result.unchanged} ·
              更新来源快照 {result.updated} · 冲突 {result.conflicts.length}
            </p>
            {result.conflicts.map((r: Row) => (
              <p key={r.uid}>
                {r.uid} · {errors[r.reason]}，已保留原文献。
              </p>
            ))}
            {!!result.warnings.length && <details><summary>摘要提示（{result.warnings.length}）</summary>{result.warnings.map((r: Row) => (
              <p key={r.uid}>
                {r.uid} · {r.tags.includes('ABSTRACT_TRUNCATED') ? '摘要疑似截断' : '无摘要'}
                ，请补充完整原文。
              </p>
            ))}</details>}
            <a href="#/library">前往文献库核对重复记录</a>　<a href="#/screen">智能筛选</a>
          </>
        )}
      </section>
      <Sync base={base} lib={lib} enabled={capabilities.tags} />
    </>
  );
}
function Sync({ base, lib, enabled }: Props & { lib: Row; enabled: boolean }) {
  const root = base + '/noteexpress',
    key = lib.key,
    a = useAction(),
    [selected] = useSaved<string[]>(base + 'selected', []),
    [job, show] = useState<Row>(),
    history = useData<Row[]>(root + '/jobs'),
    [progress, setProgress] = useState('');
  const rows: Row[] = job?.items ?? [],
    ready = rows.filter((i) => i.status === 'READY'),
    done = rows.filter((i) => i.status === 'VERIFIED');
  function plan(ids: string[], source?: string) {
    a.run(async () => {
      show(undefined);
      setProgress('');
      show(await api(root + '/preview', { key, ids, source }));
      history.reload();
    });
  }
  function submit(items: Row[], retry = false, reconcile = false) {
    const action = reconcile ? '只读核对' : job?.operation === 'undo' ? '撤销已列出的改动' : '写入以上标签';
    if (
      !confirm(
        action +
          '？\n' +
          lib.path +
          '\n' +
          lib.id +
          '\n共 ' +
          items.length +
          ' 条。请暂停其他标签编辑，批次可能部分完成。',
      )
    )
      return;
    a.run(async () => {
      const jobId = job!.sync_job_id;
      try {
        for (const [i, r] of items.entries()) {
          setProgress(i + 1 + ' / ' + items.length);
          const item = await api(root + '/execute', {
            jobId,
            key,
            id: r.id,
            confirmed: true,
            retry,
            reconcile,
          });
          show((prev) => ({ ...prev, items: prev!.items.map((x: Row) => (x.id === r.id ? item : x)) }));
        }
      } finally {
        setProgress('');
        show(await api(root + '/jobs/' + jobId));
      }
    });
  }
  return (
    <section>
      <h2>
        <ListChecks size={18} /> 人工结果回写
      </h2>
      <p>
        在<a href="#/library">文献库</a>勾选最多 200
        条，只同步当前项目已确认的决定。合并来源不随主记录写入。备注不变。
      </p>
      <div className="bar">
        <button
          disabled={a.busy || !enabled || !selected.length || selected.length > 200}
          onClick={() => plan(selected)}
        >
          预览同步 ({selected.length})
        </button>
        <label>
          当前库任务
          <select
            disabled={a.busy}
            value={job?.sync_job_id || ''}
            onChange={(e) => {
              const id = e.target.value;
              show(undefined);
              if (id)
                a.run(async () => {
                  show(await api(root + '/jobs/' + id));
                });
            }}
          >
            <option value="">选择历史任务</option>
            {history.data
              ?.filter((x) => x.library_key === key)
              .map((x) => (
                <option key={x.sync_job_id} value={x.sync_job_id}>
                  {new Date(x.created_at).toLocaleString()} · {x.operation === 'undo' ? '撤销' : '同步'} ·{' '}
                  {x.sync_job_id.slice(0, 8)}
                </option>
              ))}
          </select>
        </label>
      </div>
      {history.error && <p role="alert">{history.error}</p>}
      {!enabled && <p>当前接口无法验证标签改动，写入与撤销不可用。</p>}
      {job && (
        <>
          <strong>
            {job.operation === 'undo' ? '撤销' : '同步'} · {lib.path} · {lib.id}
          </strong>
          <div className="metrics">
            {[
              ['目标', rows.length],
              ['待确认', ready.length],
              ['已验证', done.length],
              ['无需变更', rows.filter((i) => i.status === 'UNCHANGED').length],
              ['需处理', rows.filter((i) => !['READY', 'VERIFIED', 'UNCHANGED'].includes(i.status)).length],
            ].map(([k, v]) => (
              <div key={k}>
                {k}
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <div className="ne-list">
            <table>
              <thead>
                <tr>
                  <th>文献与 ID</th>
                  <th>标签变更</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {r.title}
                      <br />
                      <small>
                        本地 {r.id}
                        <br />
                        外部 {r.uid || '未匹配'}
                      </small>
                    </td>
                    <td>
                      {r.reason && <strong>{r.reason}</strong>}
                      {r.changes?.add.map((v: string) => (
                        <div key={v}>＋ {v}</div>
                      ))}
                      {r.changes?.remove.map((v: string) => (
                        <div key={v}>− {v}</div>
                      ))}
                      {r.before && (
                        <details>
                          <summary>原标签与规则</summary>
                          {r.before.tags.join(' · ') || '无标签'}
                          <br />
                          {r.version}
                        </details>
                      )}
                    </td>
                    <td>
                      {labels[r.status]} {errors[r.error] || r.error}
                      {r.status === 'FAILED' && (
                        <button disabled={a.busy || !enabled} onClick={() => submit([r], true)}>
                          重试此条
                        </button>
                      )}
                      {['UNCERTAIN', 'RUNNING'].includes(r.status) && (
                        <button disabled={a.busy || !enabled} onClick={() => submit([r], false, true)}>
                          只读核对
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            接口无事务或条件写入，批次可能部分完成。写入前会复查，期间请勿在其他窗口编辑。仅可撤销仍与写后状态一致的已验证改动。
          </p>
          <div className="bar">
            <button
              className="primary"
              disabled={a.busy || !enabled || !ready.length}
              onClick={() => submit(ready)}
            >
              确认{job.operation === 'undo' ? '撤销' : '写入'} ({ready.length})
            </button>
            <button
              disabled={a.busy || !enabled || !done.length || job.operation === 'undo'}
              onClick={() =>
                plan(
                  done.map((r) => r.id),
                  job.sync_job_id,
                )
              }
            >
              预览撤销
            </button>
            <a download="sync-log.json" href={root + '/jobs/' + job.sync_job_id + '/log'}>
              下载操作日志
            </a>
            {progress && <strong role="status">{progress}</strong>}
          </div>
        </>
      )}
      {a.notice}
    </section>
  );
}
