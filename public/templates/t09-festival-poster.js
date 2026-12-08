import { esc, textLines, imageSlot, page, SERIF, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'occasion', label: '节日名称', type: 'text', default: '元宵' },
  { id: 'title', label: '主标语', type: 'text', default: '灯火万家 团圆此时' },
  { id: 'subtitle', label: '副标语', type: 'text', default: '上元良宵 · 共赏华灯' },
  { id: 'cover', label: '主视觉', type: 'image', default: '' },
  { id: 'body', label: '祝福语', type: 'text', default: '愿灯火照亮归途，愿团圆常在人间。' },
  { id: 'footer', label: '落款', type: 'text', default: '文化宣传 · 恭贺佳节' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;position:relative;overflow:hidden;padding:64px 24px 56px;
  background:
    radial-gradient(circle at 50% 0%, rgba(255,214,140,.22), transparent 55%),
    linear-gradient(180deg,#5c0f0c 0%,#8e1f16 45%,#4a0a08 100%);color:#ffe9c9}
.lantern{position:absolute;top:-10px;width:54px;height:70px;border-radius:50% 50% 46% 46%;
  background:radial-gradient(circle at 40% 30%, #ffdca0, #e0492c 60%, #a11d10);
  box-shadow:0 0 40px rgba(255,140,80,.55);opacity:.8}
.lantern::before{content:"";position:absolute;left:50%;top:-18px;width:1px;height:18px;
  background:rgba(255,215,150,.5);transform:translateX(-50%)}
.lantern::after{content:"";position:absolute;left:50%;bottom:-20px;width:2px;height:20px;
  background:linear-gradient(180deg,rgba(255,215,150,.8),transparent);transform:translateX(-50%)}
.l1{left:7%}.l2{right:9%;width:44px;height:58px;opacity:.6}.l3{left:22%;width:34px;height:46px;opacity:.45}
.wrap{position:relative;max-width:720px;margin:0 auto;text-align:center}
.occasion{display:inline-block;font-family:${SERIF};font-size:15px;letter-spacing:.5em;padding:8px 22px 8px 28px;
  color:#ffd9a0;border-top:1px solid rgba(255,215,150,.45);border-bottom:1px solid rgba(255,215,150,.45);
  margin:0 0 24px}
h1{font-family:${SERIF};font-size:clamp(30px,7.6vw,58px);margin:0;line-height:1.3;letter-spacing:.1em;
  color:#fff2d6;text-shadow:0 0 40px rgba(255,190,120,.5), 0 4px 24px rgba(0,0,0,.4)}
.subtitle{margin:18px 0 34px;font-size:clamp(12px,2.5vw,15px);letter-spacing:.34em;color:#f0b98c}
.cover{max-width:560px;margin:0 auto 34px;border-radius:6px;overflow:hidden;
  box-shadow:0 24px 60px rgba(0,0,0,.45), 0 0 0 1px rgba(255,215,150,.25)}
.blessing{font-family:${SERIF};font-size:clamp(15px,3vw,19px);line-height:2;letter-spacing:.12em;
  color:#ffe1bd;max-width:520px;margin:0 auto 40px}
.blessing p{margin:0 0 6px}
.seal{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;
  border:1.5px solid rgba(255,215,150,.6);border-radius:6px;color:#ffd9a0;font-family:${SERIF};
  font-size:13px;letter-spacing:.1em;line-height:1.3;margin:0 auto 22px}
footer{font-size:12px;letter-spacing:.28em;color:#e0a483}
@media (max-width:560px){.page{padding:52px 18px 44px}.l1{left:2%}.l2{right:3%}.l3{display:none}}
`;
  const body = `
<div class="page">
  <div class="lantern l1"></div><div class="lantern l2"></div><div class="lantern l3"></div>
  <div class="wrap">
    <div class="occasion">${esc(data.occasion)}</div>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover">${imageSlot(data.cover, { alt: '节日主视觉', tone: 'red', ratio: '16 / 10' })}</div>
    <div class="blessing">${textLines(data.body)}</div>
    <div class="seal">佳节<br>安康</div>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '节庆海报', fontStack: SERIF, css, body });
}

export default {
  id: 'festival-poster',
  name: '节庆祝福海报',
  description: '中国红灯笼意象的节庆海报，适合节日祝福与民俗宣传。',
  fields,
  render,
};