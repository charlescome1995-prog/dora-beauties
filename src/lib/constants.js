/**
 * 全局常量 — 从原始 index.js 提取
 */

// 已知页面路由（用于路由匹配和 sitemap 生成）
const PAGES = [
  '/',
  '/about',
  '/services',
  '/pricing',
  '/contact',
  '/start',
  '/score',
  '/glossary',
  '/corrections',
  '/en',
  '/disclosure',
  '/newsletter',
  '/reviewers',
  '/accessibility',
  '/privacy',
  '/editorial-team',
  '/styleguide',
  '/changelog',
];

// 静态文件路径（移到 public/ 后由 ASSETS 绑定自动服务，此处仅做参考）
const STATIC_FILES = [
  '/assets/css/main.css',
  '/assets/js/main.js',
  '/favicon.svg',
  '/robots.txt',
  '/sitemap.xml',
  '/assets/img/og-default.svg',
];

const APEX_HOST = 'dorabeauties.com';
const WWW_HOST  = 'www.dorabeauties.com';
const OG_IMAGE  = '/assets/img/og-default.svg';

module.exports = { PAGES, STATIC_FILES, APEX_HOST, WWW_HOST, OG_IMAGE };
