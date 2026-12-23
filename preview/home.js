/* الرئيسية: بوابة الاسم والصف، ثم امتحانات الصف */

(function () {
  'use strict';

  /* أسماء الأصناف — مكان واحد لتبديل التصميم */
  var CLASS = { card: 'card', meta: 'meta', start: 'start', muted: 'muted', error: 'error' };

  var box = document.getElementById('exam-list');
  var gate = document.getElementById('gate');
  var gateName = document.getElementById('gate-name');
  var gateGrade = document.getElementById('gate-grade');
  var gateBtn = document.getElementById('gate-btn');
  var gateErr = document.getElementById('gate-err');
  var welcomeName = document.getElementById('welcome-name');
  var welcomeGrade = document.getElementById('welcome-grade');
  var badgeGrade = document.getElementById('badge-grade');
  var userBadge = document.getElementById('user-badge');
  var examsSub = document.getElementById('exams-sub');

  /* الصفوف: تُبنى من هذه القائمة، فإضافة صف = سطر واحد */
  var GRADES = [
    { group: 'المرحلة الابتدائية', names: ['الأول الابتدائي','الثاني الابتدائي','الثالث الابتدائي','الرابع الابتدائي','الخامس الابتدائي','السادس الابتدائي'] },
    { group: 'المرحلة الإعدادية', names: ['الأول الإعدادي','الثاني الإعدادي','الثالث الإعدادي'] },
    { group: 'المرحلة الثانوية', names: ['الصف الأول الثانوي','الصف الثاني الثانوي','الصف الثالث الثانوي'] }
  ];

  function fillGrades() {
    GRADES.forEach(function (g) {
      var og = document.createElement('optgroup');
      og.label = g.group;
      g.names.forEach(function (n) {
        var o = document.createElement('option');
        o.value = n;
        o.textContent = n;
        og.appendChild(o);
      });
      gateGrade.appendChild(og);
    });
  }

  var profile = null;
  var allExams = [];
  var showAll = false;

  function readProfile() {
    try {
      var raw = localStorage.getItem('student');
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (!p || !p.name || !p.grade) return null;
      return p;
    } catch (e) { return null; }
  }

  function saveProfile(p) {
    try { localStorage.setItem('student', JSON.stringify(p)); } catch (e) { /* تجاهل */ }
  }

  function openGate(prefill) {
    if (prefill) {
      gateName.value = prefill.name || '';
      gateGrade.value = prefill.grade || '';
    }
    gate.classList.remove('hidden');
    document.body.classList.add('gated');
    setTimeout(function () { gateName.focus(); }, 60);
  }

  function closeGate() {
    gate.classList.add('hidden');
    document.body.classList.remove('gated');
  }

  function applyProfile() {
    welcomeName.textContent = profile.name;
    welcomeGrade.textContent = profile.grade;
    badgeGrade.textContent = profile.grade;
    renderExams();
  }

  function submitGate() {
    var name = gateName.value.trim();
    var grade = gateGrade.value;
    if (name.length < 3) {
      gateErr.textContent = 'اكتب اسمك كاملاً (ثلاث كلمات على الأقل).';
      gateErr.classList.remove('hidden');
      return;
    }
    if (!grade) {
      gateErr.textContent = 'اختر صفك الدراسي.';
      gateErr.classList.remove('hidden');
      return;
    }
    gateErr.classList.add('hidden');
    profile = { name: name, grade: grade };
    saveProfile(profile);
    closeGate();
    applyProfile();
  }

  function card(exam, file) {
    var a = document.createElement('a');
    a.className = CLASS.card;
    a.href = 'exam.html?e=' + encodeURIComponent(file);
    a.style.textDecoration = 'none';
    a.style.color = 'inherit';

    var h = document.createElement('h3');
    h.textContent = exam.title || file;
    a.appendChild(h);

    var meta = document.createElement('p');
    meta.className = CLASS.meta;
    var parts = [];
    if (exam.subject) parts.push(exam.subject);
    if (exam.grade) parts.push(exam.grade);
    parts.push(((exam.questions || []).length) + ' أسئلة');
    parts.push((exam.marks || (exam.questions || []).length) + ' درجات');
    parts.forEach(function (t) {
      var s = document.createElement('span');
      s.textContent = t;
      meta.appendChild(s);
    });
    a.appendChild(meta);

    var go = document.createElement('span');
    go.className = CLASS.start;
    go.textContent = 'ابدأ الامتحان';
    a.appendChild(go);

    return a;
  }

  function matchesGrade(exam) {
    if (!profile) return true;
    if (!exam.grade) return true;
    if (exam.grade === 'كل الصفوف') return true;
    return exam.grade === profile.grade;
  }

  function renderExams() {
    box.innerHTML = '';
    var list = showAll ? allExams : allExams.filter(matchesGrade);

    if (!list.length) {
      var p = document.createElement('p');
      p.className = CLASS.muted;
      p.textContent = 'لا توجد امتحانات منشورة لصفك بعد.';
      box.appendChild(p);

      if (allExams.length) {
        var b = document.createElement('button');
        b.className = 'secondary-btn';
        b.type = 'button';
        b.textContent = 'اعرض كل الامتحانات';
        b.addEventListener('click', function () { showAll = true; renderExams(); });
        box.appendChild(b);
      }
      return;
    }

    list.forEach(function (item) { box.appendChild(card(item.exam, item.file)); });

    if (examsSub) {
      examsSub.textContent = showAll
        ? 'كل الامتحانات المنشورة.'
        : 'امتحانات ' + (profile ? profile.grade : 'صفك') + '.';
    }
  }

  function loadExams() {
    fetch('exams.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('list');
        return r.json();
      })
      .then(function (files) {
        if (!Array.isArray(files) || !files.length) {
          box.innerHTML = '<p class="' + CLASS.muted + '">لا توجد امتحانات منشورة بعد.</p>';
          return;
        }
        var pending = files.length;
        var items = new Array(files.length);
        files.forEach(function (file, i) {
          fetch(file + '.json', { cache: 'no-cache' })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (exam) { items[i] = exam ? { exam: exam, file: file } : null; })
            .catch(function () { items[i] = null; })
            .then(function () {
              pending--;
              if (pending === 0) {
                allExams = items.filter(Boolean);
                renderExams();
              }
            });
        });
      })
      .catch(function () {
        box.innerHTML = '<p class="' + CLASS.error + '">تعذّر تحميل قائمة الامتحانات. حدّث الصفحة بعد قليل.</p>';
      });
  }

  fillGrades();
  gateBtn.addEventListener('click', submitGate);
  gateName.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitGate(); });
  userBadge.addEventListener('click', function () { openGate(profile); });

  profile = readProfile();
  if (profile) { closeGate(); applyProfile(); }
  else { openGate(null); }

  loadExams();
})();
