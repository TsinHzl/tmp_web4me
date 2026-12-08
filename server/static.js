import fs from 'node:fs/promises';
import path from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'same-origin',
};

/**
 * 将请求路径解析为 publicRoot 内的绝对路径。
 * 返回 null 表示越界或非法。
 */
export function resolveStaticPath(publicRoot, rawUrlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawUrlPath);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;

  // 统一为 POSIX 路径后再判定，避免反斜杠作为分隔符绕过。
  const normalized = decoded.replace(/\\/g, '/');
  const segments = normalized.split('/').filter((s) => s !== '' && s !== '.');
  if (segments.some((s) => s === '..')) return null;

  const root = path.resolve(publicRoot);
  const candidate = path.resolve(root, ...segments);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) return null;

  return candidate;
}

export function contentTypeFor(filePath) {
  return MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream';
}

/**
 * 托管 publicRoot 下的静态文件。命中目录或根路径时回落到 index.html。
 */
export async function serveStatic(publicRoot, urlPath, res) {
  const candidate = resolveStaticPath(publicRoot, urlPath);
  if (candidate === null) {
    return sendText(res, 404, '未找到该资源');
  }

  let target = candidate;
  try {
    const stat = await fs.stat(target);
    if (stat.isDirectory()) {
      target = path.join(target, 'index.html');
    }
  } catch {
    return sendText(res, 404, '未找到该资源');
  }

  let body;
  try {
    body = await fs.readFile(target);
  } catch {
    return sendText(res, 404, '未找到该资源');
  }

  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Content-Type': contentTypeFor(target),
    'Content-Length': body.length,
    'Cache-Control': 'no-cache',
  });
  res.end(body);
}

export function sendText(res, status, message) {
  const body = Buffer.from(message, 'utf8');
  if (res.headersSent) {
    res.end();
    return;
  }
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.length,
  });
  res.end(body);
}

export function sendJson(res, status, payload, extraHeaders = {}) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    ...extraHeaders,
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
  });
  res.end(body);
}