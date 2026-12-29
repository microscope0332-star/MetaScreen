export const routes = {
  overview: '项目概览',
  criteria: '纳排标准',
  library: '文献库',
  screen: '智能筛选',
  review: '人工复核',
  tags: '标签管理',
  statistics: '筛选统计',
  demo: '离线演示',
  integrations: '软件集成',
  settings: '系统设置',
} as const;
export type Page = keyof typeof routes;
export function currentPage(hash: string): Page {
  const key = hash.replace(/^#\/?/, '');
  return Object.hasOwn(routes, key) ? (key as Page) : 'overview';
}
