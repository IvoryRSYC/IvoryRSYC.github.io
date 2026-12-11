/* ShelfRadar portfolio — progressive enhancement only; the page reads fine without JS (English). */
(function () {
  'use strict';

  var KEY = 'ivoryrsyc.lang';
  var root = document.documentElement;
  var META = window.PF_META || {};

  function currentLang() {
    return root.getAttribute('data-ui') === 'ko' ? 'ko' : 'en';
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  }

  /* ---------- Language ---------- */
  function applyLang(lang, persist) {
    if (lang !== 'en' && lang !== 'ko') lang = 'en';
    root.setAttribute('data-ui', lang);
    root.setAttribute('lang', lang);
    var m = META[lang];
    if (m) {
      document.title = m.title;
      setMeta('meta[name="description"]', 'content', m.description);
      setMeta('meta[property="og:title"]', 'content', m.title);
      setMeta('meta[property="og:description"]', 'content', m.description);
      setMeta('meta[property="og:locale"]', 'content', lang === 'ko' ? 'ko_KR' : 'en_US');
    }
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === lang));
    }
    if (persist) {
      try { localStorage.setItem(KEY, lang); } catch (e) { /* storage blocked */ }
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* file:// or old browser */ }
    }
    hideTip();
    labelTables();
  }

  function initLang() {
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (ev) {
        applyLang(ev.currentTarget.getAttribute('data-set-lang'), true);
      });
    }
    applyLang(currentLang(), false);
  }

  /* ---------- Header hairline + Mobile menu ---------- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.pageYOffset > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var menuBtn = document.querySelector('.menu-btn');
    var mnav = document.getElementById('mnav');
    if (!menuBtn || !mnav) return;

    function setMenu(open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) mnav.removeAttribute('hidden');
      else mnav.setAttribute('hidden', '');
    }

    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    var links = mnav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () { setMenu(false); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) setMenu(false);
    });
  }

  /* ---------- Stacked tables on phones: label each cell with its visible column header ---------- */
  function labelTables() {
    var tables = document.querySelectorAll('table.stack');
    for (var i = 0; i < tables.length; i++) {
      var tbl = tables[i];
      tbl.setAttribute('role', 'table');
      var heads = tbl.querySelectorAll('thead th');
      var groups = tbl.querySelectorAll('thead, tbody');
      for (var g = 0; g < groups.length; g++) groups[g].setAttribute('role', 'rowgroup');
      for (var h = 0; h < heads.length; h++) heads[h].setAttribute('role', 'columnheader');
      var rows = tbl.querySelectorAll('tr');
      for (var r = 0; r < rows.length; r++) {
        rows[r].setAttribute('role', 'row');
        var cells = rows[r].children;
        for (var c = 0; c < cells.length; c++) {
          var cell = cells[c];
          if (cell.tagName === 'TD') {
            cell.setAttribute('role', 'cell');
            var label = heads[c] ? (heads[c].innerText || heads[c].textContent || '').replace(/\s+/g, ' ').trim() : '';
            cell.setAttribute('data-label', label);
          } else if (cell.getAttribute('scope') === 'row') {
            cell.setAttribute('role', 'rowheader');
          }
        }
      }
    }
  }

  /* ---------- Tabs (WAI-ARIA tabs pattern, automatic activation) ---------- */
  function initTabs(container) {
    var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      var tools = container.querySelectorAll('[data-for-panel]');
      for (var i = 0; i < tools.length; i++) {
        tools[i].classList.toggle('is-hidden', tools[i].getAttribute('data-for-panel') !== tab.getAttribute('aria-controls'));
      }
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (ev) {
        var next = null;
        if (ev.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
        else if (ev.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
        else if (ev.key === 'Home') next = tabs[0];
        else if (ev.key === 'End') next = tabs[tabs.length - 1];
        if (next) { ev.preventDefault(); select(next, true); }
      });
    });
    var selected = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    select(selected, false);
  }

  /* ---------- CSV -> table (values inserted with textContent only) ---------- */
  function parseCSV(text) {
    var rows = [], row = [], field = '', i = 0, quoted = false;
    text = text.replace(/^\uFEFF/, '');
    while (i < text.length) {
      var c = text.charAt(i);
      if (quoted) {
        if (c === '"') {
          if (text.charAt(i + 1) === '"') { field += '"'; i += 2; continue; }
          quoted = false; i++; continue;
        }
        field += c; i++; continue;
      }
      if (c === '"') { quoted = true; i++; continue; }
      if (c === ',') { row.push(field); field = ''; i++; continue; }
      if (c === '\r') { i++; continue; }
      if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; i++; continue; }
      field += c; i++;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1 || (r[0] || '').trim() !== ''; });
  }

  var NUMERIC = /^[-+−]?\$?\d[\d,]*(\.\d+)?%?$/;

  function buildTable(rows, caption) {
    var table = document.createElement('table');
    table.className = 'csv-table';
    if (caption) {
      var cap = document.createElement('caption');
      cap.className = 'is-hidden';
      cap.textContent = caption;
      table.appendChild(cap);
    }
    var thead = document.createElement('thead');
    var hr = document.createElement('tr');
    (rows[0] || []).forEach(function (h) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.textContent = h;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var statusCol = (rows[0] || []).indexOf('status');
    var tbody = document.createElement('tbody');
    rows.slice(1).forEach(function (r) {
      var tr = document.createElement('tr');
      if (statusCol > -1 && r[statusCol] === 'REVIEW') tr.className = 'is-review';
      r.forEach(function (v) {
        var td = document.createElement('td');
        td.textContent = v;
        if (NUMERIC.test(v.trim())) td.className = 'n';
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    return table;
  }

  function initCsv(pre) {
    var rows = parseCSV(pre.textContent || '');
    if (rows.length < 2) return;
    var wrap = document.createElement('div');
    wrap.className = 'csv-table-wrap';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', pre.getAttribute('aria-label') || 'CSV table');
    wrap.appendChild(buildTable(rows, pre.getAttribute('aria-label')));
    pre.parentNode.insertBefore(wrap, pre);
    pre.classList.add('is-hidden');

    var toggle = document.getElementById(pre.getAttribute('data-view-toggle'));
    if (toggle) {
      toggle.hidden = false;
      toggle.setAttribute('aria-pressed', 'false');
      toggle.addEventListener('click', function () {
        var raw = toggle.getAttribute('aria-pressed') !== 'true';
        toggle.setAttribute('aria-pressed', String(raw));
        wrap.classList.toggle('is-hidden', raw);
        pre.classList.toggle('is-hidden', !raw);
      });
    }
  }

  /* ---------- Copy (element id or literal text) ---------- */
  function say(statusEl, ok) {
    while (statusEl.firstChild) statusEl.removeChild(statusEl.firstChild);
    var en = document.createElement('span');
    en.setAttribute('lang', 'en');
    en.textContent = ok ? 'Copied.' : 'Copy failed — select the text manually';
    var ko = document.createElement('span');
    ko.setAttribute('lang', 'ko');
    ko.textContent = ok ? '복사했습니다.' : '복사 실패 — 직접 선택해 주세요';
    statusEl.appendChild(en);
    statusEl.appendChild(ko);
    statusEl.classList.toggle('is-fail', !ok);
    window.clearTimeout(statusEl._t);
    statusEl._t = window.setTimeout(function () {
      while (statusEl.firstChild) statusEl.removeChild(statusEl.firstChild);
    }, 2600);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function initCopy(btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-copy');
      var statusEl = document.getElementById(btn.getAttribute('data-status'));
      if (!target || !statusEl) return;
      var src = document.getElementById(target);
      var text = src ? (src.textContent || '').replace(/^\uFEFF/, '') : target;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { say(statusEl, true); },
          function () { say(statusEl, fallbackCopy(text)); }
        );
      } else {
        say(statusEl, fallbackCopy(text));
      }
    });
  }

  /* ---------- Scrollspy for the case index ---------- */
  function initSpy() {
    var links = document.querySelectorAll('.case-index a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var byId = {};
    var targets = [];
    for (var i = 0; i < links.length; i++) {
      var id = links[i].getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) { byId[id] = links[i]; targets.push(el); }
    }
    function mark(id) {
      for (var k in byId) {
        if (Object.prototype.hasOwnProperty.call(byId, k)) {
          if (k === id) byId[k].setAttribute('aria-current', 'true');
          else byId[k].removeAttribute('aria-current');
        }
      }
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px', threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- Chart tooltip (hover + keyboard focus; values also printed) ---------- */
  var tip = null;
  function hideTip() { if (tip) tip.hidden = true; }
  function placeTip(x, y) {
    var pad = 12;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(Math.max(8, x + pad), window.innerWidth - w - 8);
    var top = y - h - pad;
    if (top < 8) top = y + pad + 8;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function showTip(row, x, y) {
    var text = row.getAttribute('data-tip-' + currentLang());
    if (!text) return;
    tip.textContent = text;
    tip.hidden = false;
    placeTip(x, y);
  }
  function initTips() {
    var rows = document.querySelectorAll('[data-tip-en]');
    if (!rows.length) return;
    tip = document.createElement('div');
    tip.className = 'viz-tip';
    tip.setAttribute('aria-hidden', 'true');
    tip.hidden = true;
    document.body.appendChild(tip);
    Array.prototype.forEach.call(rows, function (row) {
      row.addEventListener('pointermove', function (e) { showTip(row, e.clientX, e.clientY); });
      row.addEventListener('pointerleave', hideTip);
      row.addEventListener('focus', function () {
        var r = row.getBoundingClientRect();
        showTip(row, r.left + Math.min(r.width / 2, 160), r.top);
      });
      row.addEventListener('blur', hideTip);
    });
    window.addEventListener('scroll', hideTip, { passive: true });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
  }

  function init() {
    initLang();
    initHeader();
    Array.prototype.forEach.call(document.querySelectorAll('[data-csv]'), initCsv);
    Array.prototype.forEach.call(document.querySelectorAll('.preview'), initTabs);
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), initCopy);
    initSpy();
    initTips();
    root.classList.add('js');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
