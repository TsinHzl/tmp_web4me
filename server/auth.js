import crypto from 'node:crypto';

const COOKIE_NAME = 'ts_session';

function sign(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

export function issueSession(secret, ttlMs, now = Date.now()) {
  const payload = `${now}.${now + ttlMs}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function verifySession(token, secret, now = Date.now()) {
  if (typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [issuedAt, expiresAt, signature] = parts;
  const expected = sign(`${issuedAt}.${expiresAt}`, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  const expires = Number.parseInt(expiresAt, 10);
  const issued = Number.parseInt(issuedAt, 10);
  if (!Number.isFinite(expires) || !Number.isFinite(issued)) return false;
  if (now > expires) return false;
  // 拒绝签发时间在未来的凭据，避免伪造时间戳绕过有效期。
  if (issued > now + 60_000) return false;
  return true;
}

export function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const chunk of header.split(';')) {
    const index = chunk.indexOf('=');
    if (index === -1) continue;
    const key = chunk.slice(0, index).trim();
    const value = chunk.slice(index + 1).trim();
    if (key) out[key] = decodeURIComponent(value);
  }
  return out;
}

export function sessionCookie(token, { ttlMs, secure = false }) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(ttlMs / 1000)}`,
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function sessionFromRequest(req, secret) {
  const cookies = parseCookies(req.headers.cookie);
  return verifySession(cookies[COOKIE_NAME], secret);
}

export function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

export { COOKIE_NAME };