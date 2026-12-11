import { findTemplate } from '/templates/registry.js';
import { compressImage } from '/editor/image.js';

const els = {
  name: document.getElementById('editor-template-name'),
  main: document.getElementById('editor-main'),
  error: document.getElementById('editor-error'),
  errorText: document.getElementById('editor-error-text'),
  form: document.getElementById('fields-form'),
  preview: document.getElementById('preview'),
  download: document.getElementById('download-btn'),
  reset: document.getElementById('reset-btn'),
  submit: document.getElementById('submit-btn'),
  submitStatus: document.getElementById('submit-status'),
  studentName: document.getElementById('student-name'),
  studentClass: document.getElementById('student-class'),
  fullscreen: document.getElementById('fullscreen-btn'),
};

const templateId = new URLSearchParams(location.search).get('t');
const template = findTemplate(templateId);

const state = { data: {} };
let renderTimer = null;
let previewUrl = null;

const cloneDefault = (field) => {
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
};

function defaults() {
  const data = {};
  for (const field of template.fields) {
    // 数组与对象每次都新建，避免重置时与模板默认值共享引用。
    data[field.id] = cloneDefault(field);
  }
  return data;
}

/**
 * 预览用 blob URL 而不是 srcdoc：
 * about:srcdoc 下点击页内锚点会把 iframe 导航到父页面地址，
 * 导致多页模板的 :target 切换失效。blob URL 与页面同源，锚点行为正常。
 */
function renderPreview() {
  const html = template.render({ ...state.data });
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const previous = previewUrl;
  previewUrl = url;
  els.preview.src = url;
  if (previous) URL.revokeObjectURL(previous);
}

function scheduleRender() {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(renderPreview, 120);
}

/**
 * 预览里的图片槽位可直接点击上传。模板渲染结果不带字段信息，
 * 这里先用带字段 id 的哨兵值渲染一遍，按文档顺序记下每个槽位对应的字段，
 * 再把点击转发给左侧表单里的文件选择框。模板与导出文件都不含这段逻辑。
 */
const SLOT_SENTINEL = 'data:image/gif';
let slotFields = null;

function computeSlotFields() {
  const probe = {};
  for (const field of template.fields) {
    if (field.type === 'image') probe[field.id] = `${SLOT_SENTINEL}#${field.id}`;
    else if (field.type === 'image-list') probe[field.id] = [`${SLOT_SENTINEL}#${field.id}`];
  }
  const doc = new DOMParser().parseFromString(template.render({ ...defaults(), ...probe }), 'text/html');
  const fieldOf = (img) => img.getAttribute('src').split('#')[1] ?? '';
  return {
    images: [...doc.querySelectorAll('.img-slot')]
      .filter((slot) => !slot.closest('.gallery-item'))
      .map(fieldOf),
    galleries: [...doc.querySelectorAll('.gallery-item .img-slot')].map(fieldOf),
  };
}

function bindSlotClicks() {
  const doc = els.preview.contentDocument;
  if (!doc) return;
  slotFields ??= computeSlotFields();

  const style = doc.createElement('style');
  style.textContent = '[data-pick]{cursor:pointer}';
  doc.head.append(style);

  const pick = (slot, fieldId) => {
    const open = () => document.getElementById(`f-${fieldId}`)?.click();
    slot.setAttribute('data-pick', '');
    slot.setAttribute('tabindex', '0');
    slot.setAttribute('title', '点击上传图片');
    slot.addEventListener('click', open);
    slot.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  };

  const images = [...doc.querySelectorAll('.img-slot')].filter((slot) => !slot.closest('.gallery-item'));
  images.forEach((slot, index) => {
    if (slotFields.images[index]) pick(slot, slotFields.images[index]);
  });
  [...doc.querySelectorAll('.gallery-empty')].forEach((slot, index) => {
    if (slotFields.galleries[index]) pick(slot, slotFields.galleries[index]);
  });
}

const FIELD_TYPE_LABELS = {
  text: '文字',
  image: '图片',
  'image-list': '图库',
  list: '列表',
  stats: '数据',
  theme: '配色',
  quote: '引用',
};

