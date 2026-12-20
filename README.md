<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logos/logo-dark.svg">
    <img src="public/logos/logo-light.svg" alt="SailCay" width="360">
  </picture>
</p>

# SailCay 开源版

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/caydock/sailcay)

**轻量、纯前台的 B2B 外贸网站模板**，基于 Astro + Tailwind CSS 构建。Fork 后替换示例内容，即可部署一个高速的静态产品目录 + RFQ 落地站。

**中文 | [English](./README.en.md)**

> **范围说明**  
> 本仓库是 **SailCay 开源轻量前台模板**，只提供基础模板样式和静态前台页面，**不包含**询盘持久化、邮件通知、后台管理、MCP、登录认证、数据库、文件上传等后端能力。  
> 想体验完整版（前台 + 后台 + RFQ 收件箱 + 邮件 + MCP + 多主题切换）：**[https://demo.sail.caydock.com/?style=industrial](https://demo.sail.caydock.com/?style=industrial)**  
> 官网：[https://sail.caydock.com](https://sail.caydock.com) · 联系邮箱：[sail@caydock.com](mailto:sail@caydock.com)

## 模板截图

![SailCay 开源版首页](docs/screenshots/home.webp)

| 产品目录 | 产品详情 |
| --- | --- |
| ![产品目录](docs/screenshots/catalog.webp) | ![产品详情](docs/screenshots/product.webp) |

![RFQ 询盘清单](docs/screenshots/inquiry.webp)

> 截图为 SailCay B2B 模板页面示例（含示例数据）；开源版提供同一套基础前台样式。后台、询盘存储、邮件和 MCP 仅包含在 SailCay Pro 完整版中。

## 包含什么

- 工业编辑风响应式基础模板（Astro 组件 + 设计 tokens）
- 首页：Hero、产品预览、工厂实拍、分类、买家评价（示例数据）、博客
- B2B 产品目录：全部产品、产品详情页、分类和合集
- 客户端 RFQ 询盘清单（`localStorage`）以及静态联系 / 询盘演示表单
- 博客、FAQ、公司内容页（`/page/about`、`/page/oem-odm`、`/page/quality`）、隐私政策与服务条款
- SEO：canonical、Open Graph、JSON-LD（Organization / Product / Breadcrumb）、sitemap、robots.txt
- 100% 静态输出——不需要服务器运行时或数据库

## 不包含什么

- 后台管理 / CMS、登录认证、D1 / R2 数据库、文件上传、MCP 服务
- 服务端询盘存储、买家自动回复或销售通知邮件
- 支付或结账
- 多主题样式切换（Pro Demo 支持 `?style=` 切换；本仓库只包含基础样式）

本模板中提交的询盘**不会发送也不会存储**。表单成功页会引导访客前往 SailCay Pro Demo 和官网。

## 快速开始

```bash
npm install
npm run dev       # http://localhost:8100
npm run build     # 静态产物输出到 dist/
npm run preview
```

可选环境变量见 [.env.example](./.env.example)。

## 部署到 Cloudflare

### 方式一：Deploy to Cloudflare 按钮

1. 点击顶部 Deploy to Cloudflare 按钮
2. 授权 GitHub 和 Cloudflare
3. Cloudflare 会在你的账号下复制仓库，并自动创建静态资源 Worker
4. Build command：`npm run build`
5. Deploy command：`npx wrangler deploy`

不需要 D1、R2、KV 或 secrets。也可以手动部署：

```bash
npm run build
npx wrangler deploy
```

如果部署域名不是 `https://sailcay.pages.dev`，构建时设置 `SITE_URL`。

### 方式二：复制中文 Prompt 给 AI Agent 自动部署

可以把下面这段 Prompt 直接粘贴到 **Claude Code、Codex、Cursor、OpenCode、WorkBuddy、CodeBuddy、Trae、Qwen Code、Kimi、DeepSeek** 等可以执行终端命令的 AI Agent：

```text
你是 SailCay 开源模板安装助手。请直接帮我部署，不要让我阅读文档。

先确认我是否有 Cloudflare 账号：
1. 运行 `npx wrangler whoami`。
2. 如果我还没有登录，先问我："你已经有 Cloudflare 账号了吗？"
   - 如果我没有账号：请让我打开 https://dash.cloudflare.com/sign-up 用邮箱注册免费 Cloudflare 账号（Free plan，不需要信用卡），等我完成邮箱验证并回复"注册好了"之后再继续。在我说可以之前不要继续。
   - 如果我有账号：运行 `npx wrangler login`，浏览器打开授权页时提醒我点击 Allow；如果浏览器打不开，改用 `npx wrangler login --device` 并把链接和验证码告诉我。
3. 再次运行 `npx wrangler whoami`，确认登录成功后再继续。

然后执行：
git clone https://github.com/caydock/sailcay.git
cd sailcay
npm install
npm run build
npx wrangler deploy

注意：这是 SailCay 轻量前台模板，不包含询盘存储、邮件、后台、MCP 和数据库能力。
部署完成后告诉我最终访问地址。
```

> 需要完整后端能力（后台收件箱、询盘持久化、邮件通知、MCP、多主题）？请使用 **SailCay Pro**：https://demo.sail.caydock.com/?style=industrial

## 自定义

| 修改内容 | 文件位置 |
| --- | --- |
| 品牌、联系邮箱、站点 URL、公告 | `store.config.ts` |
| 示例产品、分类、合集、FAQ、评价、博客、页面 | `src/data/demo-content.json` |
| 引流链接 / UTM 目标 | `src/config/official.ts` |
| 公共 UI 文案 | `src/i18n/en.ts` |
| 首页区块 | `src/pages/index.astro` |
| 颜色、间距 & tokens | `src/styles/global.css` |
| 图片 / Logo | `public/images/`、`public/logos/` |

示例数据中的人物、公司、评价和产品描述均为**虚构示例内容**，用于真实业务前请替换。

## 协议与署名

代码基于 [MIT License](./LICENSE) 开源。示例照片来自 Pexels（见 [CREDITS.md](./CREDITS.md)）；SailCay 名称、Logo 和品牌素材归 SailCay 所有。

完整后端能力、更多前台样式、商业授权和部署支持：[SailCay 官网](https://sail.caydock.com)。
