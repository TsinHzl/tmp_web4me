import { esc, textLines, imageSlot, imageList, pageNav, page, SERIF, SANS, IMAGE_CSS, PAGE_CSS } from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '蜀地非遗 · 文化展览站' },
  { id: 'overviewTitle', label: '概览 · 标题', type: 'text', default: '指尖上的蜀地' },
  { id: 'overviewLead', label: '概览 · 导语', type: 'text', default: '从竹编到蜀绣，手艺人在重复的动作里把时间织进器物。' },
  { id: 'overviewCover', label: '概览 · 主图', type: 'image', default: '' },
  { id: 'overviewBody', label: '概览 · 正文', type: 'text', default: '非遗不是标本，而是仍在生长的生活方式。本届展览汇集八位传承人的两百余件作品。' },

  { id: 'worksTitle', label: '展品图库 · 标题', type: 'text', default: '展品图库' },
  { id: 'worksIntro', label: '展品图库 · 说明', type: 'text', default: '按添加顺序排列，点击右下角可继续添加。' },
  { id: 'worksGallery', label: '展品图库 · 图片', type: 'image-list', default: [], max: 12 },

  { id: 'visitTitle', label: '参观信息 · 标题', type: 'text', default: '参观信息' },
  { id: 'visitBody', label: '参观信息 · 正文', type: 'text', default: '展期一个月，免费向公众开放。周末有传承人现场演示，需提前在服务台预约。' },
  { id: 'visitInfo', label: '参观信息 · 时间地点', type: 'text', default: '展期：2026/12/01—2027/01/05\n时间：09:00—17:00（周一闭馆）\n地点：成都博物馆 · 三层临展厅' },
  { id: 'footer', label: '全站落款', type: 'text', default: '文化宣传专题展' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
body{background:#f6f3ec;color:#2c2620;
  background-image:radial-gradient(circle at 0% 0%, rgba(166,120,60,.09), transparent 45%),
    radial-gradient(circle at 100% 100%, rgba(60,120,110,.09), transparent 45%);
  background-attachment:fixed}
.site-nav{background:rgba(255,255,255,.82);border-bottom:1px solid #e6ded2}
.site-nav a{color:#6b6155}
.site-nav a:hover{background:rgba(166,118,47,.1);color:#1e1a16}
body:has(#p-home:target) .site-nav a[href="#p-home"],
body:has(#p-1:target) .site-nav a[href="#p-1"],
body:has(#p-2:target) .site-nav a[href="#p-2"],
body:not(:has(.page:target)) .site-nav a[href="#p-home"]{
  background:#a6762f;color:#fffaf0;font-weight:600}
.site{max-width:820px;margin:0 auto;padding:0 22px 72px}
.page{padding-top:48px}
h1{font-family:${SERIF};font-size:clamp(28px,6vw,44px);margin:0 0 14px;letter-spacing:.04em;color:#1e1a16}
h2{font-family:${SERIF};font-size:clamp(23px,4.6vw,32px);margin:0 0 12px;letter-spacing:.04em;color:#1e1a16}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#7d6f5c;margin:0 0 32px}
.body{font-size:16px;line-height:2.05;color:#40392f;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.cover{margin:0 0 36px;border-radius:8px;overflow:hidden;box-shadow:0 22px 50px rgba(60,45,25,.16)}
.gallery{gap:14px}
.gallery-empty{border-color:#dcd2c2;color:#9a8d79}
.kicker{display:inline-flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.3em;color:#a6762f;margin:0 0 16px}
.kicker::before{content:"";width:26px;height:1px;background:#a6762f}
.visit pre{margin:28px 0 0;padding:24px;border-radius:8px;background:#fff;border:1px solid #e6ded2;
  font-family:${SANS};font-size:15px;line-height:2;color:#3a3227;white-space:pre-wrap;
  box-shadow:0 10px 30px rgba(60,45,25,.07)}
footer{margin-top:52px;padding-top:22px;border-top:1px solid #e6ded2;
  text-align:center;font-size:12px;letter-spacing:.24em;color:#9a8d79}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;
  const body = `
${pageNav([
    ['p-home', '展览概览'],
    ['p-1', '展品图库'],
    ['p-2', '参观信息'],
  ])}
<div class="site">

  <section class="page page--home" id="p-home">
    <p class="kicker">${esc(data.siteTitle)}</p>
    <h1>${esc(data.overviewTitle)}</h1>
    <p class="lead">${esc(data.overviewLead)}</p>
    <div class="cover">${imageSlot(data.overviewCover, { alt: '展览主视觉', tone: 'cloud', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.overviewBody)}</div>
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.worksTitle)}</h2>
    <p class="lead">${esc(data.worksIntro)}</p>
    ${imageList(data.worksGallery, { alt: '展品', tone: 'cloud', ratio: '1 / 1', columns: 3 })}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.visitTitle)}</h2>
    <div class="body">${textLines(data.visitBody)}</div>
    <pre>${esc(data.visitInfo)}</pre>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;
  return page({ title: data.siteTitle || '文化展览站', fontStack: SANS, css, body });
}

export default {
  id: 'exhibition-site',
  name: '文化展览站（多页）',
  description: '三个页面可点击切换，展品图库可自由增删，适合做展览与作品集。',
  fields,
  render,
};