import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '黑板报 · 第 4 期' },
  { id: 'title', label: '主标题', type: 'text', default: '把春天写在黑板上' },
  { id: 'cover', label: '插图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '这一期没有主题词，只留了一句话：如果你今天心情不好，可以在黑板右下角画一个圈。' },
  { id: 'column1', label: '左栏', type: 'text', default: '本月之星\n学习委员 · 陈遇\n理由：把班级图书角整理了一遍' },
  {
    id: 'reminders',
    label: '右栏 · 小提醒',
    type: 'list',
    default: ['周三体检，空腹', '周五下午调课', '图书馆延长开放'],
  },
  { id: 'footer', label: '落款', type: 'text', default: '高二（4）班 · 宣传委员' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.blackboard{min-height:100vh;padding:56px 22px 58px;
  background:linear-gradient(160deg,#1f2b25 0%,#182320 60%,#131b18 100%);color:#e8e6da}
.board{position:relative;max-width:760px;margin:0 auto;padding:44px 38px 38px;border-radius:6px;
  background:radial-gradient(circle at 30% 20%, rgba(255,255,255,.05), transparent 46%),
  linear-gradient(150deg,#22312a,#1b2620);border:12px solid #6b4a2c;
  box-shadow:0 0 0 2px #4a321d,0 22px 50px rgba(0,0,0,.45)}
.board::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.35;
  background-image:repeating-linear-gradient(115deg, rgba(255,255,255,.04) 0 2px, transparent 2px 7px)}
.eyebrow{font-size:12.5px;letter-spacing:.3em;color:#9fb8a6;margin:0 0 18px}
h1{font-family:${SANS};font-size:clamp(28px,6.4vw,46px);font-weight:600;letter-spacing:.06em;
  margin:0 0 12px;color:#f2f0e4;text-shadow:0 1px 0 rgba(255,255,255,.18)}
.underline{height:3px;width:120px;margin:0 0 28px;border-radius:2px;
  background:linear-gradient(90deg,rgba(244,242,230,.7),rgba(244,242,230,0))}
.cover{padding:8px;border:2px dashed rgba(244,242,230,.42);margin:0 0 26px}
.body{font-size:16px;line-height:2.1;color:#dcdacd;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.columns{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:28px 0 0}
.columns div{padding:18px 20px;border:1px solid rgba(244,242,230,.28);border-radius:4px;
  background:rgba(255,255,255,.04)}
.columns pre{margin:0;font-family:${SANS};font-size:13.5px;line-height:2.05;color:#d5d3c6;white-space:pre-wrap}
.columns .bullet-list{margin:0;gap:6px}
.columns .bullet-list li{font-size:13.5px;line-height:2.05;color:#d5d3c6}
footer{margin-top:28px;font-size:12px;letter-spacing:.24em;color:#9fb8a6}
@media (max-width:640px){.board{padding:30px 20px 26px;border-width:8px}.columns{grid-template-columns:1fr}}
`;

  const body = `
<div class="blackboard"><div class="board">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <div class="underline"></div>
  <div class="cover">${imageSlot(data.cover, { alt: '黑板报插图', tone: 'ink', ratio: '21 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="columns">
    <div><pre>${esc(data.column1)}</pre></div>
    <div>${textList(data.reminders)}</div>
  </div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '黑板报', fontStack: SANS, css, body });
}

export default {
  id: 'board-newspaper',
  name: '黑板报',
  description: '墨绿黑板与粉笔字质感，适合班级板报、班会通知与学生刊物。',
  fields,
  render,
};
