import {
  esc, textLines, imageSlot, imageList, pageNav, quoteBlock, page,
  SERIF, SANS, IMAGE_CSS, PAGE_CSS, QUOTE_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '毕业季 · 三年而已' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '三年而已' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '最后一节课的铃声，和第一节课是同一段。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '我们把这三年的照片都放在这里。谁都可以传，谁都可以下载。' },
  { id: 'memoryTitle', label: '照片墙 · 标题', type: 'text', default: '照片墙' },
  { id: 'memoryIntro', label: '照片墙 · 导语', type: 'text', default: '按拍摄时间排列，最多十二张。' },
  { id: 'memoryGallery', label: '照片墙 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'wordsTitle', label: '留言 · 标题', type: 'text', default: '最后一句' },
  {
    id: 'words',
    label: '留言',
    type: 'quote',
    default: { text: '愿你走出半生，归来仍是少年。', cite: '高二（4）班全体' },
  },
  { id: 'footer', label: '全站落款', type: 'text', default: '2025 届 · 毕业纪念' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${QUOTE_CSS}
body{background:#141210;color:#f0e6d2;font-family:${SANS}}
.site{max-width:880px;margin:0 auto;padding:0 22px 72px;
  background:radial-gradient(circle at 50% -6%, rgba(230,180,110,.16), transparent 58%)}
.site-nav{background:rgba(20,18,16,.88)}
.page{padding-top:48px}
h1{font-family:${SERIF};font-size:clamp(32px,7vw,54px);letter-spacing:.18em;margin:0 0 14px;color:#f6e8c8}
h2{font-family:${SERIF};font-size:clamp(22px,4.4vw,32px);letter-spacing:.12em;margin:0 0 14px;color:#efd9ae}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#b6a686;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#d8c8a8;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.film{position:relative;padding:16px 0;margin:0 0 30px;background:#1c1916;
  border-top:6px dotted rgba(240,230,210,.35);border-bottom:6px dotted rgba(240,230,210,.35)}
.film::before,.film::after{content:"";position:absolute;top:0;bottom:0;width:14px;
  background:repeating-linear-gradient(180deg, transparent 0 8px, rgba(240,230,210,.28) 8px 16px)}
.film::before{left:0}
.film::after{right:0}
.film .inner{padding:0 22px}
.cover{padding:0 22px;margin:0 0 28px}
.words{padding:0}
.words-quote{margin:0;padding:22px 24px;border-left:3px solid rgba(230,180,110,.6);
  background:rgba(230,180,110,.07)}
.words-quote blockquote p{margin:0 0 8px;font-family:${SERIF};font-size:17px;line-height:2.1;color:#f0dfbe}
.words-quote figcaption{color:#c9ab7c}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(230,180,110,.24);
  text-align:center;font-size:12px;letter-spacing:.26em;color:#a08d6c}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '照片墙'], ['p-2', '留言']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.3em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="film"><div class="inner">${imageSlot(data.homeCover, { alt: '毕业合影', tone: 'gold', ratio: '21 / 10' })}</div></div>
    <div class="body">${textLines(data.homeBody)}</div>
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.memoryTitle)}</h2>
    <p class="lead">${esc(data.memoryIntro)}</p>
    ${imageList(data.memoryGallery, { alt: '毕业照片', tone: 'gold', ratio: '4 / 3', columns: 3 })}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.wordsTitle)}</h2>
    <div class="words">${quoteBlock(data.words, { className: 'words-quote' })}</div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '毕业季', fontStack: SANS, css, body });
}

export default {
  id: 'graduation-season',
  name: '毕业季',
  description: '胶片暖黄与齿孔边框的多页纪念站，含照片墙与留言页。',
  fields,
  render,
};
