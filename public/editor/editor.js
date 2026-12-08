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

function defaults() {
  const data = {};
  for (const field of template.fields) data[field.id] = field.default ?? '';
  return data;
}

function renderPreview() {
  const html = template.render({ ...state.data });
  // 预览帧允许同源是为了内部布局观察；此处不改写作品内容，
  // 导出与提交均使用同一 render 输出，保证所见即所得。
  els.preview.srcdoc = html;
}

function scheduleRender() {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(renderPreview, 120);
}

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
    type.textContent = field.type === 'image' ? '图片' : '文字';

    head.append(label, type);
    item.append(head);

    if (field.type === 'image') {
      item.append(buildImageField(field));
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

function showError(message) {
  els.error.hidden = false;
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