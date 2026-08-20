/**
 * 重定向逻辑 — apex 域名、trailing slash、.html 清理
 * 从原始 index.js 提取
 */
const { APEX_HOST, WWW_HOST } = require('./lib/constants');

/**
 * 检查并执行重定向
 * @returns {Response|null} 如果需要重定向返回 Response，否则 null
 */
function handleRedirects(request) {
  const url = new URL(request.url);

  // 1. apex → www 重定向
  if (url.hostname === APEX_HOST) {
    const wwwUrl = new URL(request.url);
    wwwUrl.hostname = WWW_HOST;
    return Response.redirect(wwwUrl.toString(), 301);
  }

  // 2. .html 后缀 → pretty URL（/about.html → /about）
  if (url.pathname.endsWith('.html')) {
    const cleanPath = url.pathname.replace(/\.html$/, '');
    const cleanUrl = new URL(request.url);
    cleanUrl.pathname = cleanPath;
    return Response.redirect(cleanUrl.toString(), 301);
  }

  // 3. trailing slash → 无斜杠（/about/ → /about），但保留根路径 /
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    const cleanPath = url.pathname.replace(/\/+$/, '');
    const cleanUrl = new URL(request.url);
    cleanUrl.pathname = cleanPath;
    return Response.redirect(cleanUrl.toString(), 301);
  }

  return null;
}

module.exports = { handleRedirects };
