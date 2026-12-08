const els = {
  status: document.getElementById('admin-status'),
  logout: document.getElementById('logout-btn'),
  loginView: document.getElementById('login-view'),
  listView: document.getElementById('list-view'),
  loginForm: document.getElementById('login-form'),
  password: document.getElementById('password'),
  loginError: document.getElementById('login-error'),
  rows: document.getElementById('rows'),
  empty: document.getElementById('empty-state'),
  countHint: document.getElementById('count-hint'),
  refresh: document.getElementById('refresh-btn'),
  previewBox: document.getElementById('preview-box'),
  previewFrame: document.getElementById('preview-frame'),
  previewTitle: document.getElementById('preview-title'),
  previewClose: document.getElementById('preview-close'),
};

const state = { submissions: [] };

function showLogin(message) {
  els.loginView.hidden = false;
  els.listView.hidden = true;
  els.logout.hidden = true;
  els.status.textContent = '未登录';
  els.loginError.textContent = message ?? '';
}

// admin.html 中退出按钮默认带 hidden，这里在渲染前显式保持未登录状态一致。
els.logout.hidden = true;

function showList() {
  els.loginView.hidden = true;
  els.listView.hidden = false;
  els.logout.hidden = false;
  els.status.textContent = '已登录';
}

function formatTime(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso ?? '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function renderRows() {
  els.rows.replaceChildren();
  els.empty.hidden = state.submissions.length > 0;
  els.countHint.textContent = `共 ${state.submissions.length} 件作品，按提交时间倒序`;

  for (const item of state.submissions) {
    const row = document.createElement('tr');

    const cells = [
      item.name,
      item.className,
      item.templateName ?? item.templateId,
      formatTime(item.createdAt),
    ];
    for (const text of cells) {
      const cell = document.createElement('td');
      // 学生填写的内容一律以纯文本写入，绝不解析为 HTML。
      cell.textContent = text ?? '';
      row.append(cell);
    }

    const actions = document.createElement('td');
    actions.className = 'row-actions';

    const preview = document.createElement('button');
    preview.className = 'btn btn-ghost btn-sm';
    preview.textContent = '预览';
    preview.addEventListener('click', () => openPreview(item));

    const download = document.createElement('a');
    download.className = 'btn btn-ghost btn-sm';
    download.textContent = '下载';
    download.href = `/api/submissions/${encodeURIComponent(item.id)}`;
    download.download = `submission-${item.id}.html`;

    actions.append(preview, download);
    row.append(actions);
    els.rows.append(row);
  }
}

function openPreview(item) {
  els.previewBox.hidden = false;
  els.previewTitle.textContent = `${item.name || '未命名'} · ${item.className || ''}`;
  // 隔离源 iframe：作品无法读取或改写后台页面与会话。
  els.previewFrame.src = `/api/submissions/${encodeURIComponent(item.id)}?inline=1`;
}

function closePreview() {
  els.previewBox.hidden = true;
  els.previewFrame.src = 'about:blank';
}

async function loadSubmissions() {
  const response = await fetch('/api/submissions', { credentials: 'same-origin' });
  if (response.status === 401) {
    showLogin('');
    return;
  }
  if (!response.ok) {
    throw new Error(`加载失败（${response.status}）`);
  }
  const data = await response.json();
  state.submissions = Array.isArray(data.submissions) ? data.submissions : [];
  showList();
  renderRows();
}

els.loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  els.loginError.textContent = '';
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ password: els.password.value }),
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      els.loginError.textContent = data.error ?? '登录失败';
      return;
    }
    els.password.value = '';
    await loadSubmissions();
  } catch (error) {
    els.loginError.textContent = `网络异常：${error.message}`;
  }
});

els.logout.addEventListener('click', async () => {
  await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
  state.submissions = [];
  closePreview();
  showLogin('');
});

els.refresh.addEventListener('click', () => {
  loadSubmissions().catch((error) => {
    els.countHint.textContent = error.message;
  });
});

els.previewClose.addEventListener('click', closePreview);

loadSubmissions().catch((error) => {
  showLogin(error.message);
});