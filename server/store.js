import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

/**
 * 单进程内的提交存储。索引更新采用「临时文件 + rename」原子替换，
 * 全部写操作经同一条 promise 队列串行化。
 */
export class SubmissionStore {
  constructor(dataDir) {
    this.dataDir = path.resolve(dataDir);
    this.indexFile = path.join(this.dataDir, 'index.json');
    this.queue = Promise.resolve();
  }

  async init() {
    await fs.mkdir(this.dataDir, { recursive: true });
    try {
      await fs.access(this.indexFile);
    } catch {
      await this.#writeIndex([]);
    }
  }

  async list() {
    const entries = await this.#readIndex();
    return entries.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
  }

  async read(id) {
    const file = this.#fileForId(id);
    if (!file) return null;
    try {
      return await fs.readFile(file, 'utf8');
    } catch {
      return null;
    }
  }

  async add({ name, className, templateId, templateName, html }) {
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const file = path.join(this.dataDir, `${id}.html`);

    return this.#enqueue(async () => {
      await fs.writeFile(file, html, 'utf8');
      const entries = await this.#readIndex();
      entries.push({
        id,
        name,
        className,
        templateId,
        templateName,
        createdAt,
        bytes: Buffer.byteLength(html, 'utf8'),
      });
      await this.#writeIndex(entries);
      return id;
    });
  }

  #enqueue(task) {
    const run = this.queue.then(task, task);
    // 无论成功失败都推进队列，避免一次失败卡死后续写入。
    this.queue = run.then(
      () => undefined,
      () => undefined
    );
    return run;
  }

  #fileForId(id) {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      return null;
    }
    const file = path.resolve(this.dataDir, `${id}.html`);
    if (!file.startsWith(this.dataDir + path.sep)) return null;
    return file;
  }

  async #readIndex() {
    try {
      const raw = await fs.readFile(this.indexFile, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  async #writeIndex(entries) {
    const tmp = `${this.indexFile}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(entries, null, 2), 'utf8');
    await fs.rename(tmp, this.indexFile);
  }
}