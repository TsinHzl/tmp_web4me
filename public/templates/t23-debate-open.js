import { esc, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园辩论赛 · 决赛' },
  { id: 'motion', label: '辩题', type: 'text', default: '人工智能应当进入课堂吗' },
  { id: 'pro', label: '正方', type: 'text', default: '高二（1）班 · 正方' },
  { id: 'con', label: '反方', type: 'text', default: '高二（6）班 · 反方' },
  { id: 'cover', label: '现场照片', type: 'image', default: '' },
  {
    id: 'rounds',
    label: '赛制环节',
    type: 'list',
    default: ['立论 · 4 分钟', '驳辩 · 3 分钟', '质询 · 2 分钟', '自由辩论 · 8 分钟', '总结 · 4 分钟'],
  },
  { id: 'time', label: '时间', type: 'text', default: '11 月 28 日 19:00' },
  { id: 'place', label: '地点', type: 'text', default: '图书馆报告厅' },
  { id: 'footer', label: '落款', type: 'text', default: '辩论社 · 校园辩论赛组委会' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.arena{min-height:100vh;background:#f7f7f5;color:#101010;padding:56px 20px 60px}
.board{max-width:760px;margin:0 auto;border:4px solid #101010}
.head{display:flex;justify-content:space-between;align-items:center;padding:16px 22px;
  border-bottom:4px solid #101010;background:#101010;color:#fff;font-size:12px;letter-spacing:.3em}
.head b{color:#e02020;letter-spacing:.3em}
.title{padding:34px 26px 26px;border-bottom:4px solid #101010;position:relative}
.title::after{content:"";position:absolute;right:0;top:0;width:94px;height:94px;
  background:linear-gradient(135deg, transparent 50%, #e02020 50%)}
h1{font-size:clamp(30px,7vw,54px);font-weight:800;line-height:1.14;letter-spacing:-.02em;margin:0;max-width:14em}
.versus{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:4px solid #101010}
.versus div{padding:22px 24px;font-size:15px;font-weight:700;letter-spacing:.06em}
.versus div:last-child{text-align:right}
.versus span{padding:0 18px;font-size:12px;letter-spacing:.3em;background:#e02020;color:#fff;
  align-self:stretch;display:flex;align-items:center}
.cover{padding:0;border-bottom:4px solid #101010}
.cover .img-slot{border-radius:0}
.rounds{padding:22px 24px;border-bottom:4px solid #101010}
.rounds-list{margin:0;gap:6px}
.rounds-list li{font-size:15px;line-height:2;color:#222}
.when{display:flex;flex-wrap:wrap;gap:26px;padding:20px 24px;font-size:14px;letter-spacing:.14em;
  border-bottom:4px solid #101010}
.when b{font-weight:400;color:#e02020;letter-spacing:.24em;margin-right:8px}
footer{padding:16px 24px;font-size:12px;letter-spacing:.26em;color:#555}
@media (max-width:640px){.versus{grid-template-columns:1fr}.versus div:last-child{text-align:left}
  .versus span{padding:10px 24px}.title::after{width:64px;height:64px}}
`;

  const body = `
<div class="arena"><div class="board">
  <div class="head"><span>${esc(data.eyebrow)}</span><b>VS</b></div>
  <div class="title"><h1>${esc(data.motion)}</h1></div>
  <div class="versus">
    <div>${esc(data.pro)}</div>
    <span>辩</span>
    <div>${esc(data.con)}</div>
  </div>
  <div class="cover">${imageSlot(data.cover, { alt: '辩论现场', tone: 'cloud', ratio: '21 / 9' })}</div>
  <div class="rounds">${textList(data.rounds, { className: 'rounds-list' })}</div>
  <div class="when">
    <span><b>时间</b>${esc(data.time)}</span>
    <span><b>地点</b>${esc(data.place)}</span>
  </div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.motion || '辩论公开赛', fontStack: SANS, css, body });
}

export default {
  id: 'debate-open',
  name: '辩论公开赛',
  description: '黑白对撞配一抹正红，粗线分栏，适合辩论赛、对抗赛事与投票话题。',
  fields,
  render,
};
