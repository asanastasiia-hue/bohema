/* Богема — логика сайта. Все тексты и данные, которые меняются, собраны в CONFIG. */
(function () {
  'use strict';

  var CONFIG = {
    instagram: 'https://instagram.com/',      // Instagram студии
    phone: '',                                 // например '+7 (900) 000-00-00'
    hours: '',                                 // например 'Ежедневно 9:00–21:00'
    formEndpoint: '',                          // куда отправлять заявки (Formspree / свой сервер / бот)
    services: [
      { title: 'Причёска', text: 'Локоны, волны, объём, собранные и вечерние причёски — держатся весь вечер и в кадре.', price: '' },
      { title: 'Макияж', text: 'Дневной, вечерний, свадебный и для съёмок. Люксовая косметика и стойкость на весь день.', price: '' },
      { title: 'Полный образ', text: 'Макияж и причёска от одного мастера — целостный образ под ваше событие.', price: '' }
    ],
    masters: [
      { name: 'Имя мастера', spec: 'Макияж · причёски', about: 'Пара строк о мастере: стаж, любимые техники, косметика.', instagram: '', photo: '' },
      { name: 'Имя мастера', spec: 'Вечерний макияж', about: 'Пара строк о мастере: стаж, любимые техники, косметика.', instagram: '', photo: '' },
      { name: 'Имя мастера', spec: 'Свадебные образы', about: 'Пара строк о мастере: стаж, любимые техники, косметика.', instagram: '', photo: '' },
      { name: 'Имя мастера', spec: 'Причёски', about: 'Пара строк о мастере: стаж, любимые техники, косметика.', instagram: '', photo: '' },
      { name: 'Имя мастера', spec: 'Полный образ', about: 'Пара строк о мастере: стаж, любимые техники, косметика.', instagram: '', photo: '' }
    ],
    works: ['Вечерний макияж', 'Голливудская волна', 'Свадебный образ', 'Smoky eyes', 'Собранная причёска', 'Образ для фотосессии'],
    bonuses: ['−10% на первый визит', 'Пучковые ресницы в подарок к макияжу', '+500 ₽ к подарочному сертификату', 'Консультация по образу в подарок', 'Фото вашего образа в интерьере студии', '−15% на полный образ']
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; };
  var money = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽'; };
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/js\/main\.js.*$/, '') : 'assets/';

  /* contacts */
  $('#year').textContent = new Date().getFullYear();
  $$('[data-ig]').forEach(function (a) { a.href = CONFIG.instagram; });
  if (CONFIG.phone) { var ph = $('[data-phone]'); ph.textContent = CONFIG.phone; ph.href = 'tel:' + CONFIG.phone.replace(/[^\d+]/g, ''); }
  if (CONFIG.hours) $('[data-hours]').textContent = CONFIG.hours;

  /* menu */
  var burger = $('#burger'), mnav = $('#mnav');
  burger.addEventListener('click', function () { var o = mnav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('a', mnav).forEach(function (a) { a.addEventListener('click', function () { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });

  /* reveal on scroll */
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { threshold: 0.15 });
    $$('.reveal').forEach(function (el) { ro.observe(el); });
  } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });

  /* services prices */
  $$('[data-price]').forEach(function (el) { var pr = CONFIG.services[+el.dataset.price].price; if (pr) el.textContent = 'от ' + pr + ' ₽'; });

  /* team shelf */
  var tints = ['#6B1424', '#4A0E17', '#5A3A22', '#8E1B2F', '#3A2A1A'];
  var team = $('#team');
  function masterBtn(i) {
    var m = CONFIG.masters[i]; if (!m) return '';
    var ph = m.photo ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" style="width:100%;height:100%;object-fit:cover">' : '<div class="slot">Фото мастера</div>';
    return '<button class="cmaster" data-i="' + i + '" aria-label="Открыть портфолио: ' + esc(m.name) + '"><div class="ph">' + ph + '<div class="plate"><div class="name">' + esc(m.name) + '</div><div class="spec">' + esc(m.spec) + '</div></div></div></button>';
  }
  // realistic product renders (assets/img/shelf), w = width in cqw
  function P(name, w, label) { return '<img class="btl" src="' + ((window.BOHEMA_SHELF && window.BOHEMA_SHELF[name]) || (base + 'img/shelf/' + name + '.png')) + '" alt="" title="' + (label || '') + '" loading="lazy" decoding="async" style="width:' + (w * 1.3).toFixed(2) + 'cqw">'; }
  var rows = [
    { top: 25, items: [P('perfume-tall', 3.4), P('chanel-foundation', 5.4, 'Chanel'), P('perfume-round', 6.8), P('dior-foundation', 4.8, 'Dior'), P('vt-essence', 3.5, 'VT Cosmetics')] },
    { top: 50, items: [P('ct-palette', 8.6, 'Charlotte Tilbury'), masterBtn(0), P('dior-lipstick', 2.8, 'Dior'), P('ysl-lipstick', 3.1, 'Yves Saint Laurent'), masterBtn(1), P('setting-spray', 3.7)] },
    { top: 75, items: [masterBtn(2), P('chanel-blush', 7, 'Chanel'), masterBtn(3), P('serum', 4), masterBtn(4)] },
    { top: 92, items: [P('cream-jar', 7.6), P('black-lip', 2.6), P('perfume-amber', 6.4), P('ysl-lipstick', 2.8, 'Yves Saint Laurent')] }
  ];
  team.innerHTML = rows.map(function (r) { return '<div class="cab-row" style="top:auto;bottom:' + (100 - r.top) + '%">' + r.items.join('') + '</div>'; }).join('');
  // beads around the oval
  var beads = $('#beads'), NB = 54, bh = '';
  for (var bi = 0; bi < NB; bi++) { var an = bi / NB * Math.PI * 2; bh += '<b style="left:' + (50 + Math.cos(an) * 48.2).toFixed(2) + '%;top:' + (50 + Math.sin(an) * 48.6).toFixed(2) + '%"></b>'; }
  beads.innerHTML = bh;

  /* modal */
  var modal = $('#modal'), active = 0, lastFocus = null;
  function openModal(i) {
    active = i; var m = CONFIG.masters[i];
    $('#mName').textContent = m.name; $('#mAbout').textContent = m.about;
    var p = $('#mPhoto'); p.style.height = '250px'; p.style.background = tints[i % 5]; p.style.color = '#E6CD8E';
    p.innerHTML = m.photo ? '<img src="' + esc(m.photo) + '" alt="" style="width:100%;height:100%;object-fit:cover">' : 'Фото мастера';
    $('#mIg').href = m.instagram || CONFIG.instagram;
    $('#mWorks').innerHTML = CONFIG.works.map(function (w, k) {
      return '<div class="work"><div class="baguette sm"><div class="slot" style="background:' + tints[(k + i) % 5] + '">фото работы</div></div><b>' + esc(w) + '</b><span>Цена уточняется</span></div>';
    }).join('');
    $('#mReviews').innerHTML = '<div class="rv">«Здесь будет отзыв о работе мастера»<small>Имя гостьи · услуга</small></div><div class="rv">«Здесь будет отзыв о работе мастера»<small>Имя гостьи · услуга</small></div>';
    lastFocus = document.activeElement; modal.classList.add('open'); document.body.style.overflow = 'hidden'; $('#mClose').focus();
  }
  function closeModal() { modal.classList.remove('open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  team.addEventListener('click', function (e) { var b = e.target.closest('.cmaster'); if (b) openModal(+b.dataset.i); });
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
  $('#mBook').addEventListener('click', function () { closeModal(); pickMaster(active); });

  /* certificate */
  var certAmount = 3000, certFormat = 'Электронный';
  function certUpdate() {
    var lbl = certAmount ? money(certAmount) : '… ₽';
    var v = $('#certValue'); v.style.opacity = 0; setTimeout(function () { v.textContent = lbl; v.style.opacity = 1; }, 150);
    $('#certSumLabel').textContent = lbl;
  }
  $('#amounts').addEventListener('click', function (e) {
    var b = e.target.closest('.amount'); if (!b) return;
    $$('.amount').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var custom = b.dataset.v === 'custom';
    $('#customWrap').hidden = !custom;
    certAmount = custom ? (+$('#certSum').value.replace(/\D/g, '') || 0) : +b.dataset.v;
    if (custom) $('#certSum').focus();
    certUpdate();
  });
  $('#certSum').addEventListener('input', function (e) {
    var n = e.target.value.replace(/\D/g, '').slice(0, 6); e.target.value = n ? n.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : '';
    certAmount = +n || 0; certUpdate();
  });
  $('#certTo').addEventListener('input', function (e) { $('#certFor').textContent = e.target.value.trim() ? 'Для ' + e.target.value.trim() : 'Для особенной гостьи'; });
  $('#formats').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    $$('#formats .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); certFormat = b.dataset.f;
  });
  $('#buyCert').addEventListener('click', function () {
    if (!certAmount || certAmount < 500) { $('#certSum').focus(); return; }
    // до подключения эквайринга: оформляем как заявку
    pickService(-1);
    $('#bNote').value = 'Подарочный сертификат ' + money(certAmount) + ' (' + certFormat.toLowerCase() + ')' + ($('#certTo').value.trim() ? ', для ' + $('#certTo').value.trim() : '');
    location.hash = 'zapis'; $('#bName').focus({ preventScroll: true });
  });

  /* booking */
  var bMaster = -1, bService = 2;
  var bm = $('#bMasters'), bs = $('#bServices');
  bm.innerHTML = '<button type="button" class="chip" aria-pressed="true" data-i="-1">Любой мастер</button>' + CONFIG.masters.map(function (m, i) { return '<button type="button" class="chip" aria-pressed="false" data-i="' + i + '">' + esc(m.name) + (CONFIG.masters.filter(function (x) { return x.name === m.name; }).length > 1 ? ' ' + (i + 1) : '') + '</button>'; }).join('');
  bs.innerHTML = CONFIG.services.map(function (s, i) { return '<button type="button" class="chip" aria-pressed="' + (i === bService) + '" data-i="' + i + '">' + esc(s.title) + '</button>'; }).join('') + '<button type="button" class="chip" aria-pressed="false" data-i="-1">Сертификат</button>';
  function sum() {
    var mn = bMaster < 0 ? 'любой мастер' : $('[data-i="' + bMaster + '"]', bm).textContent;
    var sn = bService < 0 ? 'Подарочный сертификат' : CONFIG.services[bService].title;
    $('#bSum').textContent = sn + ' · ' + mn;
  }
  function pickMaster(i) { bMaster = i; $$('.chip', bm).forEach(function (c) { c.setAttribute('aria-pressed', +c.dataset.i === i); }); sum(); }
  function pickService(i) { bService = i; $$('.chip', bs).forEach(function (c) { c.setAttribute('aria-pressed', +c.dataset.i === i); }); sum(); }
  bm.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (c) pickMaster(+c.dataset.i); });
  bs.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (c) pickService(+c.dataset.i); });
  sum();
  var today = new Date(); $('#bDate').min = today.toISOString().slice(0, 10);
  $('#bPhone').addEventListener('input', function (e) {
    var d = e.target.value.replace(/\D/g, ''); if (d[0] === '8') d = '7' + d.slice(1); if (d[0] !== '7') d = '7' + d; d = d.slice(0, 11);
    var f = '+7'; if (d.length > 1) f += ' (' + d.slice(1, 4); if (d.length >= 4) f += ') ' + d.slice(4, 7); if (d.length >= 7) f += '-' + d.slice(7, 9); if (d.length >= 9) f += '-' + d.slice(9, 11);
    e.target.value = f;
  });
  $('#bookForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('#bErr'); err.textContent = '';
    if (!$('#bName').value.trim()) { err.textContent = 'Пожалуйста, укажите имя.'; $('#bName').focus(); return; }
    if ($('#bPhone').value.replace(/\D/g, '').length < 11) { err.textContent = 'Проверьте номер телефона.'; $('#bPhone').focus(); return; }
    if (!$('#bConsent').checked) { err.textContent = 'Нужно согласие на обработку данных.'; return; }
    var data = { master: $('#bSum').textContent, date: $('#bDate').value, time: $('#bTime').value, name: $('#bName').value.trim(), phone: $('#bPhone').value, code: $('#bCode').value.trim(), note: $('#bNote').value.trim() };
    var done = function () { $('#bookForm').style.display = 'none'; $('#bOk').classList.add('show'); };
    if (CONFIG.formEndpoint) {
      fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw 0; done(); })
        .catch(function () { err.textContent = 'Не получилось отправить. Позвоните нам, пожалуйста.'; });
    } else done(); // демо-режим, пока не подключили отправку
  });

  /* map: live map loads on request */
  $('#mapLive').addEventListener('click', function () {
    var f = document.createElement('iframe'); f.title = 'Карта: Тюмень, ул. Усиевича, 9';
    f.src = 'https://yandex.ru/map-widget/v1/?text=' + encodeURIComponent('Тюмень, улица Усиевича, 9') + '&z=16';
    $('#map').appendChild(f); this.remove();
  });

  /* game: 3D board and die, loaded when the section comes near */
  var b3 = null, d3 = null, rolling = false;
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function init3d() {
    if (init3d.done) return; init3d.done = true;
    var fur = window.BOHEMA_FUR || (base + 'img/fur.jpg');
    (window.THREE ? Promise.resolve() : loadScript(base + 'js/three.min.js'))
      .then(function () { return window.Bohema3D ? 0 : loadScript(base + 'js/bohema3d.js'); })
      .then(function () {
        try { b3 = Bohema3D.board($('#board'), { fur: fur }); d3 = Bohema3D.dice($('#dice'), { fur: fur }); } catch (e) { console.warn('3D недоступно', e); }
      }).catch(function (e) { console.warn('3D не загрузилось', e); });
  }
  if ('IntersectionObserver' in window) {
    var go = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { init3d(); go.disconnect(); } }, { rootMargin: '600px' });
    go.observe($('#hod'));
  } else init3d();
  $('#roll').addEventListener('click', function () {
    if (rolling) return; rolling = true;
    var f = 1 + Math.floor(Math.random() * 6), btn = this;
    btn.textContent = 'Кубик катится…'; $('#bonus').classList.remove('show');
    if (d3) d3.roll(f);
    setTimeout(function () { if (b3) b3.highlight(f); }, 1500);
    setTimeout(function () {
      var code = 'БОГЕМА-' + f + (100 + Math.floor(Math.random() * 900));
      $('#bonusNo').textContent = 'Вам выпало · помада №' + f; $('#bonusTitle').textContent = CONFIG.bonuses[f - 1]; $('#bonusCode').textContent = code;
      $('#bonus').classList.add('show'); btn.textContent = 'Бросить ещё раз'; rolling = false;
      $('#bCode').value = code;
    }, 1600);
  });

  /* ================= cinematic layer ================= */
  var hasG = !!window.gsap, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var furHero = window.BOHEMA_FUR_HERO || (base + 'img/fur-hero2.jpg');

  // scroll meter + header
  var fab = $('.fab'), meter = $('#meterFill'), pct = $('#pct'), header = $('.header');
  function meterUpd() {
    var d = document.documentElement, max = Math.max(1, d.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, scrollY / max));
    meter.style.height = (p * 100) + '%'; pct.textContent = Math.round(p * 100) + '%';
    header.classList.toggle('solid', scrollY > innerHeight * 0.6);
    fab.classList.toggle('hide', scrollY < innerHeight * 0.7);
  }
  addEventListener('scroll', meterUpd, { passive: true }); meterUpd();

  // custom cursor (desktop only)
  var cur = $('#cursor');
  if (cur && matchMedia('(hover: hover) and (min-width: 901px)').matches) {
    var cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); }, { passive: true });
    (function loop() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', function (e) { cur.classList.toggle('big', !!e.target.closest('a,button,.cmaster,input,select,label')); });
  } else if (cur) cur.style.display = 'none';

  // 3D lipstick stage
  var heroLip = null;
  try { if (window.Bohema3D) heroLip = Bohema3D.hero($('#lipstick'), { fur: furHero }); } catch (e) { console.warn('3D hero', e); }
  var beats = $$('.beat'), bar = $('#stageBar');
  var ranges = [[0, 0.2], [0.24, 0.46], [0.5, 0.72], [0.76, 1.01]];
  function stageUpd(p) {
    if (heroLip) heroLip.setProgress(p);
    bar.style.width = (p * 100) + '%';
    beats.forEach(function (b, k) {
      var r = ranges[k], local = (p - r[0]) / (r[1] - r[0]);
      var o = (local < 0 || local > 1) ? 0 : Math.min(1, Math.min(local, 1 - local) * 6);
      if (k === 0 && p < 0.1) o = 1;
      if (k === 3 && p > 0.9) o = 1;
      b.style.opacity = o; b.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      b.style.translate = '0 ' + ((1 - o) * 30 * (local < 0.5 ? 1 : -1)) + 'px';
    });
  }
  stageUpd(0);

  // curtain opening
  var curtain = $('#curtain');
  function intro() {
    if (!hasG || reduce) return;
    gsap.to('#giant .ch', { yPercent: 0, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: 0.07 });
    gsap.fromTo('#chand', { y: -200, opacity: 0 }, { y: 0, opacity: 1, duration: 2, ease: 'elastic.out(1,0.6)', delay: 0.2 });
    gsap.to('#giant .sub', { opacity: 1, duration: 1.2, delay: 0.7 });
    gsap.fromTo(['.hero2 .ctas', '.hero2 .corner'], { y: 20 }, { opacity: 1, y: 0, duration: 1, delay: 1, stagger: 0.08 });
  }
  function openCurtain() {
    if (openCurtain.done) return; openCurtain.done = true;
    if (!hasG || reduce || /nopre/.test(location.search)) {
      curtain.classList.add('gone');
      if (hasG) gsap.set(['#giant .ch', '#giant .sub', '.hero2 .ctas', '.hero2 .corner', '#chand'], { clearProps: 'all' });
      return;
    }
    var tl = gsap.timeline({ onComplete: function () { curtain.classList.add('gone'); } });
    tl.to('#curtainMid', { opacity: 0, scale: 0.9, duration: 0.5, ease: 'power2.in' })
      .to('.stagecurtain .l', { xPercent: -100, duration: 1.6, ease: 'power3.inOut' }, '-=0.05')
      .to('.stagecurtain .r', { xPercent: 100, duration: 1.6, ease: 'power3.inOut' }, '<')
      .to('.stagecurtain .valance', { yPercent: -110, duration: 1.2, ease: 'power3.inOut' }, '<0.35')
      .add(intro, '<0.2');
  }

  // giant word letters
  var h1 = $('#giant h1');
  h1.innerHTML = h1.textContent.split('').map(function (c) { return '<span class="ch">' + c + '</span>'; }).join('');
  if (hasG && !reduce) {
    gsap.set('#giant .ch', { yPercent: 110, opacity: 0 });
    gsap.set(['#giant .sub', '.hero2 .ctas', '.hero2 .corner', '#chand'], { opacity: 0 });
  }
  var t0 = Date.now();
  function ready() { setTimeout(openCurtain, /nopre/.test(location.search) ? 0 : Math.max(0, 1500 - (Date.now() - t0))); }
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready);
  setTimeout(openCurtain, 4000);

  if (hasG && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    var lenis = null;
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var id = a.getAttribute('href');
          if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: id === '#uslugi' ? 0 : -70, duration: 1.6 }); }
        });
      });
    }
    gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } })
      .to('#giant', { yPercent: -60, scale: 1.25, autoAlpha: 0, ease: 'none' }, 0)
      .to('#chand', { y: -160, ease: 'none' }, 0)
      .to('.hero2 .velvet', { scale: 1.15, ease: 'none' }, 0);
    ScrollTrigger.create({ trigger: '#uslugi', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: function (st) { stageUpd(st.progress); } });
    gsap.to('#marq', { xPercent: -50, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    if (window.SplitText && !reduce) {
      $$('.split,[data-split]').forEach(function (h) {
        var sp = new SplitText(h, { type: 'lines', mask: 'lines', linesClass: 'line' });
        gsap.from(sp.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: h, start: 'top 88%' } });
      });
    }
    $$('.clip').forEach(function (el) { gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } }); });
    $$('.thumbs > *, .review').forEach(function (el) { el.classList.remove('reveal'); });
    gsap.from('.thumbs > *', { y: 60, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.thumbs', start: 'top 88%' } });
    gsap.fromTo('#door', { rotateY: 0 }, { rotateY: -118, ease: 'power2.inOut', scrollTrigger: { trigger: '#cabinet', start: 'top 75%', end: 'center 45%', scrub: 0.8 } });
    gsap.from('#team .cab-row > *', { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: '#cabinet', start: 'top 55%' } });
    gsap.fromTo('.interlude', { backgroundPosition: '50% 0%' }, { backgroundPosition: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.interlude', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.env .cert', { yPercent: 22 }, { yPercent: -64, ease: 'power2.out', scrollTrigger: { trigger: '#certStage', start: 'top 85%', end: 'center 40%', scrub: 0.8 } });
    gsap.from('.review', { y: 80, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.reviews', start: 'top 88%' } });
    addEventListener('load', function () { ScrollTrigger.refresh(); });
  } else {
    addEventListener('scroll', function () { var st = $('#uslugi'), r = st.getBoundingClientRect(); stageUpd(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))); }, { passive: true });
    $$('.clip').forEach(function (el) { el.style.clipPath = 'none'; });
    var ec = $('.env .cert'); if (ec) ec.style.transform = 'translateY(-64%)';
    var dr = $('#door'); if (dr) dr.style.transform = 'rotateY(-118deg)';
  }

  // certificate tilt (desktop)
  var cs = $('#certStage'), card = $('.env .cert');
  if (cs && card && matchMedia('(hover: hover)').matches) {
    cs.addEventListener('pointermove', function (e) {
      var r = cs.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.rotate = ''; card.style.setProperty('--tilt', 'perspective(900px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 10) + 'deg)');
      card.querySelector('.content').parentNode.style.filter = 'drop-shadow(' + (-x * 20) + 'px 20px 30px rgba(0,0,0,.4))';
      cs.querySelector('.env').style.transform = 'perspective(1000px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 8) + 'deg)';
    });
    cs.addEventListener('pointerleave', function () { cs.querySelector('.env').style.transform = ''; card.style.filter = ''; });
  }
})();
