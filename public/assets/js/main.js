// TODO: 从 original-index.js 提取 main.js 内容（如果内联在 Worker 中）
// 或者从线上 /assets/js/main.js 下载

// 导航菜单切换
document.getElementById('navToggle')?.addEventListener('click', function() {
  const nav = document.getElementById('siteNav');
  this.classList.toggle('open');
  nav?.classList.toggle('open');
});
