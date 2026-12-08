const ACCEPTED = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const MAX_EDGE = 1600;
const JPEG_QUALITY = 0.85;

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('读取文件失败'));
    reader.readAsDataURL(file);
  });
}

function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('图片格式无法解析'));
    image.src = dataUrl;
  });
}

/** 采样像素，判断是否含真正的透明区域。 */
function hasAlpha(image) {
  const probe = document.createElement('canvas');
  // 采样尺寸必须是正整数，否则 getImageData 会因非整数宽高报错。
  const sourceWidth = image.naturalWidth ?? image.width;
  const sourceHeight = image.naturalHeight ?? image.height;
  const sampleWidth = Math.max(1, Math.min(64, Math.floor(sourceWidth)));
  const sampleHeight = Math.max(1, Math.min(64, Math.floor(sourceHeight)));
  probe.width = sampleWidth;
  probe.height = sampleHeight;
  const ctx = probe.getContext('2d', { willReadFrequently: true });
  if (!ctx) return false;
  ctx.drawImage(image, 0, 0, sampleWidth, sampleHeight);
  let pixels;
  try {
    pixels = ctx.getImageData(0, 0, sampleWidth, sampleHeight).data;
  } catch {
    // 读取被浏览器拒绝时保守地当作不含透明通道。
    return false;
  }
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] < 255) return true;
  }
  return false;
}

/**
 * 读取本地图片并规整为适合内嵌的 data URL：
 * - 非图片直接报错，交由界面提示
 * - 最长边超过 1600 像素时等比缩小
 * - 含透明像素编码 PNG，否则编码 JPEG（体积更小），两者都不损失肉眼观感
 */
export async function compressImage(file) {
  if (!ACCEPTED.has(file.type)) {
    throw new Error('请选择 PNG、JPEG、WebP 或 GIF 格式的图片');
  }

  const dataUrl = await readFile(file);
  const source = await loadImage(dataUrl);

  const longest = Math.max(source.naturalWidth, source.naturalHeight);
  if (longest === 0) {
    throw new Error('图片尺寸无效');
  }

  const scale = longest > MAX_EDGE ? MAX_EDGE / longest : 1;
  const targetWidth = Math.max(1, Math.round(source.naturalWidth * scale));
  const targetHeight = Math.max(1, Math.round(source.naturalHeight * scale));

  const work = document.createElement('canvas');
  work.width = targetWidth;
  work.height = targetHeight;
  const ctx = work.getContext('2d');
  if (!ctx) throw new Error('浏览器不支持图片处理');
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

  const transparent = hasAlpha(work);
  return transparent
    ? work.toDataURL('image/png')
    : work.toDataURL('image/jpeg', JPEG_QUALITY);
}