function buildFields() {
  for (const field of template.fields) {
    const item = document.createElement('div');
    item.className = 'field-item';

    const head = document.createElement('div');
    head.className = 'field-head';

    const label = document.createElement('label');
    label.className = 'field-name';
    label.textContent = field.label;
    label.htmlFor = `f-${field.id}`;

    const type = document.createElement('span');
    type.className = 'field-type';
    type.textContent = FIELD_TYPE_LABELS[field.type] ?? '文字';

    head.append(label, type);
    item.append(head);

    if (field.type === 'image-list') {
      item.append(buildImageListField(field));
    } else if (field.type === 'image') {
      item.append(buildImageField(field));
    } else if (field.type === 'list') {
      item.append(buildListField(field));
    } else if (field.type === 'stats') {
      item.append(buildStatsField(field));
    } else if (field.type === 'theme') {
      item.append(buildThemeField(field));
    } else if (field.type === 'quote') {
      item.append(buildQuoteField(field));
    } else {
      item.append(buildTextField(field));
    }

    els.form.append(item);
  }
}

function buildTextField(field) {
  const textarea = document.createElement('textarea');
  textarea.className = 'textarea';
  textarea.id = `f-${field.id}`;
  textarea.value = state.data[field.id] ?? '';
  textarea.rows = field.default && field.default.length > 40 ? 4 : 2;
  textarea.addEventListener('input', () => {
    state.data[field.id] = textarea.value;
    scheduleRender();
  });
  return textarea;
}

function buildImageField(field) {
  const wrap = document.createElement('div');

  const row = document.createElement('div');
  row.className = 'image-row';

  const preview = document.createElement('div');
  preview.className = 'image-preview empty';

  const pick = document.createElement('div');
  pick.className = 'image-pick';

  const button = document.createElement('button');
  button.className = 'btn btn-ghost btn-sm';
  button.type = 'button';
  button.textContent = '选择本地图片';

  const input = document.createElement('input');
  input.type = 'file';
  input.id = `f-${field.id}`;
  input.accept = 'image/png,image/jpeg,image/webp,image/gif';

  const note = document.createElement('span');
  note.className = 'image-note';
  note.textContent = '自动压缩到最长边 1600 像素';

  pick.append(button, input, note);

  const error = document.createElement('p');
  error.className = 'image-error';

  // 若编辑前已有图片（例如恢复默认后重新编辑），直接把缩略图写进占位块。
  const initial = state.data[field.id];
  if (typeof initial === 'string' && initial.startsWith('data:image/')) {
    preview.style.backgroundImage = `url("${initial}")`;
    preview.style.backgroundSize = 'cover';
  }

  button.addEventListener('click', () => input.click());

  input.addEventListener('change', async () => {
    error.textContent = '';
    const file = input.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImage(file);
      state.data[field.id] = dataUrl;
      preview.classList.remove('empty');
      preview.style.backgroundImage = `url("${dataUrl}")`;
      preview.style.backgroundSize = 'cover';
      scheduleRender();
    } catch (err) {
      error.textContent = err.message;
    } finally {
      input.value = '';
    }
  });

  row.append(preview, pick);
  wrap.append(row, error);
  return wrap;
}

/**
 * 图库字段：一个「添加图片」按钮 + 缩略图列表，每张可单独删除。
 * 值保存在 state.data[field.id] 的 data URL 数组里，按添加顺序排列。
 */
function buildImageListField(field) {
  const wrap = document.createElement('div');
  wrap.className = 'gallery-field';

  const list = document.createElement('div');
  list.className = 'gallery-list';

  const error = document.createElement('p');
  error.className = 'image-error';

  const max = Number.isInteger(field.max) && field.max > 0 ? field.max : 12;

  const input = document.createElement('input');
  input.type = 'file';
  input.id = `f-${field.id}`;
  input.accept = 'image/png,image/jpeg,image/webp,image/gif';
  input.multiple = true;

  const addButton = document.createElement('button');
  addButton.className = 'btn btn-ghost btn-sm';
  addButton.type = 'button';
  addButton.textContent = '添加图片';

  const counter = document.createElement('span');
  counter.className = 'image-note';

  const ensureArray = () => {
    if (!Array.isArray(state.data[field.id])) {
      state.data[field.id] = [];
    }
    return state.data[field.id];
  };

  const refresh = () => {
    const items = ensureArray();
    list.replaceChildren();
    counter.textContent = `${items.length} / ${max} 张，按添加顺序排列`;
    addButton.disabled = items.length >= max;
    addButton.textContent = items.length >= max ? '已达上限' : '添加图片';

    items.forEach((src, index) => {
      const cell = document.createElement('div');
      cell.className = 'gallery-cell';

      const thumb = document.createElement('div');
      thumb.className = 'gallery-thumb';
      thumb.style.backgroundImage = `url("${src}")`;
      thumb.setAttribute('role', 'img');
      thumb.setAttribute('aria-label', `第 ${index + 1} 张`);

      const remove = document.createElement('button');
      remove.className = 'gallery-remove';
      remove.type = 'button';
      remove.textContent = '✕';
      remove.setAttribute('aria-label', `删除第 ${index + 1} 张`);
      remove.addEventListener('click', () => {
        // 不可变更新：删除后得到新数组，避免直接改动被其他逻辑引用。
        state.data[field.id] = ensureArray().filter((_, i) => i !== index);
        refresh();
        scheduleRender();
      });

      cell.append(thumb, remove);
      list.append(cell);
    });
  };

  addButton.addEventListener('click', () => input.click());

  input.addEventListener('change', async () => {
    error.textContent = '';
    const files = [...(input.files ?? [])];
    if (files.length === 0) return;
    const current = ensureArray();
    const room = max - current.length;
    if (room <= 0) {
      error.textContent = `最多 ${max} 张`;
      input.value = '';
      return;
    }
    addButton.disabled = true;
    try {
      const picked = files.slice(0, room);
      const added = [];
      for (const file of picked) {
        added.push(await compressImage(file));
      }
      state.data[field.id] = [...current, ...added];
      if (files.length > room) {
        error.textContent = `最多 ${max} 张，已忽略超出部分`;
      }
      refresh();
      scheduleRender();
    } catch (err) {
      error.textContent = err.message;
      refresh();
    } finally {
      input.value = '';
      addButton.disabled = false;
      refresh();
    }
  });

  const controls = document.createElement('div');
  controls.className = 'gallery-controls';
  controls.append(addButton, counter, input);

  wrap.append(list, controls, error);
  refresh();
  return wrap;
}

