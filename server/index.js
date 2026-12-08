import http from 'node:http';
import path from 'node:path';
import { loadConfig } from './config.js';
import { serveStatic, sendJson, sendText, SECURITY_HEADERS } from './static.js';
import { loadTemplates, templateManifest } from './templates.js';
import { SubmissionStore } from './store.js';
import { validateSubmission, readBody } from './validate.js';
import { LoginGuard } from './login-guard.js';
import {
  issueSession,
  sessionCookie,
  sessionFromRequest,
  safeEqual,
} from './auth.js';
import { log } from './log.js';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let config;
try {
  config = loadConfig();
} catch (error) {
  log.error(error.message);
  process.exit(1);
}

const PUBLIC_ROOT = path.resolve('public');

let templates;
try {
  templates = await loadTemplates(PUBLIC_ROOT);
} catch (error) {
  log.error(`模板加载失败：${error.message}`);
  process.exit(1);
}

const store = new SubmissionStore(config.dataDir);
await store.init();

const loginGuard = new LoginGuard({
  maxFailures: config.loginMaxFailures,
  lockMs: config.loginLockMs,
});

const clientKey = (req) => req.socket.remoteAddress ?? 'unknown';

const server = http.createServer(async (req, res) => {
  try {
    // 原始路径含 .. 时直接拒绝，避免 URL 规范化把它悄悄折叠成别的路径。
    if (/(^|[/\\])\.\.([/\\]|$)/.test(req.url ?? '')) {
      sendJson(res, 400, { error: '请求路径不合法' });
      return;
    }

    const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);
    const route = `${req.method} ${url.pathname}`;

    if (route === 'GET /api/templates') {
      sendJson(res, 200, { templates: templateManifest(templates) });
      return;
    }

    if (route === 'POST /api/login') {
      const key = clientKey(req);
      if (loginGuard.isLocked(key)) {
        sendJson(res, 429, { error: '尝试过于频繁，请稍后再试' });
        return;
      }
      const raw = await readBody(req, 64 * 1024);
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        await delay(config.loginDelayMs);
        sendJson(res, 400, { error: '请求体必须是合法 JSON' });
        return;
      }
      const password = typeof body?.password === 'string' ? body.password : '';
      if (!safeEqual(password, config.adminPassword)) {
        loginGuard.recordFailure(key);
        await delay(config.loginDelayMs);
        sendJson(res, 401, { error: '口令不正确' });
        return;
      }
      loginGuard.recordSuccess(key);
      const token = issueSession(config.sessionSecret, config.sessionTtlMs);
      sendJson(res, 200, { ok: true }, {
        'Set-Cookie': sessionCookie(token, { ttlMs: config.sessionTtlMs }),
      });
      return;
    }

    if (route === 'POST /api/logout') {
      sendJson(res, 200, { ok: true }, {
        'Set-Cookie': 'ts_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0',
      });
      return;
    }

    // 读取与下载属教师后台能力，需会话；学生提交走上面的公开分支。
    if (req.method === 'GET' && url.pathname.startsWith('/api/submissions')) {
      if (!sessionFromRequest(req, config.sessionSecret)) {
        sendJson(res, 401, { error: '未登录' });
        return;
      }
      if (route === 'GET /api/submissions') {
        sendJson(res, 200, { submissions: await store.list() });
        return;
      }
      const match = url.pathname.match(/^\/api\/submissions\/([^/]+)$/);
      if (match && req.method === 'GET') {
        const id = match[1];
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
          sendJson(res, 400, { error: '作品标识不合法' });
          return;
        }
        const html = await store.read(id);
        if (html === null) {
          sendJson(res, 404, { error: '作品不存在' });
          return;
        }
        const inline = url.searchParams.get('inline') === '1';
        const headers = {
          ...SECURITY_HEADERS,
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': Buffer.byteLength(html, 'utf8'),
          'Content-Security-Policy': "sandbox allow-scripts",
        };
        if (!inline) {
          headers['Content-Disposition'] = `attachment; filename="submission-${id}.html"`;
        }
        res.writeHead(200, headers);
        res.end(html);
        return;
      }
      sendJson(res, 405, { error: '方法不允许' });
      return;
    }

    // 学生提交是公开入口，必须先于受保护的学生作品读取分支匹配。
    if (route === 'POST /api/submissions') {
      const raw = await readBody(req, config.maxBodyBytes);
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        sendJson(res, 400, { error: '请求体必须是合法 JSON' });
        return;
      }
      const result = validateSubmission(body, {
        templates,
        maxFieldChars: config.maxFieldChars,
        maxHtmlBytes: config.maxHtmlBytes,
      });
      if (!result.ok) {
        sendJson(res, result.status, { error: result.reason });
        return;
      }
      const id = await store.add(result.value);
      sendJson(res, 201, { id });
      return;
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      await serveStatic(PUBLIC_ROOT, url.pathname, res);
      return;
    }

    sendText(res, 405, '方法不允许');
  } catch (error) {
    if (error?.status === 413) {
      sendJson(res, 413, { error: '请求体超出上限' });
      return;
    }
    log.error('请求处理失败', { message: error?.message });
    if (!res.headersSent) {
      res.writeHead(500, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('服务器内部错误');
  }
});

server.listen(config.port, () => {
  log.info(`template-studio 监听 http://127.0.0.1:${config.port}，模板 ${templates.size} 个`);
});

function shutdown(signal) {
  log.info(`收到 ${signal}，关闭服务`);
  server.close(() => process.exit(0));
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));