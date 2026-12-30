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
    if (typeof window.showToast === 'function') {
      try {
        window.showToast('font', 'تم تغيير الخط',
          on ? 'الخط بقى خط مستر عبد الله فضل الله في كل صفحات المنصة، والاختيار محفوظ على جهازك.'
             : 'رجعنا لخط المنصة الأساسي، والاختيار محفوظ على جهازك.', 'success');
      } catch (e) {}
    }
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
