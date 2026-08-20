/**
 * SEO 工具 — meta 注入、JSON-LD 构建
 * 从原始 index.js 的 inject_meta() 和 ORG_LD 提取
 */
const { WWW_HOST, OG_IMAGE } = require('./constants');

// Organization JSON-LD
const ORG_LD = `<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"Dora Beauties · 朵拉健康","url":"https://www.dorabeauties.com","logo":"https://www.dorabeauties.com/assets/img/og-default.svg","sameAs":[],"contactPoint":{"@type":"ContactPoint","email":"hello@dorabeauties.com","availableLanguage":["zh-CN","en"]}}
</script>`;

// 每页 OG 图片映射
const OG_MAP = {
  '/start':       '/assets/img/og-start.svg',
  '/score':       '/assets/img/og-score.svg',
  '/corrections': '/assets/img/og-corrections.svg',
  '/about':       '/assets/img/og-about.svg',
  '/services':    '/assets/img/og-services.svg',
  '/en':          '/assets/img/og-default.svg',
  '/disclosure':  '/assets/img/og-default.svg',
  '/newsletter':  '/assets/img/og-default.svg',
  '/reviewers':   '/assets/img/og-default.svg',
  '/accessibility':'/assets/img/og-default.svg',
  '/privacy':     '/assets/img/og-default.svg',
};

// 面包屑映射
const PATH_TO_CRUMBS = {
  '/about':       [{n:'首页',u:'/'},{n:'关于朵拉',u:'/about'}],
  '/services':    [{n:'首页',u:'/'},{n:'知识地图',u:'/services'}],
  '/start':       [{n:'首页',u:'/'},{n:'AI 起点',u:'/start'}],
  '/score':       [{n:'首页',u:'/'},{n:'科普评测',u:'/score'}],
  '/glossary':    [{n:'首页',u:'/'},{n:'术语表',u:'/glossary'}],
  '/corrections': [{n:'首页',u:'/'},{n:'更正日志',u:'/corrections'}],
  '/contact':     [{n:'首页',u:'/'},{n:'联系',u:'/contact'}],
  '/pricing':     [{n:'首页',u:'/'},{n:'支持我们',u:'/pricing'}],
};

/**
 * 注入 canonical、hreflang、og:image、twitter:card、MedicalWebPage JSON-LD、BreadcrumbList JSON-LD、Organization JSON-LD
 * @param {string} html - 原始 HTML
 * @param {string} path - 当前路径
 * @returns {string} 注入后的 HTML
 */
function injectMeta(html, path) {
  const baseUrl    = 'https://' + WWW_HOST;
  const canonical  = baseUrl + (path === '/' ? '/' : path);
  const ogImg      = OG_MAP[path] || OG_IMAGE;
  const ogImageUrl = baseUrl + ogImg;

  // hreflang
  const hreflangs = (path === '/en')
    ? `<link rel="alternate" hreflang="en" href="${baseUrl}/en">\n<link rel="alternate" hreflang="zh-CN" href="${baseUrl}/">\n<link rel="alternate" hreflang="x-default" href="${baseUrl}/">\n`
    : `<link rel="alternate" hreflang="zh-CN" href="${baseUrl + (path === '/' ? '/' : path)}">\n<link rel="alternate" hreflang="x-default" href="${baseUrl + (path === '/' ? '/' : path)}">\n<link rel="alternate" hreflang="en" href="${baseUrl}/en">\n`;

  // Meta tags
  const meta = `<link rel="canonical" href="${canonical}">\n` + hreflangs +
    `<meta property="og:image" content="${ogImageUrl}">\n` +
    `<meta property="og:image:width" content="1200">\n` +
    `<meta property="og:image:height" content="630">\n` +
    `<meta property="og:image:alt" content="让健康知识，真正回到生活。— Dora Beauties">\n` +
    `<meta name="twitter:card" content="summary_large_image">\n` +
    `<meta name="twitter:image" content="${ogImageUrl}">`;

  // MedicalWebPage JSON-LD
  const medicalLd = `<script type="application/ld+json">\n` +
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      'name': canonical,
      'url': canonical,
      'image': ogImageUrl,
      'dateModified': '2026-08-19',
      'reviewedBy': { '@type': 'Organization', 'name': 'Dora Editorial', 'url': 'https://www.dorabeauties.com/about' },
      'publisher': { '@type': 'Organization', 'name': 'Dora Beauties · 朵拉健康', 'url': 'https://www.dorabeauties.com' },
      'isPartOf': { '@type': 'WebSite', 'name': 'Dora Beauties · 朵拉健康', 'url': 'https://www.dorabeauties.com' },
    }) + `\n</script>`;

  // BreadcrumbList JSON-LD
  const crumbs = PATH_TO_CRUMBS[path];
  let breadcrumbLd = '';
  if (crumbs) {
    breadcrumbLd = `<script type="application/ld+json">\n` +
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': crumbs.map((c, i) => ({
          '@type': 'ListItem',
          'position': i + 1,
          'name': c.n,
          'item': baseUrl + c.u,
        })),
      }) + `\n</script>`;
  }

  return html.replace('</head>', meta + '\n' + medicalLd + '\n' + breadcrumbLd + '\n' + ORG_LD + '\n</head>');
}

module.exports = { ORG_LD, OG_MAP, PATH_TO_CRUMBS, injectMeta };
