# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目

课堂用「文化宣传网页模板工具」：学生选模板 → 换图换字 → 导出单个自包含 HTML（图片 base64 内嵌）→ 可选提交给老师；教师后台集中查看/下载。50 个模板（38 单页 + 12 多页，多页含 `image-list` 图库）。

硬约束：**零 npm 依赖、无构建步骤**。后端只用 Node 标准库（`http`/`fs`/`crypto`），前端原生 ESM + CSS。引入依赖或构建链属架构变更，需先评审。

## 常用命令

```bash
# 本地启动（缺 ADMIN_PASSWORD / SESSION_SECRET 会打印原因并 exit 1）
ADMIN_PASSWORD=dev SESSION_SECRET=dev-secret node server/index.js
# 学生入口 http://127.0.0.1:8888/   教师后台 http://127.0.0.1:8888/admin.html

node scripts/check-templates.js    # 等价 npm run check，唯一的自动化验证
node --check server/index.js       # ESM 语法检查
sudo ./start.sh                    # Debian/Ubuntu 一键部署（幂等，不覆盖 data/ 与已生成的 env）
sudo journalctl -u template-studio -f
```

无测试框架、无 lint、无 CI。验证方式：`check-templates.js` + 启动冒烟（`curl /api/templates`、`/` 与 `/admin.html` 返回 200）+ 必要的浏览器手工核对。

## 架构

单进程 Node 服务：`server/index.js` 用 `${method} ${pathname}` 字符串匹配路由，未命中且为 GET/HEAD 时回落 `static.js` 静态托管（命中目录自动补 `index.html`）。API：`GET /api/templates`、`POST /api/login | /api/logout`、`POST /api/submissions`（公开）、`GET /api/submissions[/:id]`（需会话）。

### 模板契约：同一份代码跑在两个运行时（最易踩坑）

`public/templates/*.js` 同时被两处导入：

- 浏览器：直接作 ES module 加载（编辑页 `import { findTemplate } from '/templates/registry.js'`）
- Node：`server/templates.js` 用 `pathToFileURL` 动态 import，启动即校验契约，并为 `/api/templates` 的 `thumb` 用默认值 render 出完整文档

所以模板模块和 `shared.js` **顶层禁止访问 DOM**，模块内相对导入只写 `./shared.js`。每个模板 `export default { id, name, description, fields, render }`：

- `fields` 元素为 `{id, label, type, default, max?, options?}`，`type ∈ text | image | image-list | list | stats | quote | theme`
  - `image-list` / `list`：`default` 是字符串数组（图库 `max` 默认 12）
  - `stats`：`{value,label}[]`；`quote`：`{text,cite}`；`theme`：字符串，必须取自 `options[].value`（至少两项，值只能是 `[a-z0-9-]`）
- `render(data)` 必须返回 `<!DOCTYPE html>` 开头的完整文档，统一经 `shared.js` 的 `page({title, fontStack, css, body})`
- 渲染复用 `esc / textLines / imageSlot / imageList / textList / statGrid / quoteBlock / themeClass / pageNav`，配套 CSS 常量 `IMAGE_CSS / PAGE_CSS / LIST_CSS / STAT_CSS / QUOTE_CSS`；图片槽位无图时用纯 CSS 占位纹理，与有图时同尺寸（导出不跳动）
- 编辑器按类型分派控件（`editor.js` 的 `buildListField / buildStatsField / buildThemeField / buildQuoteField`），默认值克隆与校验在 `server/templates.js`；新增字段类型必须同时更新这两处与 `check-templates.js`

新增模板 = 新建 `tNN-*.js` + 在 `registry.js` 数组追加。**`scripts/check-templates.js` 硬编码断言模板数为 50**，README 里同处数字也要同步改；它还逐字段断言「换值后必须出现在渲染结果里」，避免声明了却不渲染的字段。

多页模板：`pageNav([['p-home', '首页'], ...])` + 若干 `<section class="page" id="p-...">`，必须有 `p-home`；切页纯 CSS `:target` / `body:has(...)`，不写 JS；check 脚本校验 nav 的 href 与 section id 一一对应。

### 编辑器与预览

`editor.html?t=<templateId>` → `editor/editor.js` 按 schema 生成表单，状态在内存 `state.data`，输入防抖 120ms 后整份重新 render。预览与首页缩略图都用 **blob URL** 塞进 iframe，不要改回 `srcdoc`：`srcdoc` 下多页模板的 `:target` / `:has()` 失效，且锚点会把 iframe 导航到父页地址。编辑器预览 iframe 为 `sandbox="allow-same-origin"`、首页缩略为 `sandbox=""`，模板本身不需要脚本，别放开。图片在 `editor/image.js` 用 canvas 压到最长边 1600px，含透明像素编 PNG，否则 JPEG 0.85。

### 提交与存储

`validate.js` 校验姓名/班级（≤40 字符、去控制符）与作品 HTML（≤8MB；请求体上限 9MB）。`store.js` 写 `data/submissions/<uuid>.html` + `index.json`，索引更新走「临时文件 + rename」并由单条 promise 队列串行化——**只支持单进程**，多实例会互相覆盖索引。无热加载：清理提交需删 html、改 `index.json`、再重启。

后台鉴权：单条共享口令 + HMAC-SHA256 签名 Cookie `ts_session`（HttpOnly / SameSite=Lax / 12h），`timingSafeEqual` 比对；失败限速 5 次 / 60 秒，状态在进程内 Map（重启即清空）。作品读取带 `Content-Security-Policy: sandbox allow-scripts`，默认 `Content-Disposition: attachment`，`?inline=1` 供后台预览；学生填写内容在后台一律 `textContent` 写入。

## 必须保持的不变量

- 模板默认状态不得含真实图片、不得引用 `http(s)://` 外部资源（check 脚本强制），导出文件断网可用
- 端口 8888 绑在三处：`deploy/nginx.conf`、`start.sh`（会把 env 中 PORT 校正回 8888）、`server/config.js` 默认值——改端口需同步
- `/templates/`、`/assets/` 必须保持 `expires -1` / `Cache-Control: no-cache`：模板是 ES 模块，浏览器拿旧缓存会导致模块图加载失败（历史 bug，commit 5646024）
- Nginx `client_max_body_size 10m` 与服务的 9MB 上限配套，需一起改
- 口令与会话密钥只从环境变量读，不得写死
- `data/`、`.claude/`、`.playwright-mcp/` 已 gitignore，不提交；`start.sh` 的 rsync 同样排除

已知边界（不是待修 bug）：单口令不区分教师；HTTPS 由网关终止；学生提交后不可在线回改。

## OpenSpec

`openspec/` 走 spec-driven：`openspec/specs/<capability>/spec.md` 记录已交付能力，新变更放 `openspec/changes/<name>/`（proposal / design / tasks / specs），完成后归档进 `openspec/changes/archive/<YYYY-MM-DD>-<name>/`。文档用中文；每条 Requirement 必须带可验证的 Scenario（规则见 `openspec/config.yaml`）。`openspec/specs/template-studio/spec.md` 仍写「10 个模板」，是历史文本漂移，改动相关能力时顺手对齐。
