/**
 * 模板契约校验：在无 DOM 的 Node 环境中导入全部模板并断言契约合法。
 * 用法：node scripts/check-templates.js
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadTemplates, templateManifest } from '../server/templates.js';

const PUBLIC_ROOT = path.resolve('public');

async function main() {
  if (typeof document !== 'undefined') {
    throw new Error('校验脚本必须在无 DOM 环境中运行');
  }

  const map = await loadTemplates(PUBLIC_ROOT);
  const ids = [...map.keys()];
  if (ids.length !== 10) {
    throw new Error(`模板数量应为 10，实际为 ${ids.length}`);
  }

  const manifest = templateManifest(map);
  for (const item of manifest) {
    if (!/^<!DOCTYPE html>/i.test(item.thumb)) {
      throw new Error(`模板 ${item.id} 的缩略文档格式不合法`);
    }
    if (!item.name || !item.name.trim()) {
      throw new Error(`模板 ${item.id} 缺少名称`);
    }
  }

  const withImages = manifest.filter((item) => /data:image\//.test(item.thumb));
  if (withImages.length > 0) {
    throw new Error(`以下模板在默认状态下不应包含真实图片：${withImages.map((i) => i.id).join(', ')}`);
  }

  const external = manifest.filter((item) => /(src|href)="https?:\/\//.test(item.thumb));
  if (external.length > 0) {
    throw new Error(`以下模板包含外部资源引用：${external.map((i) => i.id).join(', ')}`);
  }

  process.stdout.write(`模板校验通过：${ids.length} 个模板\n${ids.map((id) => `  - ${id}`).join('\n')}\n`);
}

main().catch((error) => {
  process.stderr.write(`模板校验失败：${error.message}\n`);
  process.exit(1);
});