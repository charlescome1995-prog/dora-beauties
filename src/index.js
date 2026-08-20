/**
 * Dora Beauties — Worker 入口
 *
 * 职责：
 * 1. 重定向（apex → www, .html → pretty, trailing slash）
 * 2. 静态资源（由 ASSETS 绑定自动服务，无需手动处理）
 * 3. 页面路由 → 渲染 HTML → 注入 meta/disclaimer
 * 4. 404
 */
const { handleRedirects } = require('./redirects');
const { getRouteHandler } = require('./router');
const { applyAllInjections } = require('./middleware/inject');
const { renderNotFound } = require('./pages/not-found');

const CONTENT_TYPE = 'text/html; charset=utf-8';

export default {
  async fetch(request, env, ctx) {
    // 1. 重定向检查
    const redirect = handleRedirects(request);
    if (redirect) return redirect;

    const url = new URL(request.url);

    // 2. 静态资源由 ASSETS 绑定自动服务（wrangler.jsonc 中配置）
    //    如果请求的不是已知页面路由，尝试从 ASSETS 获取
    const handler = getRouteHandler(url.pathname);

    if (handler) {
      // 3. 页面路由：渲染 HTML → 注入 → 返回
      let html = handler();
      html = applyAllInjections(html, url.pathname);
      return new Response(html, {
        'headers': { 'Content-Type': CONTENT_TYPE },
      });
    }

    // 4. 尝试从静态资源获取（CSS/JS/SVG/txt 等）
    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }
    }

    // 5. 404
    let notFoundHtml = renderNotFound();
    notFoundHtml = applyAllInjections(notFoundHtml, url.pathname);
    return new Response(notFoundHtml, {
      'status': 404,
      'headers': { 'Content-Type': CONTENT_TYPE },
    });
  },
};
