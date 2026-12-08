import { esc, textLines, imageSlot, page, SERIF, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'org', label: '主办单位', type: 'text', default: '四川大学历史文化学院' },
  { id: 'title', label: '讲座主题', type: 'text', default: '青铜之眼：三星堆的信仰与世界' },
  { id: 'speaker', label: '主讲人', type: 'text', default: '李明 教授' },
  { id: 'speakerInfo', label: '主讲人简介', type: 'text', default: '长期从事西南考古与青铜器研究，主持多项三星堆遗址发掘项目。' },
  { id: 'cover', label: '讲座配图', type: 'image', default: '' },
  { id: 'intro', label: '讲座简介', type: 'text', default: '本次讲座将从面具、神树与金杖三类器物出发，讨论古蜀人的宇宙观及其与中原文明的互动。' },
  { id: 'time', label: '时间', type: 'text', default: '12 月 20 日 14:30' },
  { id: 'place', label: '地点', type: 'text', default: '文科楼 学术报告厅' },
  { id: 'footer', label: '落款', type: 'text', default: '欢迎全校师生参加' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:44px 20px;
  background:
    radial-gradient(700px 340px at 82% 12%, rgba(24,110,120,.28), transparent 62%),
    linear-gradient(155deg,#0b1d22 0%,#123038 52%,#071417 100%);color:#e6f0ef}
.poster{width:100%;max-width:700px;border-radius:10px;overflow:hidden;
  background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015));
  border:1px solid rgba(120,200,205,.22);box-shadow:0 40px 90px rgba(0,0,0,.55)}
.org{padding:14px 26px;font-size:11.5px;letter-spacing:.3em;color:#8fc9c9;
  border-bottom:1px solid rgba(120,200,205,.16)}
.main{padding:34px 26px 30px}
h1{font-family:${SERIF};font-size:clamp(23px,5.4vw,34px);line-height:1.4;margin:0 0 22px;
  letter-spacing:.02em;color:#f2fbfa}
.speaker{display:flex;align-items:baseline;gap:12px;margin:0 0 8px}
.speaker-name{font-size:16px;font-weight:700;color:#9fd9d4;letter-spacing:.06em}
.speaker-role{font-size:12px;letter-spacing:.2em;color:#6d9a99}
.speaker-info{font-size:13.5px;line-height:1.8;color:#93b7b6;margin:0 0 24px}
.cover{border-radius:6px;overflow:hidden;margin:0 0 24px;border:1px solid rgba(120,200,205,.15)}
.intro{font-size:15px;line-height:1.95;color:#c3dbda;margin:0 0 26px}
.intro p{margin:0 0 8px}
.info{display:grid;gap:0;border-top:1px solid rgba(120,200,205,.18)}
.row{display:grid;grid-template-columns:64px 1fr;gap:14px;padding:13px 0;
  border-bottom:1px solid rgba(120,200,205,.1)}
.row dt{font-size:11.5px;letter-spacing:.22em;color:#7fc4c2;margin:0;padding-top:3px}
.row dd{margin:0;font-size:15px;color:#e2efee}
footer{padding:16px 26px;text-align:center;font-size:12px;letter-spacing:.22em;color:#7f9e9d;
  background:rgba(0,0,0,.18)}
@media (min-width:600px){.info{grid-template-columns:1fr 1fr}.row:nth-child(1){border-right:1px solid rgba(120,200,205,.1)}}
@media (max-width:520px){.main{padding:26px 18px 22px}.org{padding:12px 18px}}
`;
  const body = `
<div class="page">
  <div class="poster">
    <div class="org">${esc(data.org)}</div>
    <div class="main">
      <h1>${esc(data.title)}</h1>
      <div class="speaker"><span class="speaker-name">${esc(data.speaker)}</span></div>
      <p class="speaker-info">${esc(data.speakerInfo)}</p>
      <div class="cover">${imageSlot(data.cover, { alt: '讲座配图', tone: 'jade', ratio: '16 / 9' })}</div>
      <div class="intro">${textLines(data.intro)}</div>
      <dl class="info">
        <div class="row"><dt>时间</dt><dd>${esc(data.time)}</dd></div>
        <div class="row"><dt>地点</dt><dd>${esc(data.place)}</dd></div>
      </dl>
    </div>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '讲座宣讲', fontStack: SANS, css, body });
}

export default {
  id: 'lecture',
  name: '讲座宣讲海报',
  description: '青碧墨色的学术讲座海报，适合宣讲、报告与公开课。',
  fields,
  render,
};