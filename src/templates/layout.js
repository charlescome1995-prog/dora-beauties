/**
 * 共享布局组件 — header / footer
 *
 * 从原始 HTML_* 模板中提取重复的 header 和 footer 部分。
 * 各页面模板可以调用这些函数来生成共享部分，
 * 或者保持各页面内联（更简单但重复更多）。
 *
 * 迁移策略：先保持各页面内联，确认功能正常后再提取共享部分。
 */

/**
 * 生成站点 header
 * @param {string} activePath - 当前路径，用于高亮导航
 * @returns {string}
 */
function renderHeader(activePath = '/') {
  const isActive = (path) => path === activePath ? ' active' : '';
  return `<header class="site-header" id="top">
  <div class="header-inner">
    <a class="brand" href="/" aria-label="Dora Beauties 首页">
      <span class="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 44 44">
          <path d="M22 4c2.9 5.2 5.3 7.4 10.2 8.4C27 14.1 24.8 16.5 22 22c-2.8-5.5-5-7.9-10.2-9.6C16.7 11.4 19.1 9.2 22 4Z"/>
          <path d="M40 22c-5.2 2.9-7.4 5.3-8.4 10.2-1.7-5.2-4.1-7.4-9.6-10.2 5.5-2.8 7.9-5 9.6-10.2 1 4.9 3.2 7.3 8.4 10.2ZM22 40c-2.9-5.2-5.3-7.4-10.2-8.4 5.2-1.7 7.4-4.1 10.2-9.6 2.8 5.5 5 7.9 10.2 9.6-4.9 1-7.3 3.2-8.4 8.4Z"/>
          <circle cx="22" cy="22" r="3.4"/>
        </svg>
      </span>
      <span class="brand-wordmark"><strong>Dora</strong><em>Beauties</em></span>
    </a>
    <nav class="site-nav" id="siteNav">
      <a class="nav-link${isActive('/services')}" href="/services">知识地图</a>
      <a class="nav-link${isActive('/start')}" href="/start">AI 起点</a>
      <a class="nav-link${isActive('/score')}" href="/score">科普评测</a>
      <a class="nav-link${isActive('/about')}" href="/about">关于朵拉</a>
      <a class="nav-link nav-cta" href="#newsletter">订阅来信 <span>↗</span></a>
    </nav>
    <button class="nav-toggle" id="navToggle" aria-label="打开菜单" aria-expanded="false">
      <span></span><span></span>
    </button>
  </div>
</header>`;
}

/**
 * 生成站点 footer
 * @returns {string}
 */
function renderFooter() {
  return `<footer class="site-footer">
  <div class="section-shell footer-top">
    <a class="brand footer-brand" href="#top">
      <span class="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 44 44">
          <path d="M22 4c2.9 5.2 5.3 7.4 10.2 8.4C27 14.1 24.8 16.5 22 22c-2.8-5.5-5-7.9-10.2-9.6C16.7 11.4 19.1 9.2 22 4Z"/>
          <circle cx="22" cy="22" r="3.4"/>
        </svg>
      </span>
      <span class="brand-wordmark"><strong>Dora</strong><em>Beauties</em></span>
    </a>
    <p>让健康知识，<br><i>真正回到生活</i>。</p>
    <div class="footer-links">
      <a href="/services">知识地图</a>
      <a href="/start">AI 起点</a>
      <a href="/score">科普评测</a>
      <a href="/glossary">术语表</a>
      <a href="/newsletter">来信</a>
      <a href="/reviewers">审稿</a>
      <a href="/about">关于朵拉</a>
      <a href="/disclosure">披露</a>
      <a href="/privacy">隐私</a>
      <a href="/contact">联系</a>
    </div>
  </div>
  <div class="section-shell footer-bottom">
    <span>© 2026 DORA BEAUTIES · CC BY-NC 4.0</span>
    <span>EDITED WITH CARE FOR YOUR LONGEVITY</span>
    <a href="#top">回到顶部 ↑</a>
  </div>
</footer>`;
}

module.exports = { renderHeader, renderFooter };
