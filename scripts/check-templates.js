/**
 * 模板契约校验：在无 DOM 的 Node 环境中导入全部模板并断言契约合法。
 * 用法：node scripts/check-templates.js
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadTemplates, templateManifest, defaultsOf } from '../server/templates.js';

const PUBLIC_ROOT = path.resolve('public');

async function main() {
  if (typeof document !== 'undefined') {
    throw new Error('校验脚本必须在无 DOM 环境中运行');
  }

  const map = await loadTemplates(PUBLIC_ROOT);
  const ids = [...map.keys()];
  if (ids.length !== 50) {
    throw new Error(`模板数量应为 50，实际为 ${ids.length}`);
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

  // 多页模板必须有导航与可切换的页面，且各页 id 与导航 href 一一对应。
  for (const mod of map.values()) {
    const galleryFields = mod.fields.filter((field) => field.type === 'image-list');
    const navBlock = mod.render(defaultsOf(mod)).match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
    const navTargets = [...navBlock.matchAll(/href="#(p-[a-z0-9-]+)"/g)].map((m) => m[1]);
    if (galleryFields.length === 0 && navTargets.length === 0) continue;

    if (navTargets.length > 0) {
      const html = mod.render(defaultsOf(mod));
      const sectionIds = [...html.matchAll(/<section class="page[^"]*" id="([^"]+)"/g)].map((m) => m[1]);
      for (const target of navTargets) {
        if (!sectionIds.includes(target)) {
          throw new Error(`模板 ${mod.id} 的导航指向不存在的页面：${target}`);
        }
      }
      if (!sectionIds.includes('p-home')) {
        throw new Error(`模板 ${mod.id} 缺少默认首页 p-home`);
      }
      for (const field of galleryFields) {
        if (!/image-list/.test(field.type)) {
          throw new Error(`模板 ${mod.id} 的图库字段类型非法：${field.id}`);
        }
        const rendered = mod.render({ ...defaultsOf(mod), [field.id]: ['data:image/png;base64,AAA'] });
        if (!/<figure class="gallery-item">/.test(rendered)) {
          throw new Error(`模板 ${mod.id} 的图库 ${field.id} 未渲染传入的图片`);
        }
      }
    }
  }

  // 每个字段都必须真正参与渲染：给字段换哨兵值，断言它出现在输出里。
  for (const mod of map.values()) {
    const base = defaultsOf(mod);
    const baseHtml = mod.render(base);
    for (const field of mod.fields) {
      const probe = `ZQ${field.id}QZ`;
      if (field.type === 'image') {
        const html = mod.render({ ...base, [field.id]: 'data:image/png;base64,AAA' });
        const before = (baseHtml.match(/<img /g) ?? []).length;
        const after = (html.match(/<img /g) ?? []).length;
        if (after <= before) throw new Error(`模板 ${mod.id} 的图片字段未参与渲染：${field.id}`);
        continue;
      }
      if (field.type === 'image-list') {
        const html = mod.render({ ...base, [field.id]: ['data:image/png;base64,AAA'] });
        if (!/<figure class="gallery-item">/.test(html)) {
          throw new Error(`模板 ${mod.id} 的图库字段未参与渲染：${field.id}`);
        }
        continue;
      }
      if (field.type === 'theme') {
        const other = field.options.map((option) => option.value).find((value) => value !== field.default);
        const html = mod.render({ ...base, [field.id]: other });
        if (!html.includes(`theme-${other}`)) {
          throw new Error(`模板 ${mod.id} 的配色字段未参与渲染：${field.id}`);
        }
        continue;
      }

      let html;
      if (field.type === 'list') {
        html = mod.render({ ...base, [field.id]: [probe] });
      } else if (field.type === 'stats') {
        html = mod.render({ ...base, [field.id]: [{ value: probe, label: '说明' }] });
      } else if (field.type === 'quote') {
        html = mod.render({ ...base, [field.id]: { text: probe, cite: '出处' } });
      } else {
        html = mod.render({ ...base, [field.id]: probe });
      }
      if (!html.includes(probe)) {
        throw new Error(`模板 ${mod.id} 的 ${field.type} 字段未参与渲染：${field.id}`);
      }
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