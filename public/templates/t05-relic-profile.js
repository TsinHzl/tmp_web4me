import { esc, textLines, imageSlot, page, SERIF, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'title', label: '文物名称', type: 'text', default: '青铜纵目面具' },
  { id: 'era', label: '年代', type: 'text', default: '商代晚期 · 距今约三千年' },
  { id: 'cover', label: '文物图片', type: 'image', default: '' },
  { id: 'summary', label: '一句话简介', type: 'text', default: '三星堆最具辨识度的青铜重器，被誉为「千里眼、顺风耳」。' },
  { id: 'body', label: '详细说明', type: 'text', default: '面具通宽逾一米，双眼呈柱状外凸十六厘米，双耳向两侧张开。学界多认为其形象源自古蜀人对神灵的想象，也可能是祭祀仪式中使用的神器。' },
  { id: 'size', label: '尺寸', type: 'text', default: '通高 66 厘米 · 宽 138 厘米' },
  { id: 'find', label: '出土地点', type: 'text', default: '四川广汉 · 三星堆二号祭祀坑' },
  { id: 'footer', label: '落款', type: 'text', default: '三星堆博物馆藏品介绍' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:linear-gradient(180deg,#101413 0%,#171d1b 60%,#0c100f 100%);
  color:#e4dfd2;padding:56px 22px 52px}
.wrap{max-width:780px;margin:0 auto}
.head{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin:0 0 8px}
h1{font-family:${SERIF};font-size:clamp(26px,5.6vw,40px);margin:0;letter-spacing:.08em;color:#f0e6cc}
.era{font-size:12px;letter-spacing:.24em;color:#9fae95;border-left:2px solid rgba(200,168,90,.6);padding-left:12px}
.summary{margin:16px 0 34px;font-size:clamp(14px,2.6vw,17px);line-height:1.85;color:#bcc4b6;
  max-width:640px;font-weight:300}
.stage{position:relative;padding:18px;border-radius:8px;
  background:radial-gradient(circle at 50% 40%, rgba(200,168,90,.13), transparent 65%),
  linear-gradient(160deg,rgba(255,255,255,.04),rgba(255,255,255,.008));
  border:1px solid rgba(200,168,90,.22);margin:0 0 36px}
.stage-inner{border-radius:4px;overflow:hidden}
.stage::before,.stage::after{content:"";position:absolute;width:22px;height:22px;border:1px solid rgba(200,168,90,.6)}
.stage::before{left:-1px;top:-1px;border-right:0;border-bottom:0}
.stage::after{right:-1px;bottom:-1px;border-left:0;border-top:0}
.body{font-size:15.5px;line-height:2;color:#c6ccc0;margin:0 0 34px;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.specs{display:grid;gap:0;border-top:1px solid rgba(200,168,90,.22);margin:0 0 30px}
.spec{display:grid;grid-template-columns:96px 1fr;gap:14px;padding:15px 4px;
  border-bottom:1px solid rgba(200,168,90,.14)}
.spec dt{font-size:12px;letter-spacing:.2em;color:#c8a85a;margin:0;padding-top:2px}
.spec dd{margin:0;font-size:14.5px;color:#d6dacf;line-height:1.6}
footer{text-align:center;font-size:12px;letter-spacing:.24em;color:#7b857a}
@media (max-width:600px){.page{padding:40px 16px}.spec{grid-template-columns:80px 1fr;gap:10px}}
`;
  const body = `
<div class="page">
  <div class="wrap">
    <div class="head"><h1>${esc(data.title)}</h1><span class="era">${esc(data.era)}</span></div>
    <p class="summary">${esc(data.summary)}</p>
    <div class="stage"><div class="stage-inner">${imageSlot(data.cover, { alt: '文物图片', tone: 'bronze', ratio: '4 / 3' })}</div></div>
    <div class="body">${textLines(data.body)}</div>
    <dl class="specs">
      <div class="spec"><dt>尺　寸</dt><dd>${esc(data.size)}</dd></div>
      <div class="spec"><dt>出土</dt><dd>${esc(data.find)}</dd></div>
    </dl>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '文物介绍', fontStack: SERIF, css, body });
}

export default {
  id: 'relic-profile',
  name: '文物档案页',
  description: '博物馆展签风格的文物单页，适合介绍单件藏品。',
  fields,
  render,
};