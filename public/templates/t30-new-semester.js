import { esc, textLines, imageSlot, textList, themeClass, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '新学期 · 欢迎回来' },
  { id: 'title', label: '主标题', type: 'text', default: '开学第一周' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '先把课表贴好，再想别的' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '这一周只有三件事：认人、认路、认时间。剩下的都可以慢慢来。' },
  {
    id: 'schedule',
    label: '一周安排',
    type: 'list',
    default: ['周一　开学典礼 08:00', '周二　社团宣讲', '周四　体质测试', '周五　班会'],
  },
  {
    id: 'theme',
    label: '配色',
    type: 'theme',
    default: 'blue',
    options: [{ value: 'blue', label: '晴蓝' }, { value: 'pink', label: '樱粉' }],
  },
  { id: 'footer', label: '落款', type: 'text', default: '学生会 · 新生工作组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.page{min-height:100vh;background:#fffdf5;color:#161a2c;padding:64px 24px 60px;
  background-image:radial-gradient(circle at 88% 6%, rgba(255,206,60,.5), transparent 42%),
  radial-gradient(circle at 4% 92%, rgba(56,140,245,.28), transparent 46%)}
.wrap{max-width:720px;margin:0 auto;padding:40px 36px 34px;background:#fff;
  border:2px solid #161a2c;border-radius:14px;box-shadow:10px 10px 0 #ffce3c,12px 12px 0 #161a2c}
.eyebrow{display:inline-block;padding:6px 14px;border-radius:999px;background:#388cf5;color:#fff;
  font-size:12px;letter-spacing:.24em;margin:0 0 20px}
h1{font-size:clamp(32px,7vw,54px);font-weight:800;letter-spacing:-.02em;line-height:1.06;
  margin:0 0 12px;color:#161a2c}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#5b6076;margin:0 0 30px;max-width:26em}
.cover{padding:9px;background:#f7f8fc;border:2px solid #161a2c;border-radius:8px;margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#2a2f42;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.schedule{margin:26px 0 0;padding:20px 22px;border-radius:10px;background:#fff8e1;border:2px dashed #161a2c}
.week-list{margin:0;gap:6px}
.week-list li{font-size:14.5px;line-height:2.1;color:#3a3f56}
.theme-pink{background:#fff8fa;
  background-image:radial-gradient(circle at 88% 6%, rgba(255,168,196,.45), transparent 42%),
  radial-gradient(circle at 4% 92%, rgba(120,160,255,.24), transparent 46%)}
.theme-pink .wrap{box-shadow:10px 10px 0 #ffb3cd,12px 12px 0 #161a2c}
.theme-pink .schedule{background:#fff0f5}
.theme-pink .eyebrow{background:#e0709c}
footer{margin-top:28px;font-size:12px;letter-spacing:.24em;color:#7b8098}
@media (max-width:640px){.wrap{padding:30px 20px 26px;box-shadow:6px 6px 0 #ffce3c,8px 8px 0 #161a2c}}
`;

  const body = `
<div class="page ${themeClass(data.theme)}"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '开学季', tone: 'cloud', ratio: '16 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="schedule">${textList(data.schedule, { className: 'week-list' })}</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '开学季', fontStack: SANS, css, body });
}

export default {
  id: 'new-semester',
  name: '开学季',
  description: '明亮黄蓝与粗描边卡片，适合开学通知、新生指南与阶段安排。',
  fields,
  render,
};
