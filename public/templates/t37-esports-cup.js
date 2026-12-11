import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园电竞杯 · 春季赛' },
  { id: 'title', label: '主标题', type: 'text', default: 'BO5' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '四强赛 · 双败淘汰 · 决赛五局三胜' },
  { id: 'cover', label: '赛场照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '比赛机房 40 台，全部断网部署。选手自带外设，赛前十分钟完成调试。' },
  {
    id: 'bracket',
    label: '赛程',
    type: 'list',
    default: ['11.02　八强赛', '11.09　四强赛', '11.16　败者组决赛', '11.23　总决赛'],
  },
  { id: 'time', label: '决赛时间', type: 'text', default: '11 月 23 日 19:00' },
  { id: 'footer', label: '落款', type: 'text', default: '电竞社 · 赛事组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.arena{min-height:100vh;padding:62px 24px 60px;color:#e8e2ff;
  background:radial-gradient(circle at 82% 4%, rgba(120,60,255,.4), transparent 52%),
  radial-gradient(circle at 8% 92%, rgba(30,200,255,.24), transparent 48%),
  linear-gradient(170deg,#08060f 0%,#130b28 52%,#060409 100%)}
.wrap{max-width:740px;margin:0 auto;padding:40px 34px 32px;border-radius:12px;
  background:rgba(10,8,20,.66);border:1px solid rgba(140,90,255,.36);
  box-shadow:0 0 70px rgba(110,50,240,.3), inset 0 0 60px rgba(30,200,255,.06)}
.eyebrow{font-size:12.5px;letter-spacing:.36em;color:#a98bff;margin:0 0 16px}
h1{font-size:clamp(52px,14vw,110px);font-weight:800;line-height:.86;letter-spacing:-.04em;margin:0 0 12px;
  color:transparent;background:linear-gradient(100deg,#59f0ff,#a56bff 62%,#ff5ab4);
  -webkit-background-clip:text;background-clip:text}
.subtitle{font-size:clamp(13px,2.6vw,15.5px);line-height:1.8;color:#9f93c9;margin:0 0 28px}
.gridline{height:44px;margin:0 0 26px;border-radius:6px;border:1px solid rgba(140,90,255,.34);
  background-image:linear-gradient(rgba(140,90,255,.22) 1px, transparent 1px),
  linear-gradient(90deg, rgba(140,90,255,.22) 1px, transparent 1px);background-size:22px 22px}
.cover{padding:8px;margin:0 0 26px;background:rgba(140,90,255,.08);border:1px solid rgba(140,90,255,.34)}
.body{font-size:15.5px;line-height:2.05;color:#c5bce6;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.bracket{margin:26px 0 0;padding:20px 22px;border-radius:8px;background:rgba(30,200,255,.07);
  border:1px solid rgba(30,200,255,.28)}
.bracket-list{margin:0;gap:6px}
.bracket-list li{font-size:14px;line-height:2.1;color:#a9e9ff}
.time{margin:20px 0 0;font-size:14px;letter-spacing:.16em;color:#ff8bd0}
footer{margin-top:26px;font-size:12px;letter-spacing:.26em;color:#7e6fa8}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="arena"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="gridline"></div>
  <div class="cover">${imageSlot(data.cover, { alt: '赛场', tone: 'ink', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="bracket">${textList(data.bracket, { className: 'bracket-list' })}</div>
  <p class="time">${esc(data.time)}</p>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '电竞主题赛', fontStack: SANS, css, body });
}

export default {
  id: 'esports-cup',
  name: '电竞主题赛',
  description: '赛博紫黑网格与霓虹渐变，适合电竞赛程、线上活动与赛事海报。',
  fields,
  render,
};
