/* لوحة النتائج — تتصل بخدمة النتائج، والتوكن يبقى في هذه الجلسة فقط */

var API_BASE = ''; // مثال بعد التركيب: https://exam-results.<اسمك>.workers.dev

(function () {
  'use strict';

  /* أسماء الأصناف — مكان واحد لتبديل التصميم */
  var CLASS = { num: 'num', hidden: 'hidden' };

  var loginBox = document.getElementById('login-box');
  var panel = document.getElementById('panel');
  var pw = document.getElementById('pw');
  var loginBtn = document.getElementById('login-btn');
  var loginErr = document.getElementById('login-err');
  var examSelect = document.getElementById('exam-select');
  var rows = document.getElementById('rows');
  var summary = document.getElementById('summary');
  var refreshBtn = document.getElementById('refresh');
  var exportBtn = document.getElementById('export');
  var logoutBtn = document.getElementById('logout');

  function api(path) {
    return API_BASE.replace(/\/$/, '') + path;
  }

  function token() {
    try { return sessionStorage.getItem('admin-token') || ''; } catch (e) { return ''; }
  }

  function setToken(t) {
    try { if (t) sessionStorage.setItem('admin-token', t); else sessionStorage.removeItem('admin-token'); } catch (e) { /* تجاهل */ }
  }

  function authHeaders() {
    return { Authorization: 'Bearer ' + token() };
  }

  function showLogin(message) {
    loginBox.classList.remove('hidden');
    panel.classList.add('hidden');
    loginErr.textContent = message || '';
    loginErr.classList.toggle('hidden', !message);
  }

  function showPanel() {
    loginBox.classList.add('hidden');
    panel.classList.remove('hidden');
    loadExams();
  }

  function login() {
    var value = pw.value.trim();
    if (!value) { showLogin('اكتب كلمة السر.'); return; }
    loginBtn.disabled = true;
    fetch(api('/api/admin/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: value })
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        loginBtn.disabled = false;
        if (!res.ok) { showLogin(res.d && res.d.message ? res.d.message : 'تعذّر الدخول.'); return; }
        setToken(res.d.token);
        pw.value = '';
        showPanel();
      })
      .catch(function () {
        loginBtn.disabled = false;
        showLogin('تعذّر الاتصال بالخدمة. تحقق من الرابط في exam-engine.js.');
      });
  }

  function loadExams() {
    fetch(api('/api/admin/exams'), { headers: authHeaders() })
      .then(function (r) {
        if (r.status === 401) { setToken(''); showLogin('انتهت الجلسة، ادخل من جديد.'); return null; }
        return r.json();
      })
      .then(function (d) {
        if (!d) return;
        examSelect.innerHTML = '';
        var all = document.createElement('option');
        all.value = '';
        all.textContent = 'كل الامتحانات';
        examSelect.appendChild(all);
        (d.exams || []).forEach(function (e) {
          var o = document.createElement('option');
          o.value = e.id;
          o.textContent = e.title + ' (' + e.attempts + ' محاولة)';
          examSelect.appendChild(o);
        });
        loadAttempts();
      })
      .catch(function () { showLogin('تعذّر تحميل الامتحانات.'); });
  }

  function loadAttempts() {
    var exam = examSelect.value;
    var qs = exam ? '?exam=' + encodeURIComponent(exam) : '';
    fetch(api('/api/admin/attempts' + qs), { headers: authHeaders() })
      .then(function (r) {
        if (r.status === 401) { setToken(''); showLogin('انتهت الجلسة، ادخل من جديد.'); return null; }
        return r.json();
      })
      .then(function (d) {
        if (!d) return;
        var list = d.attempts || [];
        rows.innerHTML = '';
        var submitted = 0;
        list.forEach(function (a) {
          var tr = document.createElement('tr');
          var cells = [
            a.name,
            a.exam_title,
            a.score == null ? '—' : a.score + ' / ' + a.total,
            shortDate(a.started_at),
            a.submitted_at ? shortDate(a.submitted_at) : 'لم يسلّم'
          ];
          cells.forEach(function (c, i) {
            var td = document.createElement('td');
            td.textContent = c;
            if (i === 2) td.className = CLASS.num;
            tr.appendChild(td);
          });
          if (a.submitted_at) submitted++;
          rows.appendChild(tr);
        });
        summary.textContent = list.length ? (list.length + ' محاولة، منها ' + submitted + ' مسلَّمة.') : 'لا توجد محاولات بعد.';
      })
      .catch(function () { summary.textContent = 'تعذّر تحميل النتائج.'; });
  }

  function shortDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function exportCsv() {
    var exam = examSelect.value;
    var qs = exam ? '?exam=' + encodeURIComponent(exam) : '';
    fetch(api('/api/admin/export' + qs), { headers: authHeaders() })
      .then(function (r) {
        if (r.status === 401) { setToken(''); showLogin('انتهت الجلسة، ادخل من جديد.'); return null; }
        return r.blob();
      })
      .then(function (blob) {
        if (!blob) return;
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'results-' + (exam || 'all') + '.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
      });
  }

  loginBtn.addEventListener('click', login);
  pw.addEventListener('keydown', function (e) { if (e.key === 'Enter') login(); });
  refreshBtn.addEventListener('click', loadAttempts);
  examSelect.addEventListener('change', loadAttempts);
  exportBtn.addEventListener('click', exportCsv);
  logoutBtn.addEventListener('click', function () { setToken(''); showLogin(''); });

  if (token()) showPanel(); else showLogin('');
})();
