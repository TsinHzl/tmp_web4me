/**
 * 零依赖日志：按级别写入 stdout/stderr，避免在生产代码中使用 console.log。
 */
function write(stream, level, message, extra) {
  const line = `[${level}] ${message}${extra === undefined ? '' : ` ${JSON.stringify(extra)}`}\n`;
  stream.write(line);
}

export const log = {
  info: (message, extra) => write(process.stdout, 'INFO', message, extra),
  warn: (message, extra) => write(process.stderr, 'WARN', message, extra),
  error: (message, extra) => write(process.stderr, 'ERROR', message, extra),
};