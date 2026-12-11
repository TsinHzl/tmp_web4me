import { esc, textLines, imageSlot, statGrid, textList, page, SANS, IMAGE_CSS, STAT_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '零废弃校园 · 行动第 3 年' },
  { id: 'title', label: '主标题', type: 'text', default: '一周的垃圾' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '一个班级一周产生的不可回收垃圾，装不满一个纸箱' },
  { id: 'cover', label: '活动照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '从食堂自带餐盒开始，到教室的废纸回收箱，一年下来垃圾总量下降了六成。' },
  {
    id: 'steps',
    label: '做得到的五件事',
    type: 'list',
    default: ['自带水杯，不买瓶装水', '打印纸双面用', '旧校服捐给回收箱', '食堂按需打饭', '快递纸箱拆平回收'],
  },
  {
    id: 'stats',
    label: '数据',
    type: 'stats',
    default: [
      { value: '↓62%', label: '一年垃圾总量' },
      { value: '1.8 吨', label: '累计回收废纸' },
      { value: '24 个', label: '班级回收点' },
    ],
  },
  { id: 'footer', label: '落款', type: 'text', default: '环保社 · 零废弃小组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
${LIST_CSS}
.eco{min-height:100vh;background:#f4f1e6;color:#28321f;padding:64px 24px 60px;
  background-image:repeating-linear-gradient(0deg, rgba(120,130,80,.05) 0 1px, transparent 1px 24px)}
.wrap{max-width:720px;margin:0 auto;padding:40px 34px 32px;background:#fbf9f0;
  border:1px solid rgba(110,120,70,.28);border-radius:4px;box-shadow:0 18px 40px rgba(80,88,50,.12)}
.eyebrow{font-size:12.5px;letter-spacing:.3em;color:#6f8248;margin:0 0 16px}
h1{font-size:clamp(32px,7.4vw,54px);font-weight:800;line-height:1.04;letter-spacing:-.02em;margin:0 0 12px;color:#2f3d22}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.85;color:#6b7850;margin:0 0 28px;max-width:28em}
.leaves{display:flex;gap:10px;margin:0 0 28px}
.leaves span{flex:1;height:66px;border-radius:50% 8px 50% 8px;
  background:linear-gradient(150deg, rgba(120,160,80,.6), rgba(80,120,56,.35))}
.leaves span:nth-child(2){transform:rotate(180deg)}
.leaves span:nth-child(3){opacity:.7}
.cover{padding:8px;background:#fff;border:1px solid rgba(110,120,70,.26);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#38472a;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.steps{margin:26px 0 0;padding:20px 22px;background:#f1f5e6;border-left:3px solid #6f8248}
.steps-list{margin:0;gap:6px}
.steps-list li{font-size:14px;line-height:2.1;color:#3f5028}
.stat{border-radius:6px;background:#2f3d22;border-color:#2f3d22}
.stat b{color:#e8f0d8}
.stat span{color:#bccfa4;opacity:1}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#6f8248}
@media (max-width:640px){.wrap{padding:28px 20px 24px}.data{grid-template-columns:1fr}}
`;

  const body = `
<div class="eco"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="leaves"><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '环保活动', tone: 'jade', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="steps">${textList(data.steps, { className: 'steps-list' })}</div>
  ${statGrid(data.stats)}
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '零废弃校园', fontStack: SANS, css, body });
}

export default {
  id: 'zero-waste',
  name: '零废弃校园',
  description: '再生纸绿与叶形色块，适合环保行动、垃圾分类与低碳主题。',
  fields,
  render,
};
