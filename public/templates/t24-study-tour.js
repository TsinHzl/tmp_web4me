import { esc, textLines, imageSlot, imageList, pageNav, page, SANS, IMAGE_CSS, PAGE_CSS } from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '研学行程 · 三天两夜' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '沿着一条河走' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '从上游的水库走到下游的旧码头，一百二十公里。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '这次研学的主题是水系与聚落：为什么人在河边定居，又为什么离开。' },
  { id: 'routeTitle', label: '行程 · 标题', type: 'text', default: '三天路线' },
  { id: 'd1', label: '第一天', type: 'text', default: 'Day 1　水库大坝 → 灌渠 → 宿营地' },
  { id: 'd2', label: '第二天', type: 'text', default: 'Day 2　中游湿地 → 古渡口 → 老镇考察' },
  { id: 'd3', label: '第三天', type: 'text', default: 'Day 3　旧码头 → 水质取样 → 返程' },
  { id: 'galleryTitle', label: '沿途影像 · 标题', type: 'text', default: '沿途影像' },
  { id: 'gallery', label: '沿途影像 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'notes', label: '注意事项', type: 'text', default: '全程徒步约 18 公里，需自备雨具与两天饮水。\n夜间禁止单独离营。' },
  { id: 'footer', label: '全站落款', type: 'text', default: '地理组 · 研学课程' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
body{background:#eef2ec;color:#1d2a26;font-family:${SANS}}
.site{max-width:900px;margin:0 auto;padding:0 22px 72px;
  background-image:repeating-radial-gradient(circle at 18% 12%, rgba(60,120,100,.07) 0 1px,
  transparent 1px 26px)}
.site-nav{background:rgba(29,42,38,.9)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.6vw,50px);font-weight:700;letter-spacing:.02em;margin:0 0 14px;color:#173c33}
h2{font-size:clamp(22px,4.4vw,30px);font-weight:700;margin:0 0 14px;color:#1d4a3f}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#4d6b62;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#2c4640;text-align:justify}
.body p{margin:0 0 14px}
.route{margin:0 0 30px;padding:0;list-style:none;border-left:2px solid rgba(29,74,63,.35)}
.route li{position:relative;padding:0 0 20px 22px;font-size:15px;line-height:1.9;color:#2f4b44}
.route li::before{content:"";position:absolute;left:-6px;top:8px;width:10px;height:10px;
  border-radius:50%;background:#2f6f5a;box-shadow:0 0 0 4px rgba(47,111,90,.16)}
.cover{padding:9px;background:#fff;border:1px solid rgba(29,74,63,.2);margin:0 0 28px}
.notes{margin:26px 0 0;padding:20px 22px;background:rgba(47,111,90,.08);border-radius:8px;
  border:1px solid rgba(47,111,90,.24)}
.notes pre{margin:0;font-family:${SANS};font-size:14px;line-height:2.05;color:#2f4b44;white-space:pre-wrap}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(29,74,63,.2);
  text-align:center;font-size:12px;letter-spacing:.22em;color:#5d7c73}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '行程'], ['p-2', '影像']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.28em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="cover">${imageSlot(data.homeCover, { alt: '研学沿途', tone: 'jade', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.routeTitle)}</h2>
    <ul class="route">
      <li>${esc(data.d1)}</li>
      <li>${esc(data.d2)}</li>
      <li>${esc(data.d3)}</li>
    </ul>
    <div class="notes"><pre>${esc(data.notes)}</pre></div>
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.galleryTitle)}</h2>
    ${imageList(data.gallery, { alt: '沿途', tone: 'jade', ratio: '4 / 3', columns: 3 })}
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '研学行程', fontStack: SANS, css, body });
}

export default {
  id: 'study-tour',
  name: '研学行程',
  description: '等高线纸纹与路线节点，适合研学、社会实践与行程发布。',
  fields,
  render,
};
