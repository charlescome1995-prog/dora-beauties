/**
 * HTML 注入中间件 — 从原始 index.js 提取
 */

/**
 * 在 </body> 前注入医疗免责声明
 */
function injectDisclaimer(html) {
  const block = `<aside class="disclaimer-strip" role="note" aria-label="医疗免责声明" style="background:#fdfaf3;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:14px 0;margin-top:24px;"><div class="section-shell" style="font-size:0.85rem;color:var(--ink-soft);"><strong role="alert" aria-live="polite">医疗免责声明：</strong>本站内容仅供健康科普参考，不构成诊断、处方、治疗或以任何医疗路径推荐，不构成诊断、处方或治疗建议。如有健康问题、正在服药、婚育期间或给孩子使用补剂，请必须咨询主治医师或访问本地三甲医院。完整免责声明见 <a href="/about">/关于朵拉</a> · 错误反馈请发邮件至 <a href="mailto:factcheck@dorabeauties.com">factcheck@dorabeauties.com</a>。</div></aside>`;
  if (html.indexOf('</body>') === -1) return html;
  return html.replace('</body>', block + '\n</body>');
}

/**
 * 在 <body> 标签后注入跳转到主内容的链接
 */
function injectBody(html) {
  const skip = '<a class="skip-to-main" href="#main">跳转到主内容</a>';
  if (html.indexOf('<body') === -1) return html;
  return html.replace(/(<body[^>]*>)/, '$1\n' + skip);
}

/**
 * 依次应用所有注入中间件
 */
function applyAllInjections(html, path) {
  const { injectMeta } = require('../lib/seo');
  html = injectMeta(html, path);
  html = injectBody(html);
  html = injectDisclaimer(html);
  return html;
}

module.exports = { injectDisclaimer, injectBody, applyAllInjections };
