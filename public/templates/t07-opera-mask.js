import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SERIF, SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '戏曲脸谱 · 赏析' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '脸上的一台戏' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '红表忠勇，黑表刚直，白表奸诈——颜色先开口，人物才登场。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '脸谱不是化妆，是说明书。观众隔着二十排也能一眼认出这一位是谁。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '12', label: '常见脸谱' },
      { value: '3', label: '大色系' },
      { value: '200+', label: '年舞台史' },
    ],
  },
  {
    id: 'colors',
    label: '脸谱图谱 · 颜色寓意',
    type: 'list',
    default: ['红 · 忠勇', '黑 · 刚直', '白 · 奸诈', '金 · 神佛'],
  },
  { id: 'faceTitle', label: '脸谱图谱 · 标题', type: 'text', default: '脸谱图谱' },
  { id: 'faceIntro', label: '脸谱图谱 · 导语', type: 'text', default: '把收集到的脸谱照片放进来，最多十二张。' },
  { id: 'faceGallery', label: '脸谱图谱 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'playTitle', label: '剧目 · 标题', type: 'text', default: '《霸王别姬》' },
  { id: 'playBody', label: '剧目 · 正文', type: 'text', default: '项羽的脸谱以黑色为底，眼窝勾成寿字形，眉间两点朱红——刚愎与悲凉写在同一个人脸上。' },
  { id: 'footer', label: '全站落款', type: 'text', default: '戏曲社 · 脸谱单元' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#120e0d;color:#efe2cb;font-family:${SANS}}
.site{max-width:880px;margin:0 auto;padding:0 22px 72px;
  background:radial-gradient(circle at 50% -6%, rgba(200,58,42,.2), transparent 58%)}
.site-nav{background:rgba(18,14,13,.86)}
.page{padding-top:48px}
h1{font-family:${SERIF};font-size:clamp(30px,6.4vw,50px);letter-spacing:.16em;margin:0 0 14px;color:#f3dcae}
h2{font-family:${SERIF};font-size:clamp(23px,4.6vw,32px);letter-spacing:.12em;margin:0 0 14px;color:#e8c98d}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#b8a78c;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#d8c8ae;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.mask-row{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:0 0 34px}
.mask-row span{aspect-ratio:1;border-radius:50% 50% 46% 46%;border:2px solid rgba(200,58,42,.6);
  background:radial-gradient(circle at 50% 34%, rgba(243,220,174,.35), rgba(200,58,42,.28) 60%, #1a1413 100%)}
.cover{padding:9px;background:rgba(243,220,174,.06);border:1px solid rgba(200,58,42,.4);margin:0 0 28px}
.play{padding:26px 24px;background:rgba(200,58,42,.08);border-left:3px solid #c83a2a}
.play p{margin:0 0 12px;font-family:${SERIF};font-size:17px;line-height:2.1;color:#e6d3b4}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(200,58,42,.32);
  text-align:center;font-size:12px;letter-spacing:.24em;color:#9c8168}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}.mask-row{gap:8px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '脸谱图谱'], ['p-2', '剧目']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.3em;font-size:12.5px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="mask-row"><span></span><span></span><span></span></div>
    <div class="cover">${imageSlot(data.homeCover, { alt: '脸谱主图', tone: 'red', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.faceTitle)}</h2>
    <p class="lead">${esc(data.faceIntro)}</p>
    ${imageList(data.faceGallery, { alt: '脸谱', tone: 'red', ratio: '1 / 1', columns: 3 })}
    ${textList(data.colors)}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.playTitle)}</h2>
    <div class="play">${textLines(data.playBody)}</div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '戏曲脸谱', fontStack: SANS, css, body });
}

export default {
  id: 'opera-mask',
  name: '戏曲脸谱',
  description: '黑红金三色的暗调舞台风，含脸谱图库与剧目赏析。',
  fields,
  render,
};