/** 列表字段：可增删的文本条目，值为字符串数组。 */
function buildListField(field) {
  const wrap = document.createElement('div');
  wrap.className = 'list-field';

  const rows = document.createElement('div');
  rows.className = 'list-rows';

  const add = document.createElement('button');
  add.className = 'btn btn-ghost btn-sm';
  add.type = 'button';

  const items = () => (Array.isArray(state.data[field.id]) ? state.data[field.id] : []);

  const refresh = () => {
    const list = items();
    rows.replaceChildren();
    list.forEach((value, index) => {
      const row = document.createElement('div');
      row.className = 'list-row';

      const input = document.createElement('textarea');
      input.className = 'textarea textarea-sm';
      input.rows = 1;
      input.value = value;
      input.placeholder = `第 ${index + 1} 条`;
      input.addEventListener('input', () => {
        state.data[field.id] = items().map((entry, i) => (i === index ? input.value : entry));
        scheduleRender();
      });

      const remove = document.createElement('button');
      remove.className = 'row-remove';
      remove.type = 'button';
      remove.textContent = '✕';
      remove.setAttribute('aria-label', `删除第 ${index + 1} 条`);
      remove.addEventListener('click', () => {
        // 不可变更新：删除后得到新数组，避免直接改动原数组。
        state.data[field.id] = items().filter((_, i) => i !== index);
        refresh();
        scheduleRender();
      });

      row.append(input, remove);
      rows.append(row);
    });
    add.textContent = list.length === 0 ? '添加第一条' : '添加条目';
  };

  add.addEventListener('click', () => {
    state.data[field.id] = [...items(), ''];
    refresh();
    scheduleRender();
  });

  refresh();
  wrap.append(rows, add);
  return wrap;
}

/** 数据字段：可增删的「数值 + 说明」行，值为 {value,label} 数组。 */
function buildStatsField(field) {
  const wrap = document.createElement('div');
  wrap.className = 'list-field';

  const rows = document.createElement('div');
  rows.className = 'list-rows';

  const add = document.createElement('button');
  add.className = 'btn btn-ghost btn-sm';
  add.type = 'button';

  const items = () => (Array.isArray(state.data[field.id]) ? state.data[field.id] : []);

  const refresh = () => {
    const list = items();
    rows.replaceChildren();
    list.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'stat-row';

      const value = document.createElement('input');
      value.className = 'input';
      value.value = item?.value ?? '';
      value.placeholder = '数值';

      const label = document.createElement('input');
      label.className = 'input';
      label.value = item?.label ?? '';
      label.placeholder = '说明';

      const update = (key) => (event) => {
        state.data[field.id] = items().map((entry, i) => (
          i === index ? { ...entry, [key]: event.target.value } : entry
        ));
        scheduleRender();
      };
      value.addEventListener('input', update('value'));
      label.addEventListener('input', update('label'));

      const remove = document.createElement('button');
      remove.className = 'row-remove';
      remove.type = 'button';
      remove.textContent = '✕';
      remove.setAttribute('aria-label', `删除第 ${index + 1} 行`);
      remove.addEventListener('click', () => {
        state.data[field.id] = items().filter((_, i) => i !== index);
        refresh();
        scheduleRender();
      });

      row.append(value, label, remove);
      rows.append(row);
    });
    add.textContent = list.length === 0 ? '添加第一行' : '添加一行';
  };

  add.addEventListener('click', () => {
    state.data[field.id] = [...items(), { value: '', label: '' }];
    refresh();
    scheduleRender();
  });

  refresh();
  wrap.append(rows, add);
  return wrap;
}

