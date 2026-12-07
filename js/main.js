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
