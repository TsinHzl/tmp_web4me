import { esc, textLines, imageSlot, imageList, pageNav, page, SANS, IMAGE_CSS, PAGE_CSS } from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '深空探测 · 任务档案' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '向火卫一' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '一次发射窗口，只留给我们 21 天。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '探测器将在火星轨道停留 14 个月，采集火卫一表面样本后返回地球。' },
  { id: 'timelineTitle', label: '任务节点 · 标题', type: 'text', default: '任务时间线' },
  { id: 't1', label: '节点 1', type: 'text', default: 'T+0　发射，进入地球停泊轨道' },
  { id: 't2', label: '节点 2', type: 'text', default: 'T+72h　地火转移轨道点火' },
  { id: 't3', label: '节点 3', type: 'text', default: 'T+218d　火星近拱点制动' },
  { id: 't4', label: '节点 4', type: 'text', default: 'T+402d　火卫一表面采样' },
  { id: 'galleryTitle', label: '任务影像 · 标题', type: 'text', default: '任务影像' },
  { id: 'gallery', label: '任务影像 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'footer', label: '全站落款', type: 'text', default: '航天社 · 深空探测小组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
body{background:#070a12;color:#dfe4ee;font-family:${SANS}}
.site{max-width:900px;margin:0 auto;padding:0 22px 72px;
  background-image:linear-gradient(rgba(120,150,210,.06) 1px, transparent 1px),
  linear-gradient(90deg, rgba(120,150,210,.06) 1px, transparent 1px);
  background-size:48px 48px}
.site-nav{background:rgba(7,10,18,.88)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.6vw,52px);font-weight:700;letter-spacing:.04em;margin:0 0 14px;color:#eef2fa}
h2{font-size:clamp(22px,4.4vw,30px);font-weight:600;margin:0 0 14px;color:#c9d6ee}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#8e9dbb;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#b6c2da;text-align:justify}
.body p{margin:0 0 14px}
.thruster{height:4px;margin:0 0 34px;background:linear-gradient(90deg,#ff7a1a,rgba(255,122,26,0));
  box-shadow:0 0 18px rgba(255,122,26,.6)}
.cover{padding:9px;background:rgba(120,150,210,.07);border:1px solid rgba(120,150,210,.24);margin:0 0 28px}
.orbits{position:relative;height:150px;margin:0 0 30px;border-radius:10px;
  border:1px solid rgba(120,150,210,.2);overflow:hidden;
  background:radial-gradient(circle at 50% 120%, rgba(255,122,26,.22), transparent 60%)}
.orbits span{position:absolute;left:50%;top:60%;transform:translate(-50%,-50%);
  border:1px solid rgba(140,170,220,.28);border-radius:50%}
.orbits span:nth-child(1){width:110px;height:110px}
.orbits span:nth-child(2){width:200px;height:200px}
.orbits span:nth-child(3){width:290px;height:290px}
.timeline{margin:6px 0 0;padding-left:22px;border-left:1px solid rgba(255,122,26,.45)}
.timeline p{position:relative;margin:0 0 18px;padding-left:6px;font-size:15px;line-height:1.9;color:#c3cee4}
.timeline p::before{content:"";position:absolute;left:-29px;top:9px;width:7px;height:7px;border-radius:50%;
  background:#ff7a1a;box-shadow:0 0 10px rgba(255,122,26,.8)}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(120,150,210,.2);
  text-align:center;font-size:12px;letter-spacing:.24em;color:#77869f}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}.orbits{height:120px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '任务节点'], ['p-2', '任务影像']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.3em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="thruster"></div>
    <div class="orbits"><span></span><span></span><span></span></div>
    <div class="cover">${imageSlot(data.homeCover, { alt: '探测器', tone: 'ink', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.timelineTitle)}</h2>
    <div class="timeline">
      <p>${esc(data.t1)}</p>
      <p>${esc(data.t2)}</p>
      <p>${esc(data.t3)}</p>
      <p>${esc(data.t4)}</p>
    </div>
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.galleryTitle)}</h2>
    ${imageList(data.gallery, { alt: '任务影像', tone: 'ink', ratio: '16 / 10', columns: 3 })}
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '航天探测', fontStack: SANS, css, body });
}

export default {
  id: 'space-mission',
  name: '航天探测',
  description: '深空网格与橙色推进光的多页档案，含任务时间线与影像库。',
  fields,
  render,
};
