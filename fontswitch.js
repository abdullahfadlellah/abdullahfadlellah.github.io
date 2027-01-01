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
  var K = 'dr_chem_route_v1';
  var initialHash = (typeof location !== 'undefined' ? location.hash : '') || '';
  var armed = false;

  function save(o){ try{ if (armed && o && o.v) localStorage.setItem(K, JSON.stringify(o)); }catch(e){} }

  function wrap(name, make){
    try{
      var fn = window[name];
      if (typeof fn !== 'function' || fn.__drWrapped) return;
      var w = function(){ var o = make.apply(null, arguments); save(o); return fn.apply(this, arguments); };
      w.__drWrapped = true;
      window[name] = w;
    }catch(e){}
  }
  function arm(){
    wrap('goHome', function(){ return { v: 'home' }; });
    wrap('openCategory', function(id){ return { v: 'category', cat: id }; });
    wrap('openLesson', function(n, fromHistory, page){ var o = { v: 'reader', lesson: Number(n) }; if (page) o.page = Number(page); return o; });
    wrap('openFinalReview', function(){ return { v: 'final' }; });
    wrap('openIdea', function(idx){ return { v: 'idea', i: Number(idx) || 0 }; });
    armed = true;
  }

  function parseHash(h){
    var m = (h || '').match(/^#\/([A-Za-z]+)(?:\/([^\/]+))?(?:\/([^\/]+))?/);
    if (!m) return null;
    var st = { v: m[1] };
    if (m[1] === 'category' && m[2]) st.cat = decodeURIComponent(m[2]);
    if (m[1] === 'reader' && m[2]) { st.lesson = Number(m[2]); if (m[3]) st.page = Number(m[3]); }
    if (m[1] === 'idea' && m[2] != null) st.i = Number(m[2]) || 0;
    return st;
  }
  function navHash(st){
    var h = '#/' + (st && st.v ? st.v : 'home');
    if (st && st.cat) h += '/' + st.cat;
    if (st && st.lesson) h += '/' + st.lesson;
    if (st && st.v === 'idea' && st.i != null) h += '/' + st.i;
    return h;
  }
  function target(){
    var st = parseHash(initialHash);
    if (st && st.v && st.v !== 'home') return st;
    try{
      var raw = localStorage.getItem(K);
      if (raw) { var s2 = JSON.parse(raw); if (s2 && s2.v && s2.v !== 'home') return s2; }
    }catch(e){}
    return null;
  }
  function restore(){
    try{
      if (typeof window.navApply !== 'function') return;
      var st = target();
      if (!st) return;
      window.navApply(st);
      try{ if (location.hash !== navHash(st)) history.replaceState(st, '', location.pathname + location.search + navHash(st)); }catch(e){}
    }catch(e){}
  }
  function boot(){
    restore();
    setTimeout(restore, 700);
    setTimeout(function(){ restore(); arm(); }, 1500);
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
