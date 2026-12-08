# 项目上下文

## 技术栈

- 前端：原生 HTML + CSS + JavaScript（ES2020，无构建步骤），模板以独立静态资源形式提供
- 后端：Node.js 22+（ESM），仅用 Node 标准库 `http` + 少量无框架实现，零外部运行时依赖
- 数据：无数据库；作品以单个自包含 HTML 文件导出（图片 base64 内嵌），服务端只做静态托管与作品收集
- 部署：Ubuntu + Nginx 反向代理 → Node 服务（systemd 常驻），资产由 Node 直接托管

## 架构约定

- 前端分三层：`templates/`（10 个模板的 HTML/CSS 定义与占位字段 schema）、`editor/`（模板选择、图片替换、文字编辑、预览、导出）、`assets/`（默认装饰图）
- 模板统一数据模型：每个模板声明 `fields`（字段 id、类型 text/image、显示名、默认值），编辑器按 schema 渲染表单，导出渲染时用数据回填模板
- 导出纯客户端完成：`FileReader` 读本地图片 → base64 → 注入导出 HTML，避免服务端存储学生图片
- 后端职责最小化：静态资源托管 + 作品提交 API（`POST /api/submissions` 保存导出 HTML）+ 教师查看页
- 后端写入落盘到 `data/submissions/`，文件名使用服务端生成的 UUID，不信任客户端文件名

## 目录结构

```
server/            Node 服务入口、路由、静态托管
public/            浏览器端资源
public/templates/  10 个模板（含 schema）
public/editor/     编辑器逻辑
public/assets/     模板默认装饰图
data/submissions/  学生提交的作品（运行时生成，不入库）
deploy/            Ubuntu 部署脚本、Nginx 配置、systemd unit
openspec/          OpenSpec 规范
```

## 开发约定

- 无构建链：所有前端资源浏览器可直接加载，本地用 `node server/index.js` 启动
- 无第三方 npm 依赖；如确需依赖必须先说明理由并在 proposal 中评审
- 代码风格：文件名 kebab-case，JS 使用 ESM，常量集中声明，禁止硬编码端口/路径（读环境变量）
- 测试：模板渲染与导出核心逻辑需可被脚本化验证；次要 UI 不写测试
- 提交前必须通过 `node --check` 语法检查与服务启动冒烟测试
- 分支：`feature/<change-name>`