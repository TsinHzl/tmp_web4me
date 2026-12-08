const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;

export function sanitizeField(value, maxChars) {
  if (typeof value !== 'string') return { ok: false, reason: '必须是字符串' };
  const cleaned = value.replace(CONTROL_CHARS, '').trim();
  if (cleaned.length === 0) return { ok: false, reason: '不能为空' };
  if (cleaned.length > maxChars) return { ok: false, reason: `不能超过 ${maxChars} 个字符` };
  return { ok: true, value: cleaned };
}

export function validateSubmission(body, { templates, maxFieldChars, maxHtmlBytes }) {
  if (!body || typeof body !== 'object') {
    return { ok: false, status: 400, reason: '请求体必须是 JSON 对象' };
  }

  const name = sanitizeField(body.name, maxFieldChars);
  if (!name.ok) return { ok: false, status: 400, reason: `姓名${name.reason}` };

  const className = sanitizeField(body.className, maxFieldChars);
  if (!className.ok) return { ok: false, status: 400, reason: `班级${className.reason}` };

  if (typeof body.templateId !== 'string' || !templates.has(body.templateId)) {
    return { ok: false, status: 400, reason: '模板标识不存在' };
  }

  if (typeof body.html !== 'string' || body.html.length === 0) {
    return { ok: false, status: 413, reason: '作品内容缺失或体积超出上限' };
  }
  if (Buffer.byteLength(body.html, 'utf8') > maxHtmlBytes) {
    return { ok: false, status: 413, reason: '作品体积超出上限' };
  }

  return {
    ok: true,
    value: {
      name: name.value,
      className: className.value,
      templateId: body.templateId,
      templateName: templates.get(body.templateId)?.name ?? body.templateId,
      html: body.html,
    },
  };
}

/**
 * 读取请求体。超出上限后继续排空数据但不累积，待请求结束后以 413 拒绝，
 * 这样客户端能收到明确状态码而不是连接被重置。
 */
export function readBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let overflow = false;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        overflow = true;
        chunks.length = 0;
        return;
      }
      if (!overflow) chunks.push(chunk);
    });
    req.on('end', () => {
      if (overflow) {
        reject(Object.assign(new Error('请求体超出上限'), { status: 413 }));
        return;
      }
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
    req.on('error', reject);
  });
}