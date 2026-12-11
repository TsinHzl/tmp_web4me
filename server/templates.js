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

const FIELD_TYPES = new Set(['text', 'image', 'image-list', 'list', 'stats', 'theme', 'quote']);

const isString = (value) => typeof value === 'string';
const isStringArray = (value) => Array.isArray(value) && value.every(isString);
const isStatArray = (value) => Array.isArray(value)
  && value.every((item) => item && isString(item.value) && isString(item.label));
const isQuote = (value) => Boolean(value) && isString(value.text) && isString(value.cite);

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
      if (!FIELD_TYPES.has(field.type)) {
        problems.push(`字段类型非法：${field.type}`);
      }
      if (typeof field.label !== 'string' || field.label === '') problems.push(`字段显示名非法：${field.id}`);
      if (field.type === 'image-list') {
        if (!Array.isArray(field.default)) problems.push(`图库字段默认值必须是数组：${field.id}`);
        if (field.max !== undefined && (!Number.isInteger(field.max) || field.max < 1)) {
          problems.push(`图库字段 max 必须是正整数：${field.id}`);
        }
      } else if (field.type === 'list') {
        if (!isStringArray(field.default)) problems.push(`列表字段默认值必须是字符串数组：${field.id}`);
      } else if (field.type === 'stats') {
        if (!isStatArray(field.default)) problems.push(`数据字段默认值必须是 {value,label} 数组：${field.id}`);
      } else if (field.type === 'quote') {
        if (!isQuote(field.default)) problems.push(`引用字段默认值必须是 {text,cite}：${field.id}`);
      } else if (field.type === 'theme') {
        const values = Array.isArray(field.options) ? field.options.map((option) => option?.value) : [];
        if (values.length < 2) problems.push(`配色字段至少需要两个选项：${field.id}`);
        if (values.some((value) => !isString(value) || !/^[a-z0-9-]+$/.test(value))) {
          problems.push(`配色字段选项值必须是小写字母、数字或连字符：${field.id}`);
        }
        if (!values.includes(field.default)) problems.push(`配色字段默认值不在选项中：${field.id}`);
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

/**
 * 生成字段默认值。数组与对象每次都新建，避免调用方改动污染模板默认值。
 */
export function defaultsOf(mod) {
  const data = {};
  for (const field of mod.fields) {
    data[field.id] = cloneDefault(field);
  }
  return data;
}

export function cloneDefault(field) {
  switch (field.type) {
    case 'image-list':
    case 'list':
      return [...(Array.isArray(field.default) ? field.default : [])];
    case 'stats':
      return (Array.isArray(field.default) ? field.default : [])
        .map((item) => ({ value: String(item?.value ?? ''), label: String(item?.label ?? '') }));
    case 'quote':
      return { text: String(field.default?.text ?? ''), cite: String(field.default?.cite ?? '') };
    default:
      return field.default ?? '';
  }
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