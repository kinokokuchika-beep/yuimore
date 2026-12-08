// スマホのメニュー開閉
const menuBtn = document.querySelector('.menu-btn');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav a').forEach(a =>
    a.addEventListener('click', () => document.body.classList.remove('menu-open'))
  );
}

// 制作実績ページの絞り込みタブ
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.toggle('is-active', t === tab));
    const cat = tab.dataset.cat;
    document.querySelectorAll('.works-grid .work').forEach(w => {
      const show = cat === 'all' || w.dataset.cat === cat || w.classList.contains('soon');
      w.classList.toggle('is-hidden', !show);
    });
  });
});

// スクロールで要素をふわっと表示
document.documentElement.classList.add('js');
const revealTargets = document.querySelectorAll(
  '.heading, .card, .work, .catch, .text, .illust, .lead, .btn-wrap, .cta-row, .section img:not(.card img), .section h2, .section h3:not(.card h3)'
);
revealTargets.forEach(el => {
  if (el.closest('.reveal')) return; // 親がすでに動く場合は二重にしない
  el.classList.add('reveal');
  // 横に並んでいるものは少しずつ時間差で
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 0.12 + 's');
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in'));
}
