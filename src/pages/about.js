/**
 * 关于页 — /about → HTML_ABOUT
 *
 * TODO: 从 original-index.js 把 HTML_ABOUT 模板粘贴到下面的 return 反引号内
 */
function renderAbout() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="theme-color" content="#faf7f1">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/main.css">
<title>关于朵拉编辑部 | Dora Beauties · 朵拉健康</title>
<meta name="description" content="朵拉是一个独立运营的健康编辑部。我们用三个词约束自己：研究、节制、可验证。每一条结论，都来自可追溯的研究。">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dora Beauties · 朵拉健康">
<meta property="og:locale" content="zh_CN">
<meta property="og:title" content="关于朵拉编辑部 | Dora Beauties · 朵拉健康">
<meta property="og:description" content="一个独立运营的健康编辑部。三个词约束自己：研究、节制、可验证。">
<meta property="og:url" content="https://www.dorabeauties.com/about">
<meta name="twitter:title" content="关于朵拉编辑部 | Dora Beauties · 朵拉健康">
<meta name="twitter:description" content="一个独立运营的健康编辑部。三个词约束自己：研究、节制、可验证。">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"AboutPage","name":"关于朵拉编辑部","description":"Dora Beauties 朵拉健康编辑部介绍：研究方法、证据等级、利益披露。","url":"https://www.dorabeauties.com/about","primaryImageOfPage":"https://www.dorabeauties.com/assets/img/og-default.svg","isPartOf":{"@type":"WebSite","name":"Dora Beauties · 朵拉健康","url":"https://www.dorabeauties.com"},"dateModified":"2026-08-19"}
</script>
</head>
<body class="page-editorial">
<!-- TODO: 粘贴 HTML_ABOUT 的 <body> 内容到这里 -->
<main>
  <p>关于页内容待迁移</p>
</main>
<script src="/assets/js/main.js"></script>
</body>
</html>`;
}

module.exports = { renderAbout };
