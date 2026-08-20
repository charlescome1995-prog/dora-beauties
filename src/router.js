/**
 * 路由表 — 路径 → 页面渲染函数
 *
 * 迁移时：从 original-index.js 把每个 HTML_* 模板剪切到对应文件，
 * 然后在这里注册路由。
 */
const { renderHome }     = require('./pages/home');
const { renderAbout }    = require('./pages/about');
const { renderServices } = require('./pages/services');
const { renderPricing }  = require('./pages/pricing');
const { renderContact }  = require('./pages/contact');
const { renderStart }    = require('./pages/start');
const { renderScore }    = require('./pages/score');
const { renderNotFound } = require('./pages/not-found');

// TODO: 迁移以下页面后取消注释
// const { renderGlossary }     = require('./pages/glossary');
// const { renderCorrections } = require('./pages/corrections');
// const { renderEn }          = require('./pages/en');
// const { renderDisclosure }  = require('./pages/disclosure');
// const { renderNewsletter }  = require('./pages/newsletter');
// const { renderReviewers }   = require('./pages/reviewers');
// const { renderAccessibility } = require('./pages/accessibility');
// const { renderPrivacy }     = require('./pages/privacy');
// const { renderEditorialTeam } = require('./pages/editorial-team');
// const { renderStyleguide }  = require('./pages/styleguide');
// const { renderChangelog }   = require('./pages/changelog');

/**
 * 路由表
 * key = 路径，value = 渲染函数（返回 HTML 字符串）
 */
const routes = {
  '/':          renderHome,
  '/about':     renderAbout,
  '/services':  renderServices,
  '/pricing':   renderPricing,
  '/contact':   renderContact,
  '/start':     renderStart,
  '/score':     renderScore,
  // TODO: 迁移后添加更多路由
};

/**
 * 根据路径查找渲染函数
 * @returns {Function|null}
 */
function getRouteHandler(path) {
  return routes[path] || null;
}

module.exports = { routes, getRouteHandler };
