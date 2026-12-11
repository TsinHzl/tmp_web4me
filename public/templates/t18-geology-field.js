import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '地理野外实习 · 记录' },
  { id: 'title', label: '主标题', type: 'text', default: '岩层是一本倒写的书' },
  { id: 'site', label: '剖面位置', type: 'text', default: '北山公路 3.2 公里处 · 路堑剖面' },
  { id: 'cover', label: '剖面图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '最下面的砂岩最早沉积，越往上年代越新。中间那层灰岩里能找到海百合茎，说明这里曾经是浅海。' },
  {
    id: 'layers',
    label: '分层记录',
    type: 'list',
    default: ['④ 黄土 · 厚约 2.1m · 未固结', '③ 砂岩 · 厚约 4.5m · 交错层理',
      '② 灰岩 · 厚约 3.0m · 含海百合化石', '① 页岩 · 厚约 1.8m · 水平层理'],
  },
  { id: 'tools', label: '使用工具', type: 'text', default: '地质锤、罗盘、放大镜、盐酸瓶、记录本' },
  { id: 'footer', label: '落款', type: 'text', default: '地理组 · 野外实习记录' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.field{min-height:100vh;background:#efe6d6;color:#33291c;padding:64px 24px 60px;
  background-image:repeating-linear-gradient(0deg, rgba(120,86,44,.06) 0 2px, transparent 2px 26px)}
.wrap{max-width:740px;margin:0 auto;padding:38px 34px 32px;background:#faf5ea;
  border:1px solid rgba(120,86,44,.28);box-shadow:0 18px 42px rgba(90,64,32,.14)}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#9a6f3a;margin:0 0 16px}
h1{font-size:clamp(28px,6.2vw,46px);font-weight:700;line-height:1.24;margin:0 0 12px;color:#43301a}
.site{display:inline-block;padding:7px 14px;border:1px dashed rgba(120,86,44,.5);border-radius:4px;
  font-size:13px;letter-spacing:.12em;color:#7d5a30;margin:0 0 26px}
.strata{margin:0 0 28px;border-radius:6px;overflow:hidden;border:1px solid rgba(120,86,44,.3)}
.strata div{height:22px;display:flex;align-items:center;padding-left:12px;font-size:11px;letter-spacing:.2em;color:rgba(40,30,16,.62)}
.strata div:nth-child(1){background:#d9c08a}
.strata div:nth-child(2){background:#c8a05e}
.strata div:nth-child(3){background:#9c8a70}
.strata div:nth-child(4){background:#6f6152;color:rgba(255,255,255,.72)}
.cover{padding:8px;background:#fff;border:1px solid rgba(120,86,44,.24);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#3f3020;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.layers{margin:26px 0 0;padding:18px 20px;background:#f3ebdb;border-left:3px solid #9a6f3a}
.layers-list{margin:0;gap:6px}
.layers-list li{font-size:13.5px;line-height:2.05;color:#4b3a26}
.tools{margin:20px 0 0;font-size:13.5px;letter-spacing:.06em;color:#7d5a30}
footer{margin-top:28px;padding-top:16px;border-top:1px solid rgba(120,86,44,.24);
  font-size:12px;letter-spacing:.24em;color:#8a6a44}
@media (max-width:640px){.wrap{padding:26px 18px 22px}}
`;

  const body = `
<div class="field"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="site">${esc(data.site)}</p>
  <div class="strata"><div>④</div><div>③</div><div>②</div><div>①</div></div>
  <div class="cover">${imageSlot(data.cover, { alt: '地质剖面', tone: 'gold', ratio: '16 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="layers">${textList(data.layers, { className: 'layers-list' })}</div>
  <p class="tools">${esc(data.tools)}</p>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '地质考察', fontStack: SANS, css, body });
}

export default {
  id: 'geology-field',
  name: '地质考察',
  description: '岩层土黄条纹与野外记录纸质感，适合地理考察与自然观察笔记。',
  fields,
  render,
};
