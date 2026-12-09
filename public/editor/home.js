const grid = document.getElementById('grid');
const loading = document.getElementById('loading');
const errorBox = document.getElementById('error-box');
const errorText = document.getElementById('error-text');
const retryBtn = document.getElementById('retry-btn');
const countHint = document.getElementById('template-count');

function showError(message) {
  errorBox.hidden = false;
  errorText.textContent = message;
  loading.hidden = true;
  grid.setAttribute('aria-busy', 'false');
}

/**
 * 缩略图用 blob URL 而不是 srcdoc：
 * srcdoc 下多页模板依赖的 body:has(:target) 规则计算异常，首页会整块空白。
 * sandbox 为空字符串，作品内脚本不会在首页执行。
 */
const thumbUrls = [];

function thumbnail(html) {
  const frame = document.createElement('iframe');
  frame.className = 'card-frame';
  frame.setAttribute('sandbox', '');
  frame.setAttribute('scrolling', 'no');
  frame.setAttribute('tabindex', '-1');
  frame.setAttribute('aria-hidden', 'true');
  frame.title = '模板缩略预览';

  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  thumbUrls.push(url);
  frame.src = url;
  return frame;
}

function card(template) {
  const link = document.createElement('a');
  link.className = 'card';
  link.href = `/editor.html?t=${encodeURIComponent(template.id)}`;

  let thumb;
  if (typeof template.thumb === 'string' && template.thumb.length > 0) {
    thumb = thumbnail(template.thumb);
  } else {
    thumb = document.createElement('div');
    thumb.className = 'card-thumb';
    link.classList.add('card-empty');
  }

  const meta = document.createElement('div');
  meta.className = 'card-meta';

  const name = document.createElement('p');
  name.className = 'card-name';
  name.textContent = template.name ?? template.id;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = template.description ?? '';

  meta.append(name, desc);
  link.append(thumb, meta);
  return link;
}

async function loadTemplates() {
  errorBox.hidden = true;
  loading.hidden = false;
  grid.setAttribute('aria-busy', 'true');

  try {
    const response = await fetch('/api/templates');
    if (!response.ok) {
      throw new Error(`模板接口返回 ${response.status}`);
    }
    const data = await response.json();
    const templates = Array.isArray(data.templates) ? data.templates : [];
    if (templates.length === 0) {
      throw new Error('模板清单为空');
    }

    grid.replaceChildren();
    for (const template of templates) {
      grid.append(card(template));
    }
    countHint.textContent = `共 ${templates.length} 个模板`;
    loading.hidden = true;
    grid.setAttribute('aria-busy', 'false');
  } catch (error) {
    showError(`模板加载失败：${error.message}，请检查服务是否正常。`);
  }
}

retryBtn.addEventListener('click', loadTemplates);
loadTemplates();