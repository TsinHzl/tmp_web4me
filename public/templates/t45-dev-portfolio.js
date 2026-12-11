import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '作品集 · 2025' },
  { id: 'title', label: '主标题', type: 'text', default: '陈行舟' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '前端 / 交互 / 一点点硬件' },
  { id: 'cover', label: '头像或截图', type: 'image', default: '' },
  { id: 'body', label: '自我介绍', type: 'text', default: '高三学生，写了三年网页。喜欢做小而完整的东西：一个课表工具、一个自习计时器、一个校园地图。' },
  {
    id: 'projects',
    label: '项目列表',
    type: 'list',
    default: [
      '01 课表工具　把 Excel 课表变成可以随时改的网页',
      '02 自习计时器　番茄钟 + 白噪音，本地存储',
      '03 校园地图　手绘楼层图，支持搜索教室',
    ],
  },
  { id: 'stack', label: '技术栈', type: 'text', default: 'HTML / CSS / JavaScript · Node.js · Canvas' },
  { id: 'contact', label: '联系方式', type: 'text', default: '校内信箱 20230217 · 作品都已开源在班级服务器' },
  { id: 'footer', label: '落款', type: 'text', default: '写于 2025 年秋' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.terminal{min-height:100vh;background:#0d1117;color:#c9d1d9;padding:62px 24px 60px;
  background-image:radial-gradient(circle at 84% 4%, rgba(88,166,255,.16), transparent 48%)}
.wrap{max-width:740px;margin:0 auto;border:1px solid #30363d;border-radius:8px;overflow:hidden;
  background:#0d1117;box-shadow:0 22px 50px rgba(0,0,0,.5)}
.bar{display:flex;align-items:center;gap:8px;padding:12px 16px;background:#161b22;
  border-bottom:1px solid #30363d}
.bar i{width:11px;height:11px;border-radius:50%;background:#ff5f57}
.bar i:nth-child(2){background:#febc2e}
.bar i:nth-child(3){background:#28c840}
.bar span{margin-left:10px;font-size:12px;letter-spacing:.08em;color:#7d8590}
.inner{padding:34px 30px 30px;font-family:${SANS}}
.eyebrow{font-size:12.5px;letter-spacing:.28em;color:#58a6ff;margin:0 0 16px}
h1{font-size:clamp(32px,7.4vw,54px);font-weight:700;letter-spacing:-.02em;margin:0 0 10px;color:#f0f6fc}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);color:#8b949e;margin:0 0 28px}
.cover{padding:8px;background:#161b22;border:1px solid #30363d;border-radius:6px;margin:0 0 26px}
.body{font-size:15.5px;line-height:2;color:#adbac7;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.projects{margin:26px 0 0;padding:20px 22px;background:#161b22;border:1px solid #30363d;border-radius:6px}
.project-list{margin:0;gap:6px}
.project-list li{font-size:13.5px;line-height:2.1;color:#c9d1d9}
.stack{display:inline-block;margin:20px 0 0;padding:7px 14px;border-radius:6px;background:rgba(88,166,255,.12);
  border:1px solid rgba(88,166,255,.4);font-size:12.5px;letter-spacing:.06em;color:#79c0ff}
.contact{margin:16px 0 0;font-size:13px;color:#7d8590}
footer{margin-top:24px;padding-top:16px;border-top:1px solid #30363d;font-size:12px;
  letter-spacing:.2em;color:#6e7681}
@media (max-width:640px){.inner{padding:26px 18px 22px}}
`;

  const body = `
<div class="terminal"><div class="wrap">
  <div class="bar"><i></i><i></i><i></i><span>portfolio.js</span></div>
  <div class="inner">
    <p class="eyebrow">${esc(data.eyebrow)}</p>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover">${imageSlot(data.cover, { alt: '头像或截图', tone: 'ink', ratio: '16 / 9' })}</div>
    <div class="body">${textLines(data.body)}</div>
    <div class="projects">${textList(data.projects, { className: 'project-list' })}</div>
    <span class="stack">${esc(data.stack)}</span>
    <p class="contact">${esc(data.contact)}</p>
    <footer>${esc(data.footer)}</footer>
  </div>
</div></div>`;

  return page({ title: data.title || '开发者作品集', fontStack: SANS, css, body });
}

export default {
  id: 'dev-portfolio',
  name: '开发者作品集',
  description: '暗色代码编辑器质感，适合编程作品集、项目复盘与技术分享。',
  fields,
  render,
};
