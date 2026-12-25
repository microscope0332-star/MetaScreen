import { InitialLabels } from './InitialLabels';
import { NoteExpress } from './NoteExpress';
import { useState } from 'react';
import {
  api,
  useAction,
  useData,
  useSaved,
  ErrorBox,
  ver,
  type Props,
  type Row,
  type Version,
  type Tag,
} from './ui';
function TagList({
  base,
  v,
  latest,
  on,
}: {
  base: string;
  v: Version;
  latest: boolean;
  on: (id: string) => void;
}) {
  const root = base + '/documents/' + v.documentId,
    version = useData(root + '/versions/' + v.version),
    report = useData(base + '/report'),
    a = useAction();
  const [tags, change] = useState(v.tags);
  const readonly = !latest || v.status === 'locked';
  function edit(tag: Tag, part: Partial<Tag>) {
    change(tags.map((t) => (t === tag ? { ...t, ...part } : t)));
  }
  function save() {
    void a.run(async () => {
      const x = await api(root + '/versions', {
        baseVersion: v.version,
        action: readonly ? 'fork' : 'save',
        ir: { ...version.data?.ir, tags },
      });
      on(x.id);
    });
  }
  return (
    <>
      <ErrorBox error={version.error || report.error} />
      <p>
        仅启用的标签用于筛选。优先级数字越小越优先，主要和次要原因可在人工复核时单独调整。历史名称保留在对应版本。
      </p>
      {tags.map((t) => {
        const u = report.data?.reasons.find((r: Row) => r.vid === v.id && r.code === t.reasonCode);
        return (
          <fieldset key={t.reasonCode} className="line" disabled={readonly}>
            <div className="spread">
              <b>
                {t.origin === 'explicit' ? '原文排除' : '反向推导'} · {t.relatedCriterionIds.join(' / ')}
              </b>
              <small>
                机器主 / 次 {u?.machine || 0} / {u?.secondary || 0}　人工主 / 次 {u?.human || 0} /{' '}
                {u?.additional || 0}
              </small>
            </div>
            <p>
              {version.data?.ir.rules
                .filter((r: Row) => t.relatedCriterionIds.includes(r.id))
                .map((r: Row) => r.description)
                .join(' · ')}
            </p>
            <InitialLabels items={t.initialLabels} update={initialLabels=>edit(t,{initialLabels})}/>
            <div className="bar">
              <label>
                中文名称
                <input value={t.labelZh} onChange={(e) => edit(t, { labelZh: e.target.value })} />
              </label>
              <label>
                英文名称
                <input value={t.labelEn} onChange={(e) => edit(t, { labelEn: e.target.value })} />
              </label>
              <label>
                优先级
                <input
                  type="number"
                  min={1}
                  max={9999}
                  value={t.priority}
                  onChange={(e) => edit(t, { priority: +e.target.value })}
                />
              </label>
              <label>
                状态
                <select value={t.status} onChange={(e) => edit(t, { status: e.target.value })}>
                  <option value="suggested">待确认</option>
                  <option value="enabled">启用</option>
                  <option value="disabled">停用</option>
                </select>
              </label>
            </div>
          </fieldset>
        );
      })}
      {!tags.length && <p>暂无标签。请先在纳排标准中设置必需条件或排除条件并保存草稿。</p>}
      {latest && (
        <button className="primary" disabled={!version.data || a.busy} onClick={save}>
          {readonly ? '从锁定版创建草稿' : '保存标签为新草稿'}
        </button>
      )}{' '}
      <a href="#/criteria" onClick={() => localStorage.setItem(base + '/documents', v.documentId)}>
        核对并锁定规则 →
      </a>
      {a.notice}
    </>
  );
}
export function TagsPage({ base }: Props) {
  const c = useData<Version[]>(base + '/catalog'),
    [id, pick] = useState(''),
    v = c.data?.find((t) => t.id === id) ?? c.data?.[0];
  return (
    <section>
      <h2>版本与排除标签</h2>
      <ErrorBox error={c.error} />
      {v ? (
        <>
          <select aria-label="标签版本" value={v.id} onChange={(e) => pick(e.target.value)}>
            {c.data?.map((x) => (
              <option key={x.id} value={x.id}>
                {ver(x)}
              </option>
            ))}
          </select>
          <TagList
            key={v.id}
            base={base}
            v={v}
            latest={c.data?.find((t) => t.documentId === v.documentId) === v}
            on={(id) => {
              pick(id);
              c.reload();
            }}
          />
        </>
      ) : (
        <p>请先导入纳排标准。</p>
      )}
    </section>
  );
}
function Config({ cfg }: { cfg: Row }) {
  const a = useAction(),
    [port] = useState(cfg.preferences.port || 49527),
    [model, setModel] = useState(cfg.preferences.model || ''),
    [endpoint, setUrl] = useState(cfg.preferences.endpoint || ''),
    [n, set] = useSaved('concurrency', 2);
  const save = async () => {
    await api('/api/local/config', { port, model, endpoint });
    return '设置已保存，筛选模型配置将在服务重启后生效';
  };
  return (
    <section>
      <h2>LLM 与任务配置</h2>
      <p>
        当前筛选模型 · {cfg.provider} / {cfg.model} · {cfg.ready ? '已配置，未验证连通性' : '离线'}
        　运行目录累计上限 {cfg.limit.toLocaleString('en-US')} tokens
      </p>
      <p>
        {cfg.usage ? '已计入（含预留） '+cfg.usage.charged.toLocaleString('en-US')+
          ' · 剩余 '+cfg.usage.remaining.toLocaleString('en-US')+' tokens。' : '暂无累计用量信息。'}
        所有项目共用本机额度，单次任务另设预算。重新进入本页可更新用量。
      </p>
      <p>
        {cfg.desktop ? '在窗口顶部的「模型密钥」中配置 DeepSeek，保存后重启应用。' : '双击项目目录下的“配置模型密钥.cmd”，随后用“启用模型.cmd”启动。'}标准解析仅使用 DeepSeek。
      </p>
      <div className="bar">
        <label>
          筛选 API 地址
          <input placeholder="默认使用启动配置" value={endpoint} onChange={(e) => setUrl(e.target.value)} />
        </label>
        <label>
          筛选模型名称
          <input placeholder={cfg.model} value={model} onChange={(e) => setModel(e.target.value)} />
        </label>
        <button disabled={!cfg.configurable || a.busy} onClick={() => a.run(save)}>
          保存模型配置
        </button>
      </div>
      <p>
        可填 https://api.deepseek.com 或
        http://127.0.0.1:端口/v1。留空沿用服务端配置。本地地址不发送云端密钥。
      </p>
      <label>
        默认并发数（本机浏览器）
        <input
          type="number"
          min={1}
          max={32}
          value={n}
          onChange={(e) => set(Math.max(1, Math.min(32, Math.floor(+e.target.value))))}
        />
      </label>
      {a.notice}
    </section>
  );
}
export function SettingsPage({ base, integrations }: Props & { integrations: boolean }) {
  const local = useData('/api/local'),
    cache = useData(base ? base + '/cache' : ''),
    a = useAction();
  return (
    <>
      <ErrorBox error={local.error || cache.error} />
      {local.data &&
        (integrations ? <NoteExpress base={base} cfg={local.data} /> : <Config cfg={local.data} />)}
      {!integrations && (
        <section>
          <h2>本地数据与隐私</h2>
          <p>{local.data?.file}</p>
          <p>
            数据库与备份包含原件、文献、模型结果和人工记录，请限制目录访问。浏览器保存项目选择、题录
            ID、复核人和偏好。仅在授权模型调用后发送相关原文。诊断文件不包含密钥或文献正文。
          </p>
          {base && (
            <div className="bar">
              <button
                disabled={a.busy}
                onClick={() =>
                  confirm('清除此项目的可复用筛选缓存？保留历史决定与证据。') &&
                  a.run(async () => {
                    await api(base + '/cache', { confirmed: true });
                    cache.reload();
                    return '已清除缓存';
                  })
                }
              >
                清除缓存 ({cache.data?.n ?? 0})
              </button>
              <a download href={base + '/download/audit'}>
                导出审计日志
              </a>
              <a download href={base + '/download/diagnostics'}>
                导出诊断报告
              </a>
            </div>
          )}
          {a.notice}
        </section>
      )}
    </>
  );
}
