import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园足球联赛 · 春季' },
  { id: 'title', label: '主标题', type: 'text', default: '主场第七轮' },
  { id: 'teams', label: '对阵', type: 'text', default: '高一联队 vs 高二联队' },
  { id: 'cover', label: '比赛照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '上一轮客场 2:1 取胜，本轮回到主场，草皮刚补种完，边线往里收了半米。' },
  {
    id: 'table',
    label: '积分榜',
    type: 'list',
    default: ['1　高二联队　7 场 16 分', '2　高一联队　7 场 14 分', '3　国际部　7 场 11 分'],
  },
  { id: 'time', label: '开赛时间', type: 'text', default: '4 月 18 日 16:00' },
  { id: 'footer', label: '落款', type: 'text', default: '足球社 · 联赛组委会' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.pitch{min-height:100vh;background:#f3faf1;color:#13301c;padding:62px 24px 60px}
.wrap{max-width:740px;margin:0 auto;position:relative;padding:40px 34px 32px;background:#fff;
  border:2px solid #13301c;border-radius:4px;
  background-image:repeating-linear-gradient(90deg, rgba(46,140,72,.06) 0 40px, transparent 40px 80px)}
.eyebrow{font-size:12.5px;letter-spacing:.32em;color:#2e8c48;margin:0 0 16px}
h1{font-size:clamp(32px,7.4vw,56px);font-weight:800;line-height:1.06;letter-spacing:-.02em;margin:0 0 10px;color:#13301c}
.teams{display:inline-block;padding:8px 16px;border:2px solid #13301c;border-radius:999px;
  font-size:14px;font-weight:700;letter-spacing:.08em;margin:0 0 26px;background:#eaf7ea}
.cover{padding:8px;border:2px solid #13301c;background:#fff;margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#294a34;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.table{margin:26px 0 0;border:2px solid #13301c;border-radius:4px;overflow:hidden}
.table-list{margin:0;padding:18px 20px;gap:6px;background:#f7fcf6}
.table-list li{font-size:13.5px;line-height:2.05;color:#1f3c28}
.time{margin:20px 0 0;display:inline-block;padding:8px 18px;border-radius:4px;background:#2e8c48;
  color:#fff;font-size:13.5px;letter-spacing:.16em}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#5f7f68}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="pitch"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="teams">${esc(data.teams)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '比赛现场', tone: 'jade', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="table">${textList(data.table, { className: 'table-list' })}</div>
  <p class="time">${esc(data.time)}</p>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '足球联赛', fontStack: SANS, css, body });
}

export default {
  id: 'football-league',
  name: '足球联赛',
  description: '草绿场线白描与粗边框，适合足球联赛、积分榜与赛前预告。',
  fields,
  render,
};
