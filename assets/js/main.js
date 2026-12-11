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
  var JARS = [
    // cream jar with gold lid
    '<svg class="jar" width="64" height="58" viewBox="0 0 64 58" aria-hidden="true"><defs><linearGradient id="jg1" x1="0" x2="1"><stop offset="0" stop-color="#7A5A22"/><stop offset=".3" stop-color="#FFF1C4"/><stop offset=".55" stop-color="#C9A45C"/><stop offset="1" stop-color="#6E4F1C"/></linearGradient><linearGradient id="jb1" x1="0" x2="1"><stop offset="0" stop-color="#3E0610"/><stop offset=".35" stop-color="#B8334B"/><stop offset=".6" stop-color="#8E1B2F"/><stop offset="1" stop-color="#3E0610"/></linearGradient></defs><rect x="4" y="24" width="56" height="32" rx="8" fill="url(#jb1)"/><ellipse cx="32" cy="56" rx="28" ry="2" fill="#2B070C" opacity=".4"/><rect x="2" y="8" width="60" height="18" rx="6" fill="url(#jg1)"/><ellipse cx="32" cy="9" rx="29" ry="5" fill="#F8E6B0" opacity=".7"/><rect x="12" y="34" width="40" height="12" rx="2" fill="none" stroke="#E6CD8E" stroke-width=".8" opacity=".7"/></svg>',
    // perfume bottle
    '<svg class="jar" width="56" height="96" viewBox="0 0 56 96" aria-hidden="true"><defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="#E9B9A8" stop-opacity=".55"/><stop offset=".25" stop-color="#FFF6EE" stop-opacity=".9"/><stop offset=".5" stop-color="#E7A99A" stop-opacity=".6"/><stop offset="1" stop-color="#8E4A48" stop-opacity=".7"/></linearGradient><linearGradient id="pc" x1="0" x2="1"><stop offset="0" stop-color="#7A5A22"/><stop offset=".35" stop-color="#FFF1C4"/><stop offset=".6" stop-color="#C9A45C"/><stop offset="1" stop-color="#6E4F1C"/></linearGradient></defs><rect x="20" y="2" width="16" height="22" rx="3" fill="url(#pc)"/><rect x="24" y="22" width="8" height="8" fill="url(#pc)"/><rect x="4" y="30" width="48" height="64" rx="10" fill="url(#pg)" stroke="#FFF1C4" stroke-opacity=".6"/><rect x="10" y="50" width="36" height="38" rx="6" fill="#C25E62" opacity=".55"/><rect x="9" y="36" width="5" height="50" rx="2.5" fill="#fff" opacity=".55"/></svg>',
    // dropper serum
    '<svg class="jar" width="36" height="92" viewBox="0 0 36 92" aria-hidden="true"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#5A1A10"/><stop offset=".3" stop-color="#C46A3A"/><stop offset=".55" stop-color="#8A3A1E"/><stop offset="1" stop-color="#3A0F08"/></linearGradient><linearGradient id="sc" x1="0" x2="1"><stop offset="0" stop-color="#1a1a1a"/><stop offset=".35" stop-color="#5a5a5a"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient></defs><rect x="11" y="2" width="14" height="20" rx="7" fill="url(#sc)"/><rect x="9" y="20" width="18" height="12" rx="2" fill="#C9A45C"/><rect x="3" y="32" width="30" height="58" rx="8" fill="url(#sg)"/><rect x="7" y="54" width="22" height="22" fill="#F3EADB" opacity=".85"/><rect x="7" y="36" width="3" height="48" rx="1.5" fill="#fff" opacity=".4"/></svg>',
    // compact powder
    '<svg class="jar" width="70" height="44" viewBox="0 0 70 44" aria-hidden="true"><defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#7A5A22"/><stop offset=".3" stop-color="#FFF1C4"/><stop offset=".55" stop-color="#C9A45C"/><stop offset="1" stop-color="#6E4F1C"/></linearGradient></defs><ellipse cx="35" cy="34" rx="33" ry="9" fill="#6E4F1C"/><rect x="2" y="20" width="66" height="14" fill="url(#cg)"/><ellipse cx="35" cy="20" rx="33" ry="9" fill="#F1DFA8"/><ellipse cx="35" cy="20" rx="26" ry="6.5" fill="#E9C9B8"/><ellipse cx="29" cy="18.5" rx="9" ry="2.2" fill="#fff" opacity=".5"/></svg>'
  ];
  var tints = ['#6B1424', '#4A0E17', '#5A3A22', '#8E1B2F', '#3A2A1A'];
  var team = $('#team'), gid = 0;
  var GOLDG = function (id) { return '<linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7A5A22"/><stop offset=".32" stop-color="#FFF1C4"/><stop offset=".55" stop-color="#C9A45C"/><stop offset="1" stop-color="#6E4F1C"/></linearGradient>'; };
  function glassG(id, c1, c2) { return '<linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + c2 + '" stop-opacity=".75"/><stop offset=".22" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".45" stop-color="' + c1 + '" stop-opacity=".6"/><stop offset="1" stop-color="' + c2 + '" stop-opacity=".85"/></linearGradient>'; }
  // a small library of bottles; w = width in cqw
  function bottle(kind, c1, c2, w) {
    var g = 'g' + (++gid), k = 'k' + gid, svg;
    if (kind === 'square') svg = '<svg viewBox="0 0 60 92"><defs>' + glassG(g, c1, c2) + GOLDG(k) + '</defs><rect x="18" y="2" width="24" height="22" rx="2" fill="url(#' + k + ')"/><rect x="25" y="23" width="10" height="7" fill="url(#' + k + ')"/><rect x="3" y="30" width="54" height="60" rx="5" fill="url(#' + g + ')" stroke="#fff" stroke-opacity=".5"/><rect x="14" y="52" width="32" height="18" fill="#F3EADB" opacity=".9"/><rect x="7" y="34" width="4" height="52" rx="2" fill="#fff" opacity=".55"/></svg>';
    else if (kind === 'round') svg = '<svg viewBox="0 0 60 86"><defs>' + glassG(g, c1, c2) + GOLDG(k) + '</defs><rect x="22" y="2" width="16" height="18" rx="3" fill="url(#' + k + ')"/><rect x="26" y="19" width="8" height="8" fill="url(#' + k + ')"/><ellipse cx="30" cy="56" rx="27" ry="29" fill="url(#' + g + ')" stroke="#fff" stroke-opacity=".5"/><ellipse cx="20" cy="46" rx="5" ry="12" fill="#fff" opacity=".45"/></svg>';
    else if (kind === 'tall') svg = '<svg viewBox="0 0 34 110"><defs>' + glassG(g, c1, c2) + '</defs><rect x="9" y="2" width="16" height="26" rx="3" fill="#111"/><rect x="2" y="28" width="30" height="80" rx="4" fill="url(#' + g + ')" stroke="#fff" stroke-opacity=".45"/><rect x="7" y="62" width="20" height="20" fill="#fff" opacity=".85"/><rect x="5" y="32" width="3" height="72" rx="1.5" fill="#fff" opacity=".5"/></svg>';
    else if (kind === 'jar') svg = '<svg viewBox="0 0 64 50"><defs>' + GOLDG(k) + '<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset=".35" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><rect x="4" y="18" width="56" height="30" rx="8" fill="url(#' + g + ')"/><rect x="2" y="4" width="60" height="16" rx="6" fill="url(#' + k + ')"/></svg>';
    else if (kind === 'lip') svg = '<svg viewBox="0 0 22 80"><defs>' + GOLDG(k) + '</defs><path d="M5 26 L5 8 Q11 0 17 4 L17 26Z" fill="' + c1 + '"/><rect x="3" y="24" width="16" height="16" fill="url(#' + k + ')"/><rect x="1" y="40" width="20" height="38" rx="2" fill="' + c2 + '"/><rect x="1" y="40" width="20" height="4" fill="url(#' + k + ')"/></svg>';
    else svg = '<svg viewBox="0 0 30 84"><defs>' + glassG(g, c1, c2) + '</defs><rect x="10" y="2" width="10" height="22" rx="5" fill="#2a2a2a"/><rect x="8" y="20" width="14" height="10" fill="#C9A45C"/><rect x="2" y="30" width="26" height="52" rx="7" fill="url(#' + g + ')"/></svg>';
    return svg.replace('<svg ', '<svg class="btl" style="width:' + w + 'cqw" aria-hidden="true" ');
  }
  function masterBtn(i) {
    var m = CONFIG.masters[i]; if (!m) return '';
    var ph = m.photo ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" style="width:100%;height:100%;object-fit:cover">' : '<div class="slot">Фото мастера</div>';
    return '<button class="cmaster" data-i="' + i + '" aria-label="Открыть портфолио: ' + esc(m.name) + '"><div class="ph">' + ph + '<div class="plate"><div class="name">' + esc(m.name) + '</div><div class="spec">' + esc(m.spec) + '</div></div></div></button>';
  }
  var B = bottle, rows = [
    { top: 25, items: [B('tall', '#f2c9c0', '#b86a62', 3.6), B('round', '#f3d6e0', '#c27a92', 7), B('square', '#f6e3c6', '#b8914a', 6.4), B('jar', '#e9b9a8', '#8e1b2f', 6), B('tall', '#d9d0f0', '#7a6aa0', 3.4)] },
    { top: 50, items: [B('square', '#ffd9d9', '#a32a40', 6), masterBtn(0), B('lip', '#a80d1c', '#1a1a1a', 2.6), B('round', '#fff0d0', '#c9a45c', 6.6), masterBtn(1), B('drop', '#e8a070', '#6a2a10', 3.4)] },
    { top: 75, items: [masterBtn(2), B('tall', '#ffe0e6', '#b8334b', 3.4), masterBtn(3), B('square', '#ece6ff', '#8a7ab0', 5.6), masterBtn(4)] },
    { top: 92, items: [B('jar', '#f3eadb', '#c9a45c', 6), B('lip', '#c4141c', '#c9a45c', 2.4), B('round', '#ffd2dc', '#b8334b', 5.6), B('lip', '#8a3a40', '#0b0b0c', 2.4), B('square', '#fff3d2', '#c9a45c', 5.2)] }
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
  var furHero = window.BOHEMA_FUR_HERO || (base + 'img/fur-hero.jpg');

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
