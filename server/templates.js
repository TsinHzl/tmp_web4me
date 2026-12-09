import path from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * 导入注册表并校验每个模板模块的契约。返回 Map<id, metadata>。
 * 模板模块必须在 Node 环境中可导入（顶层不得访问 DOM）。
 */
export async function loadTemplates(publicRoot) {
  const registryPath = path.join(publicRoot, 'templates', 'registry.js');
  const registry = await import(pathToFileURL(registryPath).href);
  const modules = registry.templates;

  if (!Array.isArray(modules) || modules.length === 0) {
    throw new Error('模板注册表 registry.js 必须导出非空数组 templates');
  }

  const map = new Map();
  for (const mod of modules) {
    const problems = validateTemplateModule(mod);
    if (problems.length > 0) {
      throw new Error(`模板 ${mod?.id ?? '(未知)'} 契约不合法：${problems.join('；')}`);
    }
    if (map.has(mod.id)) {
      throw new Error(`模板 id 重复：${mod.id}`);
    }
    map.set(mod.id, mod);
  }
  return map;
}

export function validateTemplateModule(mod) {
  const problems = [];
  if (!mod || typeof mod !== 'object') return ['不是对象'];
  if (typeof mod.id !== 'string' || mod.id.trim() === '') problems.push('id 必须是非空字符串');
  if (typeof mod.name !== 'string' || mod.name.trim() === '') problems.push('name 必须是非空字符串');
  if (!Array.isArray(mod.fields) || mod.fields.length === 0) problems.push('fields 必须是非空数组');
  if (typeof mod.render !== 'function') problems.push('render 必须是函数');

  if (Array.isArray(mod.fields)) {
    const ids = new Set();
    for (const field of mod.fields) {
      if (!field || typeof field !== 'object') {
        problems.push('字段不是对象');
        continue;
      }
      if (typeof field.id !== 'string' || field.id === '') problems.push('字段 id 非法');
      if (ids.has(field.id)) problems.push(`字段 id 重复：${field.id}`);
      ids.add(field.id);
      if (field.type !== 'text' && field.type !== 'image' && field.type !== 'image-list') {
        problems.push(`字段类型非法：${field.type}`);
      }
      if (typeof field.label !== 'string' || field.label === '') problems.push(`字段显示名非法：${field.id}`);
      if (field.type === 'image-list') {
        if (!Array.isArray(field.default)) problems.push(`图库字段默认值必须是数组：${field.id}`);
        if (field.max !== undefined && (!Number.isInteger(field.max) || field.max < 1)) {
          problems.push(`图库字段 max 必须是正整数：${field.id}`);
        }
      } else if (field.default !== undefined && typeof field.default !== 'string') {
        problems.push(`字段默认值必须是字符串：${field.id}`);
      }
    }
  }

  if (typeof mod.render === 'function' && problems.length === 0) {
    try {
      const html = mod.render(defaultsOf(mod));
      if (typeof html !== 'string' || !/^<!DOCTYPE html>/i.test(html)) {
        problems.push('render 必须返回以 <!DOCTYPE html> 开头的完整文档字符串');
      }
    } catch (error) {
      problems.push(`render 用默认值调用抛错：${error.message}`);
    }
  }

  return problems;
}

export function defaultsOf(mod) {
  const data = {};
  for (const field of mod.fields) {
    // 图库字段的值是数组，且每次调用都要给新数组，避免调用方改动污染默认值。
    data[field.id] = field.type === 'image-list'
      ? [...(Array.isArray(field.default) ? field.default : [])]
      : (field.default ?? '');
  }
  return data;
}

/**
 * 生成前端所需的清单：id / name / 缩略文档。
 */
export function templateManifest(map) {
  return [...map.values()].map((mod) => ({
    id: mod.id,
    name: mod.name,
    description: mod.description ?? '',
    thumb: mod.render(defaultsOf(mod)),
  }));
}