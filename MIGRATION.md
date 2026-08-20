# 迁移指南：单文件 → 多文件

## 背景

原始 Worker `dora-beauties` 是一个 7,879 行、~550KB 的单文件 `index.js`，包含 32 个 `HTML_*` 模板常量和 31 个函数。本骨架将其拆分为模块化项目。

## 第 0 步：下载原始源码

```bash
npm install
npm run download-original
# → 生成 original-index.js（当前线上完整源码）
```

> 如果 `wrangler download` 不可用，可从 Dashboard 复制：
> Workers & Pages → dora-beauties → Quick edit → 全选复制

## 第 1 步：迁移页面模板

打开 `original-index.js`，找到所有 `const HTML_XXX = \`...\`` 常量。

对每个模板：
1. 在 `src/pages/` 下创建对应文件（如 `HTML_HOME` → `src/pages/home.js`）
2. 把模板字符串剪切过去
3. 导出为函数或字符串：

```js
// src/pages/home.js
export function renderHome() {
  return `<!doctype html>...`;  // 原始 HTML_HOME 内容
}
```

### 已知页面路由（从原始代码提取）

| 路径 | 模板常量 | 目标文件 |
|------|----------|----------|
| `/` | `HTML_HOME` | `src/pages/home.js` |
| `/about` | `HTML_ABOUT` | `src/pages/about.js` |
| `/services` | `HTML_SERVICES` | `src/pages/services.js` |
| `/pricing` | `HTML_PRICING` | `src/pages/pricing.js` |
| `/contact` | `HTML_CONTACT` | `src/pages/contact.js` |
| `/start` | `HTML_START` | `src/pages/start.js` |
| `/score` | `HTML_SCORE` | `src/pages/score.js` |
| `/glossary` | `HTML_GLOSSARY` | `src/pages/glossary.js` |
| `/corrections` | `HTML_CORRECTIONS` | `src/pages/corrections.js` |
| `/en` | `HTML_EN` | `src/pages/en.js` |
| `/disclosure` | `HTML_DISCLOSURE` | `src/pages/disclosure.js` |
| `/newsletter` | `HTML_NEWSLETTER` | `src/pages/newsletter.js` |
| `/reviewers` | `HTML_REVIEWERS` | `src/pages/reviewers.js` |
| `/accessibility` | `HTML_ACCESSIBILITY` | `src/pages/accessibility.js` |
| `/privacy` | `HTML_PRIVACY` | `src/pages/privacy.js` |
| `/editorial-team` | `HTML_EDITORIAL_TEAM` | `src/pages/editorial-team.js` |
| `/styleguide` | `HTML_STYLEGUIDE` | `src/pages/styleguide.js` |
| `/changelog` | `HTML_CHANGELOG` | `src/pages/changelog.js` |
| 404 | `HTML_404` | `src/pages/not-found.js` |

> 原始代码有 32 个 `HTML_*` 常量，上表列出 ~19 个已知路由。剩余的可能是部分模板、静态文本（如 `robots.txt`、`sitemap.xml`、`feed.xml`、`llms.txt`、`humans.txt`）。下载源码后请逐一确认。

## 第 2 步：迁移工具函数

| 原始函数/常量 | 目标文件 |
|---------------|----------|
| `PAGES`, `STATIC_FILES`, `APEX_HOST`, `WWW_HOST`, `OG_IMAGE` | `src/lib/constants.js` |
| `ORG_LD` | `src/lib/seo.js` |
| `inject_meta()` | `src/lib/seo.js` |
| `inject_disclaimer()` | `src/middleware/inject.js` |
| `inject_body()` | `src/middleware/inject.js` |

## 第 3 步：迁移静态资源

原始代码中 `STATIC_FILES` 数组列出的文件（CSS、JS、SVG 等）可能以字符串内联在 Worker 中。把它们移到 `public/` 目录：

| 原始路径 | 目标文件 |
|----------|----------|
| `/assets/css/main.css` | `public/assets/css/main.css` |
| `/assets/js/main.js` | `public/assets/js/main.js` |
| `/favicon.svg` | `public/favicon.svg` |
| `/robots.txt` | `public/robots.txt` |
| `/sitemap.xml` | `public/sitemap.xml` |
| `/assets/img/*.svg` | `public/assets/img/*.svg` |

移到 `public/` 后，Wrangler 的 Static Assets 绑定会自动服务这些文件，无需在 Worker 代码中手动返回。

## 第 4 步：更新路由表

编辑 `src/router.js`，为每个页面添加路由映射。骨架已包含示例。

## 第 5 步：测试

```bash
npx wrangler dev
# 访问 http://localhost:8787
# 逐一测试每个页面
```

## 第 6 步：部署

```bash
npx wrangler deploy
```

## 回退方案

如果新版本有问题，可在 Dashboard 回滚到之前的版本：
Workers & Pages → dora-beauties → Versions → 选择旧版本 → Deploy

原始单文件源码保存在 `original-index.js`（已 gitignore），随时可参考。
