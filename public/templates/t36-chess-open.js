import { esc, textLines, imageSlot, textList, page, SERIF, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园棋类公开赛' },
  { id: 'title', label: '主标题', type: 'text', default: '下一手' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '围棋 · 中国象棋 · 国际象棋，三项同时开赛' },
  { id: 'cover', label: '棋盘特写', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '瑞士制五轮，每方 30 分钟包干。落子无悔，认输可以握手。' },
  {
    id: 'rules',
    label: '赛制',
    type: 'list',
    default: ['五轮瑞士制｜每方 30 分钟｜超时判负', '同分比较：对手分 → 胜局数', '落子无悔，认输可以握手'],
  },
  { id: 'time', label: '时间', type: 'text', default: '5 月 11 日 09:00' },
  { id: 'place', label: '地点', type: 'text', default: '图书馆三层 · 阅览区' },
  { id: 'footer', label: '落款', type: 'text', default: '棋类社 · 棋赛组委会' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.hall{min-height:100vh;background:#f6efe2;color:#241d14;padding:62px 24px 60px;
  background-image:repeating-linear-gradient(90deg, rgba(140,100,50,.05) 0 2px, transparent 2px 18px)}
.wrap{max-width:720px;margin:0 auto;padding:40px 34px 32px;background:#fdf9f0;
  border:1px solid rgba(120,86,44,.3);box-shadow:0 18px 40px rgba(90,64,32,.14)}
.eyebrow{font-size:12.5px;letter-spacing:.32em;color:#8a6432;margin:0 0 16px}
h1{font-family:${SERIF};font-size:clamp(34px,8vw,58px);font-weight:600;letter-spacing:.16em;margin:0 0 10px;color:#241d14}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#6f5a3c;margin:0 0 28px}
.board{display:grid;grid-template-columns:repeat(8,1fr);width:min(280px,72%);margin:0 0 28px;
  border:6px solid #6b4a2c;box-shadow:0 10px 24px rgba(90,64,32,.24)}
.board span{aspect-ratio:1}
.board span:nth-child(odd){background:#f2e7d2}
.board span:nth-child(even){background:#7a5a34}
.cover{padding:8px;background:#fff;border:1px solid rgba(120,86,44,.26);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#3b3021;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.rules{margin:26px 0 0;padding:20px 22px;background:#f3e9d6;border-left:3px solid #8a6432}
.rules-list{margin:0;gap:6px}
.rules-list li{font-size:13.5px;line-height:2.1;color:#4a3a24}
.when{display:flex;flex-wrap:wrap;gap:20px;margin:20px 0 0;font-size:14px;color:#6f5a3c;letter-spacing:.12em}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#8a6432}
@media (max-width:640px){.wrap{padding:28px 20px 24px}.board{width:78%}}
`;

  const cells = '<span></span>'.repeat(64);

  const body = `
<div class="hall"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="board">${cells}</div>
  <div class="cover">${imageSlot(data.cover, { alt: '棋盘', tone: 'bronze', ratio: '16 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="rules">${textList(data.rules, { className: 'rules-list' })}</div>
  <div class="when"><span>${esc(data.time)}</span><span>${esc(data.place)}</span></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '棋类公开赛', fontStack: SANS, css, body });
}

export default {
  id: 'chess-open',
  name: '棋类公开赛',
  description: '木纹与棋盘格，适合棋类赛事、智力竞技与规则说明。',
  fields,
  render,
};
