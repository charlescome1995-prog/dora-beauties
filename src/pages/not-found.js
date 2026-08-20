/**
 * 404 页 — HTML_404
 * TODO: 从 original-index.js 粘贴 HTML_404 模板
 */
function renderNotFound() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="stylesheet" href="/assets/css/main.css">
<title>页面未找到 | Dora Beauties · 朵拉健康</title>
<meta name="description" content="页面未找到。">
</head>
<body>
<!-- TODO: 粘贴 HTML_404 的内容 -->
<main>
  <h1>404 — 页面未找到</h1>
  <p>你访问的页面不存在。<a href="/">返回首页</a></p>
</main>
<script src="/assets/js/main.js"></script>
</body>
</html>`;
}

module.exports = { renderNotFound };