/** 配色字段：从 options 里单选一套配色，直播预览。 */
function buildThemeField(field) {
  const wrap = document.createElement('div');
  wrap.className = 'theme-picker';
  const options = Array.isArray(field.options) ? field.options : [];
  const buttons = [];

  const sync = () => {
    for (const button of buttons) {
      const active = button.dataset.value === state.data[field.id];
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
  };

  for (const option of options) {
    const button = document.createElement('button');
    button.className = 'theme-option';
    button.type = 'button';
    button.dataset.value = option.value;
    button.textContent = option.label ?? option.value;
    button.addEventListener('click', () => {
      state.data[field.id] = option.value;
      sync();
      scheduleRender();
    });
    buttons.push(button);
    wrap.append(button);
  }

  sync();
  return wrap;
}

/** 引用字段：引用正文 + 出处，值为 {text,cite}。 */
function buildQuoteField(field) {
  const wrap = document.createElement('div');
  wrap.className = 'quote-field';

  const current = () => (
    state.data[field.id] && typeof state.data[field.id] === 'object'
      ? state.data[field.id]
      : { text: '', cite: '' }
  );

  const text = document.createElement('textarea');
  text.className = 'textarea';
  text.rows = 3;
  text.value = current().text;
  text.placeholder = '引用正文';
  text.addEventListener('input', () => {
    state.data[field.id] = { ...current(), text: text.value };
    scheduleRender();
  });

  const cite = document.createElement('input');
  cite.className = 'input';
  cite.value = current().cite;
  cite.placeholder = '出处，如 404 室';
  cite.addEventListener('input', () => {
    state.data[field.id] = { ...current(), cite: cite.value };
    scheduleRender();
  });

  wrap.append(text, cite);
  return wrap;
}

function showError(message) {
  els.main.hidden = true;
  els.errorText.textContent = message;
}

function init() {
  if (!template) {
    showError(`模板不存在：${templateId ?? '(未指定)'}`);
    return;
  }

  document.title = `${template.name} · 编辑`;
  els.name.textContent = template.name;
  state.data = defaults();

  buildFields();
  renderPreview();
  els.main.hidden = false;
}

els.preview.addEventListener('load', bindSlotClicks);

els.reset.addEventListener('click', () => {
  state.data = defaults();
  els.form.replaceChildren();
  buildFields();
  els.submitStatus.textContent = '';
  renderPreview();
});

els.download.addEventListener('click', () => {
  const html = template.render({ ...state.data });
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  link.href = url;
  link.download = `${template.name}-${stamp}.html`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

els.submit.addEventListener('click', async () => {
  const name = els.studentName.value.trim();
  const className = els.studentClass.value.trim();
  els.submitStatus.className = 'status';

  if (!name || !className) {
    els.submitStatus.textContent = '请先填写姓名和班级';
    els.submitStatus.classList.add('err');
    return;
  }
  if (name.length > 40 || className.length > 40) {
    els.submitStatus.textContent = '姓名和班级不能超过 40 个字符';
    els.submitStatus.classList.add('err');
    return;
  }

  els.submit.disabled = true;
  els.submitStatus.textContent = '提交中…';
  try {
    const response = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        className,
        templateId: template.id,
        html: template.render({ ...state.data }),
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error ?? `服务器返回 ${response.status}`);
    }
    els.submitStatus.textContent = '已提交，老师可以在后台看到你的作品。需要本地留档请再点「下载网页文件」。';
    els.submitStatus.classList.add('ok');
  } catch (error) {
    els.submitStatus.textContent = `提交失败：${error.message}。你的内容没有丢失，可以继续下载或稍后重试。`;
    els.submitStatus.classList.add('err');
  } finally {
    els.submit.disabled = false;
  }
});

els.fullscreen.addEventListener('click', () => {
  if (document.fullscreenElement) {
    document.exitFullscreen();
    return;
  }
  els.preview.parentElement?.requestFullscreen?.();
});

init();