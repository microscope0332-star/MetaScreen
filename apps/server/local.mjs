import { mkdirSync, existsSync, writeFileSync, readFileSync, readdirSync, renameSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { backup } from '../../packages/database/maintenance.mjs';
import { connect, endpoint, check } from '@metascreen/noteexpress-adapter';
import { importSelected, planImport } from './ne-import.mjs';
import { execute, preview, loadJob } from './ne-sync.mjs';

const snapshot = /^backup-\d+-[a-f0-9-]{36}\.sqlite$/;
function preferences(dir) {
  const file = path.join(dir, 'desktop.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}
function save(dir, changes) {
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'desktop.json');
  writeFileSync(file + '.tmp', JSON.stringify({ ...preferences(dir), ...changes }), { mode: 0o600 });
  renameSync(file + '.tmp', file);
}
// The desktop session may opt in to a higher shared cap. Never override a deployment policy.
export function desktopQuota(dir, initial) {
  const saved = preferences(dir).confirmedTokenLimit;
  let current = Number.isSafeInteger(saved) && saved > initial ? saved : initial;
  return {
    read: () => current,
    raise(previous, next) {
      if (previous !== current || !Number.isSafeInteger(next) || next <= current ||
          next - current > 1_000_000_000_000) throw Error('invalid_request');
      save(dir, { confirmedTokenLimit: next });
      current = next;
    },
  };
}
export function desktop(config) {
  const options = preferences(config.runDir),
    defaultFile = config.file;
  const file = options.restore ? path.join(config.runDir, 'backups', options.restore) : defaultFile;
  if (options.restore && (!/^restore-[a-f0-9-]{36}\.sqlite$/.test(options.restore) || !existsSync(file)))
    throw Error('missing_restore');
  return { ...config, defaultFile, file, model: options.model, endpoint: options.endpoint };
}
export async function localAdapter(config, budget, screeningModel) {
  const env = { ...process.env };
  if (config.model) env.METASCREEN_LLM_MODEL = config.model;
  if (config.endpoint) {
    env.METASCREEN_LLM_BASE_URL = config.endpoint;
    // Never forward a configured custom provider credential to a different local server.
    delete env.METASCREEN_LLM_API_KEY;
  }
  return screeningModel({ env, budget });
}
export function localRoutes(app, { db, runtime, adapter, limit, usage }) {
  const dir = runtime?.runDir,
    folder = dir && path.join(dir, 'backups');
  // Only the service operator can authorize a non-loopback origin. No URL from an MCP response or project file.
  const fixed = runtime?.noteexpress || process.env.METASCREEN_NOTEEXPRESS_URL;
  const address = () => endpoint(fixed || (dir && preferences(dir).port) || 49527);
  app.get('/api/local', () => ({
    desktop:!!runtime?.desktopSession,
    mcpFixed: !!fixed,
    mcpAddress: (() => {
      try {
        return address();
      } catch {
        return '配置无效';
      }
    })(),
    file: runtime?.file ?? db.location() ?? '内存数据库',
    defaultFile: runtime?.defaultFile,
    provider: adapter?.provider,
    model: adapter?.model,
    ready: !!adapter?.ready,
    limit: runtime?.quota?.read() ?? limit,
    canRaiseLimit: !!runtime?.desktopSession && !!runtime.quota,
    usage: (()=>{try{return usage?.() ?? null;}catch{return null;}})(),
    configurable: !!dir,
    preferences: dir ? preferences(dir) : {},
    backups:
      folder && existsSync(folder)
        ? readdirSync(folder)
            .filter((n) => snapshot.test(n))
            .sort()
            .reverse()
        : [],
  }));
  app.post('/api/local/token-limit', (req) => {
    const { confirmed, previous, next, needed } = req.body ?? {};
    if (!runtime?.desktopSession || !runtime.quota || confirmed !== true ||
        !Number.isSafeInteger(needed) || needed <= 0 || needed > 1_000_000_000_000 ||
        next !== usage?.()?.charged + needed) throw Error('invalid_request');
    runtime.quota.raise(previous, next);
    return { limit: runtime.quota.read() };
  });
  app.post('/api/local/config', (req) => {
    const { model, endpoint, port } = req.body ?? {};
    if (
      !dir ||
      typeof model !== 'string' ||
      (model && !/^[a-z0-9_.:/-]{1,150}$/i.test(model)) ||
      typeof endpoint !== 'string' ||
      (endpoint &&
        !/^https:\/\/api\.deepseek\.com$|^http:\/\/127\.0\.0\.1:\d{1,5}(?:\/v1)?$/.test(endpoint)) ||
      !Number.isInteger(port) ||
      port < 1 ||
      port > 65535
    )
      throw Error('invalid_request');
    try {
      if (endpoint) new URL(endpoint);
    } catch {
      throw Error('invalid_request');
    }
    save(dir, { model, endpoint, port });
    return { saved: true };
  });
  const client = (req) =>
    connect(address(), {
      log: (operation, result) => req.log.info({ operation, result }, 'NoteExpress MCP'),
    });
  app.post('/api/local/mcp', async (req) => {
    if (req.body?.port !== undefined) {
      check(!fixed && dir && req.body.authorized === true && Number.isInteger(req.body.port), 'mcp_address');
      endpoint(req.body.port);
      save(dir, { port: req.body.port });
    }
    const m = await client(req);
    return {
      app: m.app,
      version: m.version,
      count: m.tools.length,
      tools: m.tools.map((t) => t.name),
      capabilities: m.capabilities,
      address: m.url,
      libraries: m.capabilities.read ? await m.libraries() : [],
    };
  });
  const ne = '/api/projects/:project/noteexpress';
  app.post(ne + '/plan', async (req) => planImport(await client(req), req.body ?? {}));
  app.post(ne + '/groups', async (req) => ({ items: await (await client(req)).groups(req.body?.key) }));
  app.post(ne + '/page', async (req) => {
    const { key, category, page } = req.body ?? {};
    return (await client(req)).page(key, category, page);
  });
  for (const [route, work] of Object.entries({ import: importSelected, preview, execute })) {
    app.post(ne + '/' + route, async (req) =>
      work(db, req.params.project, await client(req), req.body ?? {}),
    );
  }
  app.get(ne + '/jobs', (req) =>
    db.prepare('SELECT * FROM ne_jobs WHERE project_id=? ORDER BY rowid DESC').all(req.params.project),
  );
  app.get(ne + '/jobs/:job', (req) => loadJob(db, req.params.project, req.params.job));
  app.get(ne + '/jobs/:job/log', (req) =>
    db
      .prepare('SELECT * FROM external_sync_logs WHERE project_id=? AND sync_job_id=? ORDER BY id')
      .all(req.params.project, req.params.job),
  );
  app.post('/api/local/backup', () => {
    if (
      !dir ||
      db
        .prepare(
          "SELECT 1 FROM screening_jobs WHERE status IN ('RUNNING','CANCELLING') UNION ALL SELECT 1 FROM screening_job_items WHERE status='RUNNING' LIMIT 1",
        )
        .get()
    )
      throw Error('backup_unavailable');
    mkdirSync(folder, { recursive: true });
    const name = 'backup-' + Date.now() + '-' + randomUUID() + '.sqlite';
    backup(runtime.file, path.join(folder, name + '.tmp'));
    renameSync(path.join(folder, name + '.tmp'), path.join(folder, name));
    return { name };
  });
  app.post('/api/local/restore', (req) => {
    const name = req.body?.name;
    if (!dir || req.body?.confirmed !== true || typeof name !== 'string' || (name && !snapshot.test(name)))
      throw Error('invalid_request');
    const restore = name ? 'restore-' + randomUUID() + '.sqlite' : '';
    if (name) backup(path.join(folder, name), path.join(folder, restore));
    save(dir, { restore });
    return { restore };
  });
  const cache = '/api/projects/:project/cache';
  app.get(cache, (req) =>
    db.prepare('SELECT count(*) n FROM screening_cache WHERE project_id=?').get(req.params.project),
  );
  app.post(cache, (req) => {
    if (req.body?.confirmed !== true) throw Error('invalid_request');
    return {
      cleared: db.prepare('DELETE FROM screening_cache WHERE project_id=?').run(req.params.project).changes,
    };
  });
}
