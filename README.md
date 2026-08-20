# Dora Beauties — 多文件项目骨架

从单文件 Worker（7,879 行）拆分为模块化项目。每个页面一个文件，路由、中间件、工具函数各自独立。

## 快速开始

```bash
npm install
npx wrangler dev      # 本地开发
npx wrangler deploy    # 部署
```

## 项目结构

```
dora-beauties/
├── wrangler.jsonc          # Wrangler 配置（Static Assets 绑定）
├── package.json
├── MIGRATION.md            # 迁移步骤（必读）
├── src/
│   ├── index.js            # 入口：fetch handler + 路由分发
│   ├── router.js           # 路由表（路径 → 页面模块）
│   ├── redirects.js        # apex 重定向 / trailing slash / .html 清理
│   ├── lib/
│   │   ├── constants.js    # PAGES, STATIC_FILES, 域名等常量
│   │   └── seo.js          # inject_meta, ORG_LD, JSON-LD 构建
│   ├── middleware/
│   │   └── inject.js       # inject_disclaimer, inject_body
│   ├── pages/              # 每个页面一个文件
│   │   ├── home.js
│   │   ├── about.js
│   │   ├── services.js
│   │   ├── pricing.js
│   │   ├── contact.js
│   │   ├── start.js
│   │   ├── score.js
│   │   └── not-found.js
│   └── templates/
│       └── layout.js       # 共享 header / footer
├── public/                 # 静态资源（由 ASSETS 绑定直接服务）
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   └── img/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
```

## 从原始单文件迁移

详见 `MIGRATION.md`。核心步骤：

1. `npm run download-original` — 下载当前线上 Worker 源码
2. 把每个 `HTML_*` 模板常量剪切到 `src/pages/*.js`
3. 把工具函数移到 `src/lib/` 和 `src/middleware/`
4. 把内联的 CSS/JS 静态内容移到 `public/` 目录
5. `npx wrangler dev` 测试
