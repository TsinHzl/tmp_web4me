import { esc, textLines, imageSlot, page, SANS, SERIF, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'kicker', label: '栏目名', type: 'text', default: '文化专题' },
  { id: 'title', label: '主标题', type: 'text', default: '蜀地非遗 · 手作之美' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '从竹编到蜀绣的技艺传承' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '一根竹篾、一缕丝线，手艺人在重复的动作里把时间织进器物。非遗不是标本，而是仍在生长的生活方式。' },
  { id: 'quote', label: '引语', type: 'text', default: '择一事，终一生。' },
  { id: 'tag1', label: '标签 1', type: 'text', default: '竹编' },
  { id: 'tag2', label: '标签 2', type: 'text', default: '蜀绣' },
  { id: 'tag3', label: '标签 3', type: 'text', default: '漆器' },
  { id: 'footer', label: '落款', type: 'text', default: '文化宣传专题' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:#f8f6f2;color:#26231f;padding:52px 22px 56px;
  background-image:
    radial-gradient(circle at 0% 0%, rgba(166,120,60,.08), transparent 45%),
    radial-gradient(circle at 100% 100%, rgba(60,120,110,.08), transparent 45%);
  background-attachment:fixed}
.wrap{max-width:780px;margin:0 auto}
.kicker{display:inline-flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.3em;
  color:#a6762f;margin:0 0 18px}
.kicker::before{content:"";width:26px;height:1px;background:#a6762f}
h1{font-family:${SERIF};font-size:clamp(27px,6vw,44px);line-height:1.28;margin:0 0 14px;
  letter-spacing:.04em;color:#1e1a16}
.subtitle{font-size:clamp(13px,2.6vw,16px);color:#7d6f5c;letter-spacing:.1em;margin:0 0 32px}
.hero{display:grid;gap:0;margin:0 0 36px;border-radius:8px;overflow:hidden;
  box-shadow:0 22px 50px rgba(60,45,25,.16)}
.body{font-size:16px;line-height:2.05;color:#40392f;margin:0 0 34px;text-align:justify}
.body p{margin:0 0 12px}
blockquote{margin:0 0 34px;padding:26px 28px;border-left:3px solid #a6762f;background:#fff;
  font-family:${SERIF};font-size:clamp(16px,3.2vw,21px);line-height:1.8;color:#3a3227;
  letter-spacing:.08em;box-shadow:0 10px 30px rgba(60,45,25,.07)}
.tags{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 32px}
.tag{padding:7px 16px;border-radius:999px;font-size:13px;color:#5d5344;background:#fff;
  border:1px solid #e6ded2;letter-spacing:.08em}
footer{font-size:12px;letter-spacing:.24em;color:#9a8d79;border-top:1px solid #e6ded2;padding-top:20px}
@media (min-width:720px){.hero{grid-template-columns:1.35fr 1fr;align-items:stretch}}
@media (max-width:520px){.page{padding:38px 16px 44px}blockquote{padding:20px 20px}}
`;
  const body = `
<div class="page">
  <div class="wrap">
    <p class="kicker">${esc(data.kicker)}</p>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="hero">${imageSlot(data.cover, { alt: '文化专题主图', tone: 'cloud', ratio: '16 / 10' })}</div>
    <div class="body">${textLines(data.body)}</div>
    <blockquote>${esc(data.quote)}</blockquote>
    <div class="tags">
      <span class="tag">${esc(data.tag1)}</span>
      <span class="tag">${esc(data.tag2)}</span>
      <span class="tag">${esc(data.tag3)}</span>
    </div>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '文化专题', fontStack: SANS, css, body });
}

export default {
  id: 'culture-generic',
  name: '通用文化专题',
  description: '素雅纸感的文化专题长文页，题材不限，适合各类宣传。',
  fields,
  render,
};