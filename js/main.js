/* Культура — поведение страницы. Без библиотек. */
(() => {
  'use strict';

  const root = document.documentElement;
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  window.kulturaReady = true;
  // опоздали: инлайн-скрипт уже снял .js и контент виден — сначала показываем всё, потом возвращаем .js
  const late = !root.classList.contains('js');
  if (late) {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    const p = document.querySelector('.preloader');
    if (p) p.remove();
  }
  root.classList.add('js');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- прелоадер: снимается на load, но не позже 2.5 с ---------- */
  const preloader = document.querySelector('.preloader');
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    if (preloader) {
      preloader.classList.add('is-done');
      setTimeout(() => preloader.remove(), 1000);
    }
    initReveal();
  };
  if (reduced || !preloader) {
    start();
  } else {
    const minShow = 900; // дать логотипу проявиться
    const t0 = performance.now();
    window.addEventListener('load', () => setTimeout(start, Math.max(0, minShow - (performance.now() - t0))));
    setTimeout(start, 2500);
  }

  /* ---------- reveal при прокрутке с каскадом ---------- */
  function initReveal() {
    const items = $$('[data-reveal]');
    items.forEach((el) => {
      const d = parseInt(el.dataset.revealDelay || '0', 10);
      if (d) el.style.setProperty('--reveal-delay', d + 'ms');
    });
    const show = (el) => {
      el.classList.add('is-visible');
      const d = parseInt(el.dataset.revealDelay || '0', 10);
      // после появления убираем задержку, чтобы hover был мгновенным
      setTimeout(() => el.style.setProperty('--reveal-delay', '0ms'), d + 1300);
    };
    if (late || reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    // строки заголовка спрятаны за overflow:hidden — наблюдаем за обёрткой .line
    const targets = new Map();
    items.forEach((el) => {
      const t = el.closest('.line') || el;
      if (!targets.has(t)) targets.set(t, []);
      targets.get(t).push(el);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (targets.get(e.target) || []).forEach(show);
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    targets.forEach((_, t) => io.observe(t));
  }

  /* ---------- шапка уплотняется после прокрутки ---------- */
  const header = document.querySelector('.header');
  const onScrollHeader = () => header && header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- бургер ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const setNav = (open) => {
    document.body.classList.toggle('nav-open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }
  };
  if (burger && nav) {
    burger.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
    window.matchMedia('(min-width: 981px)').addEventListener('change', (m) => { if (m.matches) setNav(false); });
  }

  /* ---------- счётчики ---------- */
  const counters = $$('[data-count]');
  const fmt = (v, dec) => v.toFixed(dec).replace('.', ',');
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const dur = 1900;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * eased, dec);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target, dec);
    };
    requestAnimationFrame(tick);
  };
  if (!reduced && counters.length && 'IntersectionObserver' in window) {
    const dec0 = (el) => parseInt(el.dataset.decimals || '0', 10);
    counters.forEach((el) => { el.textContent = fmt(0, dec0(el)); });
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- параллакс ---------- */
  const para = $$('[data-parallax]');
  if (!reduced && para.length) {
    let ticking = false;
    const visible = new Set();
    const pio = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))), { rootMargin: '100px 0px' })
      : null;
    para.forEach((el) => (pio ? pio.observe(el) : visible.add(el)));
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      visible.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        // не выходим за запас высоты картинки, чтобы не открыть край
        const room = Math.max(0, (el.offsetHeight - r.height) / 2);
        const raw = (r.top + r.height / 2 - vh / 2) * -speed;
        const offset = Math.max(-room, Math.min(room, raw));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- лайтбокс галереи ---------- */
  const links = $$('a[data-lightbox]');
  if (links.length) {
    const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Просмотр фото');
    box.innerHTML = `
      <img class="lightbox__img" alt="">
      <button class="lightbox__btn lightbox__close" type="button" aria-label="Закрыть"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <button class="lightbox__btn lightbox__prev" type="button" aria-label="Предыдущее фото">${arrow}</button>
      <button class="lightbox__btn lightbox__next" type="button" aria-label="Следующее фото">${arrow}</button>
      <p class="lightbox__count"></p>`;
    document.body.appendChild(box);
    const img = box.querySelector('.lightbox__img');
    const count = box.querySelector('.lightbox__count');
    let index = 0;
    let lastFocus = null;

    const show = (i) => {
      index = (i + links.length) % links.length;
      const a = links[index];
      const thumb = a.querySelector('img');
      img.classList.remove('is-loaded');
      const src = a.getAttribute('href');
      const done = () => requestAnimationFrame(() => img.classList.add('is-loaded'));
      img.onload = done;
      img.src = src;
      img.alt = thumb ? thumb.alt : '';
      if (img.complete && img.naturalWidth) done();
      count.textContent = `${index + 1} / ${links.length}`;
    };
    const open = (i) => {
      lastFocus = links[i];
      show(i);
      box.classList.add('is-open');
      root.classList.add('lb-lock');
      box.querySelector('.lightbox__close').focus({ preventScroll: true });
    };
    const close = () => {
      box.classList.remove('is-open');
      root.classList.remove('lb-lock');
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    links.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); open(i); }));
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.querySelector('.lightbox__prev').addEventListener('click', () => show(index - 1));
    box.querySelector('.lightbox__next').addEventListener('click', () => show(index + 1));
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Tab') {
        // фокус ходит по кругу только по кнопкам лайтбокса
        const btns = $$('button', box);
        const first = btns[0];
        const last = btns[btns.length - 1];
        const inside = box.contains(document.activeElement);
        if (e.shiftKey && (!inside || document.activeElement === first)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (!inside || document.activeElement === last)) { e.preventDefault(); first.focus(); }
      }
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    let x0 = null;
    box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }
})();
