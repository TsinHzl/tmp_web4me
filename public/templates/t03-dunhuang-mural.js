import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SERIF, SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '敦煌壁画 · 数字展廊' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '千年丹青' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '莫高窟的墙壁上，四种颜色讲完了十个世纪的故事。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '自北凉至元代，敦煌的工匠用土红、石青、石绿与金箔，在洞窟中留下四万五千平方米壁画。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '45,000', label: '平方米壁画' },
      { value: '735', label: '现存洞窟' },
      { value: '10', label: '个世纪' },
    ],
  },
  { id: 'muralTitle', label: '壁画长廊 · 标题', type: 'text', default: '壁画长廊' },
  { id: 'muralIntro', label: '壁画长廊 · 导语', type: 'text', default: '按开凿年代排列，图片全部由你上传。' },
  { id: 'muralGallery', label: '壁画长廊 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'muralBody', label: '壁画长廊 · 正文', type: 'text', default: '早期壁画以土红为底，人物粗放；盛唐转向经变画的繁密构图，青绿与金箔开始大量出现。' },
  {
    id: 'periods',
    label: '壁画长廊 · 年代索引',
    type: 'list',
    default: ['北凉 · 第 272 窟', '北魏 · 第 254 窟', '盛唐 · 第 45 窟', '元代 · 第 3 窟'],
  },
  { id: 'storyTitle', label: '故事 · 标题', type: 'text', default: '九色鹿' },
  { id: 'storyBody', label: '故事 · 正文', type: 'text', default: '恒河边的九色鹿救起溺水者，只求他不要说出自己的住处。\n溺水者转身便向国王告密，只为换取赏金。\n故事的最后，背叛者身上长满恶疮——壁画用一整面墙讲完了这个道理。' },
  { id: 'mapTitle', label: '洞窟导览 · 标题', type: 'text', default: '洞窟导览' },
  { id: 'mapGallery', label: '洞窟导览 · 图库', type: 'image-list', default: [], max: 6 },
  { id: 'visitInfo', label: '开放信息', type: 'text', default: '开放时间：08:30—18:00\n预约方式：官网实名预约，每日限流 6000 人' },
  { id: 'footer', label: '全站落款', type: 'text', default: '敦煌研究院 · 数字展廊' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#e9dcc1;color:#3a2c21;font-family:${SANS}}
.site{max-width:880px;margin:0 auto;padding:0 22px 72px;
  background:radial-gradient(circle at 50% -8%, rgba(140,58,37,.16), transparent 62%)}
.site-nav{background:rgba(140,58,37,.92)}
.page{padding-top:48px}
h1{font-family:${SERIF};font-size:clamp(30px,6.4vw,50px);letter-spacing:.16em;margin:0 0 14px;color:#7a2f1c}
h2{font-family:${SERIF};font-size:clamp(23px,4.6vw,32px);letter-spacing:.12em;margin:0 0 14px;color:#8c3a25}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#6a5645;margin:0 0 32px}
.body{font-size:16px;line-height:2.05;color:#4a3a2c;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.caisson{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:30px 0;padding:18px;
  border-radius:10px;background:rgba(255,255,255,.4);border:1px solid rgba(140,58,37,.24)}
.caisson span{aspect-ratio:1;border-radius:50% 50% 4px 4px;
  background:radial-gradient(circle at 50% 30%, rgba(47,95,90,.65), rgba(140,58,37,.45) 70%)}
.cover{margin:0 0 34px;padding:10px;background:rgba(255,255,255,.45);border:1px solid rgba(140,58,37,.22)}
.story{font-family:${SERIF};font-size:17px;line-height:2.2;color:#523f2e;padding:26px 24px;
  border-left:3px solid #8c3a25;background:rgba(255,255,255,.4)}
.story p{margin:0 0 12px}
.visit pre{margin:26px 0 0;padding:22px;border-radius:8px;background:rgba(47,95,90,.1);
  border:1px solid rgba(47,95,90,.28);font-family:${SANS};font-size:15px;line-height:2;color:#3d4f45;white-space:pre-wrap}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(140,58,37,.24);
  text-align:center;font-size:12px;letter-spacing:.24em;color:#8a7460}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}.caisson{padding:12px;gap:6px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '壁画长廊'], ['p-2', '故事'], ['p-3', '导览']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.3em;font-size:12.5px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="caisson"><span></span><span></span><span></span></div>
    <div class="cover">${imageSlot(data.homeCover, { alt: '壁画主图', tone: 'red', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.muralTitle)}</h2>
    <p class="lead">${esc(data.muralIntro)}</p>
    ${imageList(data.muralGallery, { alt: '壁画', tone: 'red', ratio: '4 / 3', columns: 3 })}
    <div class="body">${textLines(data.muralBody)}</div>
    ${textList(data.periods)}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.storyTitle)}</h2>
    <div class="story">${textLines(data.storyBody)}</div>
  </section>

  <section class="page" id="p-3">
    <h2>${esc(data.mapTitle)}</h2>
    ${imageList(data.mapGallery, { alt: '洞窟', tone: 'gold', ratio: '16 / 10', columns: 2 })}
    <div class="visit"><pre>${esc(data.visitInfo)}</pre></div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '敦煌壁画', fontStack: SANS, css, body });
}

export default {
  id: 'dunhuang-mural',
  name: '敦煌壁画',
  description: '土红与石青配色的多页展廊，含壁画图库与洞窟导览。',
  fields,
  render,
};
