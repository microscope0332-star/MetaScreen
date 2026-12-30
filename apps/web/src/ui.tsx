import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
export type Row = Record<string, any>;
export type Project = { id: string; name: string; topic: string; archived: number; createdAt: string };
export type Tag = {
  initialLabels?: import('./InitialLabels').InitialLabel[];
  reasonCode: string;
  labelZh: string;
  labelEn: string;
  priority: number;
  relatedCriterionIds: string[];
  status: string;
  origin: string;
};
export type Version = {
  id: string;
  version: number;
  documentId: string;
  filename: string;
  tags: Tag[];
  status: string;
};
export type Entry = {
  id: string;
  title: string;
  year: number;
  doi: string;
  pmid: string;
  missing: number;
  types: string;
  machine: string;
  machineReason?: string | null;
  task: string;
  human: string;
  revision: string;
  run: string;
  vid: string;
  main: string;
  extra: string;
  primary_code: string;
  secondary: string;
};
export type Props = { base: string };
export const errors: Record<string, string> = {
  backup_unavailable: '请先暂停批量任务并等待在途调用完成，再创建备份',
  invalid_request: '输入无效，请检查必填项及数值范围',
  not_found: '记录不存在，请刷新页面',
  project_changed: '项目已在其他窗口更新，请刷新',
  invalid_header: '无法识别表头，请核对题名列',
  empty_file: '没有可读取的题录',
  unsupported_format: '文件格式不受支持',
  invalid_body: '文件过大或请求格式有误',
  review_changed: '记录已更新，请刷新并重新核对',
  selection_invalid: '没有可筛选的文献，或选择已因去重失效',
  unsupported_priority_protocol: '当前标准不符合移植研究统一人数下限模式。请核对年龄、设计、人数及已启用标签，或取消勾选。',
  local_label: '本地命中初筛排除标签',
  all_study_minimum_unverified: '研究总人数尚未核实',
  invalid_screening_input: '规则编译失败，请核对逻辑和条件范围',
  model_unavailable: '服务未配置模型',
  invalid_tags: '请选用对应版本已启用的排除标签',
  mcp_network: '无法连接 NoteExpress，请核对服务所在环境及地址',
  mcp_timeout: 'MCP 响应超时，请先核对实际状态',
  mcp_schema: '工具缺失或版本、参数结构变化，操作已停用',
  mcp_denied: '服务拒绝访问，请核对授权',
  mcp_changed: '题录、标签或人工决定已修改，请重新核对',
  mcp_identity: '题录 ID 或题名不一致',
  mcp_review: '缺少有效人工决定或规则已更新',
  mcp_confirmation: '需要确认预览中的目标库和记录',
  mcp_unmatched: '没有该库的可靠 ID 映射',
  mcp_library: '文献库已关闭、路径变化或 ID 冲突',
  mcp_group: '分组已变化，请重新选择',
  mcp_rpc: 'MCP 调用失败，请检查记录是否存在或可读',
  mcp_business: '工具返回业务错误',
  mcp_tags: '无法安全保留标签，已阻止写入',
  mcp_tag_format: '排除代码超出已支持字符或长度',
  mcp_ownership: '无法确认标签归属或原标签已变更',
  mcp_dry_run: '标签预校验未通过',
  mcp_readback: '回读与预期不符',
  mcp_selection: '所选题录或任务状态已变化，请刷新',
  mcp_count: '分页数量变化，请重新读取',
  mcp_address: '地址无效或未经授权',
  mcp_uncertain: '写入归属不确定，请在 NoteExpress 中人工核对',
  mcp_busy: '服务繁忙或该记录有未完成操作',
  mcp_unavailable: '无法连接 NoteExpress 4.4，请检查 MCP 服务和端口',
  budget_too_low: '预算不能低于已消耗的额度',
  invalid_transition: '任务状态已变化，请刷新',
  internal_error: '服务处理失败，请检查本地服务及日志',
};
export async function api<T = Row>(url: string, body?: unknown): Promise<T> {
  const res = await fetch(
    url,
    body === undefined
      ? { cache: 'no-store' }
      : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  ).catch(() => {
    throw Error('无法连接本地服务，请检查工作台是否已启动');
  });
  const d = await res.json();
  if (!res.ok) {
    const e = d.error ?? {};
    throw Error((errors[e.code] ?? e.code ?? res.status) + (e.requestId ? ' · ' + e.requestId : ''));
  }
  return d;
}
export function useData<T = Row>(url: string, interval = 0) {
  const [data, set] = useState<{ url: string; value: T }>(),
    [error, fail] = useState(''),
    [rev, bump] = useState(0);
  useEffect(() => {
    let active = true,
      timer: number;
    fail('');
    async function read() {
      if (!url) return;
      try {
        const value = await api<T>(url);
        if (active) {
          set({ url, value });
          fail('');
        }
      } catch (e) {
        if (active) fail((e as Error).message);
      }
      if (active && interval) timer = window.setTimeout(read, interval);
    }
    void read();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [url, rev, interval]);
  return { data: data?.url === url ? data.value : undefined, error, reload: () => bump((x) => x + 1) };
}
export function useAction() {
  const [busy, set] = useState(false),
    [error, fail] = useState(''),
    [msg, say] = useState('');
  async function run(work: () => Promise<string | void>) {
    if (busy) return;
    set(true);
    fail('');
    say('');
    try {
      say((await work()) || '');
    } catch (e) {
      fail((e as Error).message);
    } finally {
      set(false);
    }
  }
  return {
    busy,
    run,
    notice: (
      <>
        <ErrorBox error={error} />
        {(msg || busy) && <p role="status">{busy ? '正在提交…' : msg}</p>}
      </>
    ),
  };
}
export function ErrorBox({ error }: { error?: string }) {
  return error ? (
    <p role="alert">
      <AlertCircle size={16} /> {error}
    </p>
  ) : null;
}
export function useSaved<T>(key: string, initial: T) {
  const [v, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem('ms:' + key) ?? 'null') ?? initial;
    } catch {
      return initial;
    }
  });
  return [
    v,
    (next: T) => {
      localStorage.setItem('ms:' + key, JSON.stringify(next));
      set(next);
    },
  ] as const;
}
export const names: Record<string, string> = {
  KEEP: '纳入',
  EXCLUDE_SUGGESTED: '排除',
  REVIEW_REQUIRED: '人工复核',
  keep: '人工已确认 · 保留',
  exclude: '人工已确认 · 排除',
  check: '需进一步检查',
  fulltext: '待全文复筛',
  undo: '已取消人工决定',
  FAILED: '筛选失败',
  QUEUED: '已排队',
  PAUSED: '已暂停',
  CANCELLING: '取消中',
  CANCELLED: '已取消',
  RUNNING: '筛选中',
  COMPLETED: '已完成',
  COMPLETED_WITH_ERRORS: '完成 · 部分失败',
  TRUE: 'TRUE',
  FALSE: 'FALSE',
  UNKNOWN: 'UNKNOWN',
  pending: '待人工审核',
  initial_review: '初筛优先复核',
  await_fulltext: '初筛未决 · 待全文核查',
  title_citation: '排除抽查 · 有摘要但仅引用题名',
  confirmed: '人工已确认',
  unscreened: '未筛选',
  failed: '筛选失败',
};
export function Badge({ value }: { value?: string }) {
  return <span className={'badge ' + value}>{names[value || 'unscreened'] ?? value}</span>;
}
export function Pager({
  page,
  total,
  on,
  size = 25,
}: {
  page: number;
  total: number;
  on: (n: number) => void;
  size?: number;
}) {
  return (
    <div className="bar pager">
      <small>共 {total.toLocaleString()} 条</small>
      <button aria-label="上一页" disabled={page <= 1} onClick={() => on(page - 1)}>
        <ChevronLeft />
      </button>
      {page} / {Math.max(1, Math.ceil(total / size))}
      <button aria-label="下一页" disabled={page * size >= total} onClick={() => on(page + 1)}>
        <ChevronRight />
      </button>
    </div>
  );
}
export function Metrics({ items }: { items: Record<string, string | number> }) {
  return (
    <div className="metrics">
      {Object.entries(items).map(([k, v]) => (
        <div key={k}>
          <small>{k}</small>
          <strong>{v?.toLocaleString()}</strong>
        </div>
      ))}
    </div>
  );
}
export const date = (s: string) => new Date(s).toLocaleString('zh-CN', { hour12: false });
export const ver = (v: Version) =>
  v.filename +
  ' · v' +
  v.version +
  (v.status === 'locked' ? ' · 已锁定' : ' · 草稿') +
  ' · ' +
  v.documentId.slice(0, 5);
export function Downloads({ base }: Props) {
  return (
    <section>
      <h2>结果导出</h2>
      <p>
        CSV 使用 UTF-8 BOM。结果与 RIS 取去重后各文献最近一次成功筛选，明细和审核记录包含所有版本。RIS
        标签待实际软件导入验证。
      </p>
      <div className="bar">
        {Object.entries({
          results: '筛选结果 CSV',
          archive: '完整筛选历史 JSON',
          records: '文献 RIS',
          criteria: '逐条规则 CSV',
          reviews: '人工审核 CSV',
          reasons: '排除原因 CSV',
          versions: '规则版本 JSON',
          report: '统计报告 JSON',
          flow: '可编辑流程图 JSON',
        }).map(([key, title]) => (
          <a className="button" download href={base + '/download/' + key} key={key}>
            {title}
          </a>
        ))}
      </div>
    </section>
  );
}
