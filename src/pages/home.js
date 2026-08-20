/**
 * 首页 — / → HTML_HOME
 *
 * TODO: 从 original-index.js 把 HTML_HOME 模板粘贴到下面的 return 反引号内
 */
function renderHome() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="theme-color" content="#f4f0e8">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preload" as="image" href="/assets/img/hero-home.svg" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/main.css">
<meta name="description" content="Dora Beauties 朵拉健康：让复杂的研究，回到生活的语法。4 个主题 24 张结论卡 · 5 维科普评测 · AI 起点。">
<title>Dora Beauties | 让健康知识，真正回到生活</title>
<meta property="og:title" content="Dora Beauties · 让健康知识，真正回到生活">
<meta property="og:description" content="4 个主题 24 张结论卡 · 5 维科普评测 · AI 起点。">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dora Beauties · 朵拉健康">
<meta property="og:locale" content="zh_CN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Dora Beauties · 让健康知识，真正回到生活">
<meta name="twitter:description" content="4 个主题 24 张结论卡 · 5 维科普评测 · AI 起点。">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"Dora Beauties · 朵拉健康","alternateName":"Dora Beauties","url":"https://www.dorabeauties.com","description":"把复杂的研究，回到生活的语法。","inLanguage":"zh-CN","potentialAction":{"@type":"SearchAction","target":{"@type":"EntryPoint","urlTemplate":"https://www.dorabeauties.com/services?topic={topic}"},"publisher":{"@type":"Organization","name":"Dora Beauties · 朵拉健康","url":"https://www.dorabeauties.com"}}
</script>
</head>
<body>
<!-- TODO: 粘贴 HTML_HOME 的 <body> 内容到这里 -->
<main>
  <p>首页内容待迁移</p>
</main>
<script src="/assets/js/main.js"></script>
<script src="/assets/js/track.js" defer></script>
<script src="/assets/js/fab.js" defer></script>
</body>
</html>`;
}

module.exports = { renderHome };
