/**
 * 集中读取并校验环境变量。任一必需项缺失时抛出面向运维人员的可读错误。
 */

const REQUIRED = ['ADMIN_PASSWORD', 'SESSION_SECRET'];

export function loadConfig(env = process.env) {
  const missing = REQUIRED.filter((key) => !env[key] || !String(env[key]).trim());
  if (missing.length > 0) {
    throw new Error(
      `缺少必需的环境变量：${missing.join(', ')}\n` +
        '请在环境变量或 deploy/.env 中配置后再启动。参考 deploy/.env.example。'
    );
  }

  const port = Number.parseInt(env.PORT ?? '8888', 10);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`PORT 不是合法端口：${env.PORT}`);
  }

  return {
    port,
    adminPassword: String(env.ADMIN_PASSWORD),
    sessionSecret: String(env.SESSION_SECRET),
    dataDir: env.DATA_DIR ?? 'data/submissions',
    sessionTtlMs: 12 * 60 * 60 * 1000,
    loginDelayMs: 500,
    loginMaxFailures: 5,
    loginLockMs: 60 * 1000,
    maxBodyBytes: 9 * 1024 * 1024,
    maxHtmlBytes: 8 * 1024 * 1024,
    maxFieldChars: 40,
    imageMaxEdge: 1600,
  };
}