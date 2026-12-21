import '../css/style.css';
/* Дом Эвениуса — небольшие интерактивные штуки */
(function () {
  'use strict';

  // Бургер-меню (мобильная версия)
  var nav = document.getElementById('nav');
  var burger = nav && nav.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Поиск по названию в афише / новостях / кафе
  var grid = document.querySelector('[data-filter]');
  var form = document.querySelector('.filters');
  if (grid && form) {
    var input = form.querySelector('input');
    var empty = grid.querySelector('.empty');
    var run = function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      grid.querySelectorAll('.card').forEach(function (c) {
        var t = (c.querySelector('.card__t') || {}).textContent || '';
        var ok = !q || t.toLowerCase().indexOf(q) !== -1;
        c.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    form.addEventListener('submit', run);
    input.addEventListener('input', run);
  }

  // История: «аккордеон» справа от фото и переключатель годов
  var accBtns = document.querySelectorAll('.h-acc button');
  var accBody = document.querySelector('.h-acc__body');
  accBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var active = b.classList.contains('is-active');
      accBtns.forEach(function (x) { x.classList.remove('is-active'); });
      if (!active) { b.classList.add('is-active'); }
      if (accBody) accBody.classList.toggle('is-open', !active && b.dataset.acc === '1');
    });
  });
  var years = document.querySelectorAll('.h-tl button');
  var panels = document.querySelectorAll('.h-tl__p');
  years.forEach(function (y) {
    y.addEventListener('click', function () {
      years.forEach(function (x) { x.classList.toggle('is-active', x === y); });
      panels.forEach(function (p) { p.classList.toggle('is-open', p.dataset.y === y.dataset.y); });
    });
  });

  // Главная: склянки выезжают справа при прокрутке
  var bottles = document.querySelector('.intro__img');
  if (bottles) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ticking = false;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight;
      var top = bottles.getBoundingClientRect().top;
      // 0 — картинка только показалась внизу экрана, 1 — поднялась до 40% высоты окна
      var p = (vh - top) / (vh * 0.6);
      p = Math.max(0, Math.min(1, p));
      p = 1 - Math.pow(1 - p, 3);
      bottles.style.setProperty('--p', p.toFixed(3));
    };
    if (reduce) { bottles.style.setProperty('--p', 1); }
    else {
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
      window.addEventListener('resize', update);
      update();
    }
  }
})();
