// ===== 寒山君邸 · 交互脚本 =====
(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav__links');
  const links = Array.from(document.querySelectorAll('.nav__link'));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);
  const toTop = document.getElementById('toTop');

  // 年份
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 导航滚动样式 + 返回顶部
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    toTop.classList.toggle('is-show', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 移动端菜单
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('.nav__link')) {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // 滚动淡入
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 数字滚动动画
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const dur = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('.stat__num').forEach((el) => countObserver.observe(el));

  // 进度条 / 能力条动画
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.bar, .piece').forEach((el) => barObserver.observe(el));

  // 导航高亮（scrollspy）
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) =>
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + id)
          );
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => spy.observe(s));

  // 标签分类筛选
  const filters = document.querySelectorAll('.tag-filter');
  const tags = document.querySelectorAll('.tag');
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const f = btn.dataset.filter;
      tags.forEach((tag) => {
        const show = f === 'all' || tag.dataset.cat === f;
        tag.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 材料检索
  const matSearch = document.getElementById('matSearch');
  const matGrid = document.getElementById('matGrid');
  const matEmpty = document.getElementById('matEmpty');
  if (matSearch && matGrid) {
    const mats = Array.from(matGrid.querySelectorAll('.mat'));
    matSearch.addEventListener('input', () => {
      const q = matSearch.value.trim().toLowerCase();
      let visible = 0;
      mats.forEach((m) => {
        const text = m.textContent.toLowerCase();
        const show = !q || text.includes(q);
        m.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });
      matEmpty.hidden = visible !== 0;
    });
  }
})();
