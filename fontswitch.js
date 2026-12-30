(function () {
  'use strict';
  var KEY = 'dr_chem_font';
  var FACE_ID = 'abdullahFontFaces';
  function isOn() { try { return localStorage.getItem(KEY) === 'abdullah'; } catch (e) { return false; } }
  function base() { return location.pathname.indexOf('/lessons/') > -1 ? '../' : ''; }
  function loadFaces() {
    if (document.getElementById(FACE_ID)) return;
    var l = document.createElement('link');
    l.id = FACE_ID; l.rel = 'stylesheet'; l.type = 'text/css';
    l.href = base() + 'fonts/abdullah.css';
    document.head.appendChild(l);
  }
  function sync() {
    var on = isOn();
    var btns = document.querySelectorAll('[data-font-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('title', on ? 'الخط الحالي: خط مستر عبد الله — اضغط لترجع لخط المنصة' : 'الخط الحالي: خط المنصة — اضغط لتستخدم خط مستر عبد الله');
      var lbl = b.querySelector('[data-font-label]');
      if (lbl) lbl.textContent = on ? 'خطي' : 'الخط';
      if (on) b.classList.add('font-switch-on'); else b.classList.remove('font-switch-on');
    }
  }
  function apply() {
    var on = isOn();
    document.documentElement.setAttribute('data-font', on ? 'abdullah' : 'site');
    if (on) loadFaces();
    sync();
  }
  window.toggleSiteFont = function () {
    var on = !isOn();
    try { localStorage.setItem(KEY, on ? 'abdullah' : 'site'); } catch (e) {}
    apply();
  };
  window.setSiteFont = function (v) {
    try { localStorage.setItem(KEY, v === 'abdullah' ? 'abdullah' : 'site'); } catch (e) {}
    apply();
  };
  try {
    if (location.search.indexOf('font=abdullah') > -1) localStorage.setItem(KEY, 'abdullah');
    else if (location.search.indexOf('font=site') > -1) localStorage.setItem(KEY, 'site');
  } catch (e) {}
  apply();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync); else sync();
})();


/* ---------- استرجاع الصفحة الحالية بعد التحديث (dr_chem_route_restore) ---------- */
(function(){
  var initialHash = (typeof location !== 'undefined' ? location.hash : '') || '';
  function navHash(st){
    var h = '#/' + (st && st.v ? st.v : 'home');
    if (st && st.cat) h += '/' + st.cat;
    if (st && st.lesson) h += '/' + st.lesson;
    return h;
  }
  function restore(){
    try{
      if (typeof window.navApply !== 'function') return;
      var h = initialHash || location.hash || '';
      var m = h.match(/^#\/([A-Za-z]+)(?:\/([^\/]+))?(?:\/([^\/]+))?/);
      if (!m) return;
      var v = m[1];
      if (v === 'home') { if (typeof window.goHome === 'function') window.goHome(true); return; }
      var st = { v: v };
      if (v === 'category' && m[2]) st.cat = decodeURIComponent(m[2]);
      if (v === 'reader' && m[2]) { st.lesson = Number(m[2]); if (m[3]) st.page = Number(m[3]); }
      window.navApply(st);
      try {
        if (location.hash !== navHash(st)) history.replaceState(st, '', location.pathname + location.search + navHash(st));
      } catch (e) {}
    } catch(e){}
  }
  function boot(){ restore(); setTimeout(restore, 700); setTimeout(restore, 1600); }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
