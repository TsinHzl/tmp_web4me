import { esc, textLines, imageSlot, page, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'tag', label: '角标', type: 'text', default: '限时报名' },
  { id: 'title', label: '活动标题', type: 'text', default: '三星堆文化探秘之旅' },
  { id: 'subtitle', label: '活动副标题', type: 'text', default: '一日研学 · 走近古蜀文明' },
  { id: 'cover', label: '活动主图', type: 'image', default: '' },
  { id: 'intro', label: '活动介绍', type: 'text', default: '跟随讲解员走进展厅，在青铜与黄金之间，读懂三千年前的古蜀世界。' },
  { id: 'time', label: '活动时间', type: 'text', default: '2026年12月20日 周六 09:00—17:00' },
  { id: 'place', label: '集合地点', type: 'text', default: '成都博物馆东门' },
  { id: 'quota', label: '名额', type: 'text', default: '限 40 人' },
  { id: 'footer', label: '报名说明', type: 'text', default: '名额有限，报满即止' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:#faf7f1;color:#2a2018;padding:44px 20px 56px;
  background-image:radial-gradient(circle at 12% 6%, rgba(178,58,30,.07), transparent 42%)}
.wrap{max-width:720px;margin:0 auto}
.badge{display:inline-block;padding:6px 16px;font-size:12px;letter-spacing:.2em;color:#fff;
  background:linear-gradient(100deg,#b23a1e,#d4622b);border-radius:999px;margin-bottom:22px;
  box-shadow:0 6px 18px rgba(178,58,30,.25)}
h1{font-size:clamp(26px,6.2vw,42px);line-height:1.28;margin:0 0 14px;font-weight:800;letter-spacing:.02em;color:#1f1710}
h1::after{content:"";display:block;width:56px;height:4px;margin-top:16px;border-radius:2px;
  background:linear-gradient(90deg,#b23a1e,#e0a53d)}
.subtitle{font-size:clamp(14px,2.6vw,17px);color:#7a6a58;margin:0 0 28px;letter-spacing:.04em}
.cover{border-radius:12px;overflow:hidden;box-shadow:0 18px 44px rgba(60,40,20,.16);margin:0 0 26px}
.intro{font-size:16px;line-height:1.95;color:#4a3d30;margin:0 0 30px}
.intro p{margin:0 0 10px}
.facts{display:grid;grid-template-columns:1fr;gap:12px;margin:0 0 30px}
.fact{display:flex;align-items:flex-start;gap:14px;padding:16px 18px;background:#fff;border-radius:10px;
  border:1px solid #efe6d8;box-shadow:0 2px 10px rgba(60,40,20,.05)}
.fact-k{flex:0 0 auto;font-size:12px;letter-spacing:.16em;color:#b23a1e;padding-top:3px;min-width:64px}
.fact-v{font-size:15px;color:#2f2419;line-height:1.6}
.cta{display:block;text-align:center;padding:18px;border-radius:12px;font-size:16px;font-weight:700;
  letter-spacing:.08em;color:#fff;background:linear-gradient(100deg,#b23a1e,#d4622b);
  box-shadow:0 14px 32px rgba(178,58,30,.28)}
.note{text-align:center;font-size:12.5px;color:#9a8b78;margin:16px 0 0;letter-spacing:.06em}
@media (min-width:620px){.facts{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.page{padding:32px 16px 44px}.fact{flex-direction:column;gap:4px}
  .fact-k{padding-top:0}}
`;
  const body = `
<div class="page">
  <div class="wrap">
    <span class="badge">${esc(data.tag)}</span>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover">${imageSlot(data.cover, { alt: '活动主图', tone: 'red', ratio: '16 / 9' })}</div>
    <div class="intro">${textLines(data.intro)}</div>
    <div class="facts">
      <div class="fact"><span class="fact-k">活动时间</span><span class="fact-v">${esc(data.time)}</span></div>
      <div class="fact"><span class="fact-k">集合地点</span><span class="fact-v">${esc(data.place)}</span></div>
      <div class="fact"><span class="fact-k">报名名额</span><span class="fact-v">${esc(data.quota)}</span></div>
    </div>
    <div class="cta">${esc(data.footer)}</div>
    <p class="note">本页面为课堂练习作品，不构成真实活动报名</p>
  </div>
</div>`;
  return page({ title: data.title || '活动报名', fontStack: SANS, css, body });
}

export default {
  id: 'event-signup',
  name: '活动报名页',
  description: '暖白橙红的活动招募版式，适合研学、讲座与社团活动。',
  fields,
  render,
};