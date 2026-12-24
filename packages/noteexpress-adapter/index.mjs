import { isDeepStrictEqual } from 'node:util';
import { createHash } from 'node:crypto';
import verified from './verified.json' with { type: 'json' };

export class MCPError extends Error {}
export function check(value, code = 'mcp_data') {
  if (!value) throw new MCPError(code);
}
export const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function endpoint(address) {
  if (Number.isInteger(address)) address = 'http://127.0.0.1:' + address + '/mcp';
  let u;
  try {
    u = new URL(address);
  } catch {
    throw new MCPError('mcp_address');
  }
  check(
    !u.username &&
      !u.password &&
      !u.search &&
      !u.hash &&
      u.port !== '0' &&
      (u.protocol === 'https:' ||
        (u.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(u.hostname))),
    'mcp_address',
  );
  return u.href;
}
const guid = (v) => typeof v === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(v);
const transient = ['mcp_session', 'mcp_network', 'mcp_timeout', 'mcp_busy'];
async function responseMessage(res, id) {
  const stream = res.headers.get('content-type')?.includes('text/event-stream');
  const decoder = new TextDecoder('utf8', { fatal: true });
  let raw = '',
    size = 0;
  for await (const bytes of res.body) {
    check((size += bytes.length) <= 32 * 1024 * 1024, 'mcp_limit');
    raw += decoder.decode(bytes, { stream: true });
    if (stream) {
      const events = raw.split(/\r?\n\r?\n/);
      raw = events.pop();
      for (const event of events) {
        const data = event
          .split(/\r?\n/)
          .filter((l) => l.startsWith('data:'))
          .map((l) => l.slice(5))
          .join('\n');
        if (data) {
          const message = JSON.parse(data);
          if (message.id === id) return message;
        }
      }
    }
  }
  raw += decoder.decode();
  return JSON.parse(stream ? raw.replace(/^data:\s*/, '') : raw);
}
export async function connect(address = 49527, { timeout = 12000, log = () => {} } = {}) {
  const url = endpoint(address);
  let id = 0,
    session,
    version,
    tools,
    app;
  async function rpc(method, params, notify = false) {
    const req = { jsonrpc: '2.0', method, params };
    if (!notify) req.id = ++id;
    const signal = AbortSignal.timeout(timeout);
    const op = method === 'tools/call' ? params.name : method;
    try {
      const res = await fetch(url, {
        method: 'POST',
        redirect: 'error',
        signal,
        body: JSON.stringify(req),
        headers: {
          Accept: 'application/json, text/event-stream',
          'Content-Type': 'application/json',
          'MCP-Protocol-Version': version,
          ...(session ? { 'Mcp-Session-Id': session } : {}),
        },
      });
      if (!res.ok) {
        await res.body?.cancel();
        throw new MCPError(
          [401, 403].includes(res.status)
            ? 'mcp_denied'
            : res.status === 404
              ? 'mcp_session'
              : res.status === 429 || res.status >= 500
                ? 'mcp_busy'
                : 'mcp_http',
        );
      }
      if (method === 'initialize') session = res.headers.get('mcp-session-id');
      if (notify) {
        await res.body?.cancel();
        return;
      }
      const m = await responseMessage(res, req.id);
      check(m?.id === req.id && m.jsonrpc === '2.0', 'mcp_protocol');
      check(
        !m.error && m.result && !m.result.isError,
        m.error?.code === -32602 ? 'mcp_arguments' : 'mcp_rpc',
      );
      let result = m.result;
      if (method === 'tools/call') {
        result = JSON.parse(result.content?.find((x) => x.type === 'text')?.text);
        check(
          result &&
            typeof result === 'object' &&
            !result.error &&
            result.success !== false &&
            result.ok !== false,
          'mcp_business',
        );
      }
      log(op, 'response');
      return result;
    } catch (e) {
      const error =
        e instanceof MCPError
          ? e
          : new MCPError(
              signal.aborted ? 'mcp_timeout' : e instanceof SyntaxError ? 'mcp_data' : 'mcp_network',
            );
      log(op, error.message);
      throw error;
    }
  }
  const supports = (name) =>
    Object.hasOwn(verified, name) &&
    isDeepStrictEqual(tools.find((t) => t.name === name)?.inputSchema, verified[name]);
  function invoke(name, args) {
    check(supports(name), 'mcp_schema');
    const { required = [], properties = {} } = verified[name];
    check(
      required.every((k) => Object.hasOwn(args, k)) &&
        Object.entries(args).every(([k, v]) => {
          const p = properties[k];
          return (
            p &&
            (p.type === 'integer' ? Number.isSafeInteger(v) : typeof v === p.type) &&
            (!p.enum || p.enum.includes(v))
          );
        }),
      'mcp_arguments',
    );
    return rpc('tools/call', { name, arguments: args });
  }
  async function init() {
    version = '2025-06-18';
    session = null;
    const result = await rpc('initialize', {
      protocolVersion: version,
      capabilities: {},
      clientInfo: { name: 'MetaScreen', version: '0.8' },
    });
    check(['2025-03-26', '2025-06-18'].includes(result.protocolVersion), 'mcp_protocol');
    version = result.protocolVersion;
    await rpc('notifications/initialized', {}, true);
    tools = [];
    let cursor;
    for (let i = 0; i < 20; i++) {
      const page = await rpc('tools/list', cursor ? { cursor } : {});
      check(
        Array.isArray(page.tools) && page.tools.every((t) => typeof t?.name === 'string' && t.inputSchema),
        'mcp_schema',
      );
      tools.push(...page.tools);
      cursor = page.nextCursor;
      if (!cursor) break;
    }
    check(!cursor && new Set(tools.map((t) => t.name)).size === tools.length, 'mcp_schema');
    app = (await invoke('noteexpress_version', {})).app_version;
    check(typeof app === 'string', 'mcp_protocol');
    if (supports('noteexpress_ping'))
      check((await invoke('noteexpress_ping', {})).ok === true, 'mcp_protocol');
  }
  await init();
  const initial = app;
  const has = (...names) => names.every((n) => supports('noteexpress_' + n));
  const read = /^4\.4\./.test(app) && has('list_libraries', 'list_refs', 'get_ref');
  const capabilities = {
    read,
    groups: read && has('list_categories'),
    tags: read && app === '4.4.0.10876' && has('update_ref'),
    memo: false,
  };
  async function call(name, args = {}) {
    if (name === 'noteexpress_update_ref')
      check(
        capabilities.tags &&
          (args.action === 'list_editable' ||
            (typeof args.fields?.Tags === 'string' && Object.keys(args.fields).length === 1)),
        'mcp_schema',
      );
    if (!['noteexpress_version', 'noteexpress_ping', 'noteexpress_list_libraries'].includes(name))
      check(args.library_id && read, 'mcp_schema');
    try {
      return await invoke(name, args);
    } catch (e) {
      // Never replay a patch after a lost response.
      if (args.action === 'update' || !transient.includes(e.message)) throw e;
      await init();
      check(app === initial, 'mcp_schema');
      return invoke(name, args);
    }
  }
  async function libraries() {
    const { libraries: libs } = await call('noteexpress_list_libraries');
    check(
      Array.isArray(libs) &&
        libs.every((l) => guid(l.library_id) && typeof l.library_path === 'string' && l.library_path) &&
        new Set(libs.map((l) => l.library_id.toLowerCase())).size === libs.length,
      'mcp_library',
    );
    return libs.map((l) => ({
      id: l.library_id,
      path: l.library_path,
      key: digest([url, l.library_id, l.library_path]),
    }));
  }
  async function guard(key) {
    const lib = (await libraries()).find((l) => l.key === key);
    check(lib, 'mcp_library');
    return lib;
  }
  async function groups(key) {
    const { id: library_id } = await guard(key);
    const { tree } = await call('noteexpress_list_categories', { library_id });
    const flatten = (nodes, prefix = '') =>
      nodes.flatMap((n) => {
        const title = n.id > 0 ? prefix + n.title : '';
        return [
          ...(n.id > 0 ? [{ id: n.id, title }] : []),
          ...flatten(n.children ?? [], title ? title + ' / ' : prefix),
        ];
      });
    check(Array.isArray(tree));
    return flatten(tree);
  }
  async function page(key, category_id, page, page_size = 50) {
    const { id: library_id } = await guard(key);
    check(
      Number.isInteger(category_id) &&
        category_id >= 0 &&
        Number.isInteger(page) &&
        page > 0 &&
        page_size > 0 &&
        page_size <= 500,
      'mcp_arguments',
    );
    if (category_id)
      check(
        (await groups(key)).some((g) => g.id === category_id),
        'mcp_group',
      );
    const r = await call('noteexpress_list_refs', {
      library_id,
      category_id,
      page,
      page_size,
      recursive: category_id === 0,
      summary_mode: true,
    });
    check(
      Number.isSafeInteger(r.total) &&
        Array.isArray(r.items) &&
        r.items.length === Math.min(page_size, Math.max(0, r.total - (page - 1) * page_size)),
      'mcp_count',
    );
    check(
      r.items.every((x) => guid(x.uid) && typeof x.title === 'string' && x.title) &&
        new Set(r.items.map((x) => x.uid.toLowerCase())).size === r.items.length,
      'mcp_identity',
    );
    return { total: r.total, items: r.items.map(({ uid, title }) => ({ uid, title })) };
  }
  async function get(library_id, uid) {
    const r = await call('noteexpress_get_ref', { library_id, uid, main_fields_only: false });
    check(
      guid(uid) &&
        r.uid === uid &&
        (!r.library_id || r.library_id === library_id) &&
        typeof r.fields?.Title === 'string' &&
        r.fields.Title.trim() &&
        r.main_fields_only === false,
      'mcp_identity',
    );
    return r;
  }
  return { url, app, version, tools, capabilities, libraries, guard, groups, page, get, call };
}
