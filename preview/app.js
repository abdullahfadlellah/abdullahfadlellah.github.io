/* منصة د. عبد الله فضل الله — معاينة: صفوف، مجموعات، بنك أسئلة، تدريب واختبار عشوائي، اشتراك بكود */

(function () {
  'use strict';

  var DATA = 'data/';
  var VIEW = document.getElementById('view');

  /* ================= حالة الطالب ================= */
  function student() {
    try { return JSON.parse(localStorage.getItem('student') || 'null'); } catch (e) { return null; }
  }
  function saveStudent(patch) {
    var s = student() || {};
    for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) s[k] = patch[k];
    try {
      localStorage.setItem('student', JSON.stringify(s));
      localStorage.setItem('student-name', s.name && s.name !== 'زائر' ? s.name : '');
    } catch (e) {}
    return s;
  }
  function isMember() {
    var s = student();
    return !!(s && s.active && s.gradeId);
  }
  function myGradeId() {
    var s = student();
    return s && s.gradeId ? s.gradeId : null;
  }

  /* ================= الاتصال بالخادم ================= */
  var API = 'https://exam-results.chemistabdullahfadlellah.workers.dev';
  /* رقم واتساب مستر عبد الله وبريده — مكان واحد للتعديل */
  var CONTACT = { whatsapp: '201099175878', email: 'chemistabdullahfadlellah@gmail.com' };

  function role() {
    var s = student();
    if (!s || !s.active) return null;
    return s.mode === 'subscriber' ? 'subscriber' : 'visitor';
  }
  function isSubscriber() { return role() === 'subscriber'; }

  function apiRegister(payload) {
    return fetch(API + '/api/register', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().then(function (d) { return { ok: r.ok, data: d || {} }; });
    }).catch(function () {
      return { ok: false, data: { error: 'تعذّر الاتصال بالخادم. راجع الإنترنت وحاول مرة أخرى.' } };
    });
  }

  function apiBank(gid) {
    var s = student() || {};
    if (!s.token) return Promise.resolve(null);
    return fetch(API + '/api/bank?grade=' + encodeURIComponent(gid), {
      headers: { authorization: 'Bearer ' + s.token }
    }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  /* ================= التحديثات ================= */
  var UPDATES = [
    { date: '2026-12-28', title: 'بنك أسئلة الصف الأول الثانوي — الوحدة الأولى: الماء', note: '١٠ أسئلة بتصحيح فوري وتفسير لكل إجابة.' },
    { date: '2026-12-28', title: 'المنصة بشكلها الجديد', note: 'أقسام المحتوى وبنك الأسئلة واختبار الحفظ في مكان واحد.' }
  ];

  /* ================= أيقونات ================= */
  var P = {
    videos: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5L10 15.5z"/>',
    notes: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z"/>',
    pdfs: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    drills: '<path d="M4 7h11M4 12h11M4 17h7"/><path d="m17 15 3 2.5-3 2.5z"/>',
    bank: '<path d="M12 3 3 8l9 5 9-5z"/><path d="M7 11v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5"/>',
    exams: '<path d="M9 4h6a2 2 0 0 1 2 2v14l-5-3-5 3V6a2 2 0 0 1 2-2z"/><path d="m9 11 2 2 4-4"/>',
    grade: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
  };

  function svg(name, size) {
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      P[name] + '</svg>';
  }

  /* ================= أدوات ================= */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function loadJSON(url) {
    return fetch(url, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var cache = { grades: null, banks: {} };

  function loadGrades() {
    if (cache.grades) return Promise.resolve(cache.grades);
    return loadJSON(DATA + 'grades.json').then(function (d) { cache.grades = d; return d; });
  }
  function loadBank(gid) {
    if (Object.prototype.hasOwnProperty.call(cache.banks, gid)) return Promise.resolve(cache.banks[gid]);
    function local() {
      return loadJSON(DATA + 'bank-' + gid + '.json').then(function (b) {
        cache.banks[gid] = b && b.questions && b.questions.length ? b : null;
        return cache.banks[gid];
      });
    }
    if (isSubscriber()) {
      return apiBank(gid).then(function (d) {
        if (d && d.questions && d.questions.length) { cache.banks[gid] = d; return d; }
        return local();
      });
    }
    return local();
  }
  function gradeById(d, id) {
    if (!d || !d.grades) return null;
    for (var i = 0; i < d.grades.length; i++) if (d.grades[i].id === id) return d.grades[i];
    return null;
  }
  function libraryOf(d, gid, group) {
    return (d.library || []).filter(function (it) { return it.grade === gid && it.group === group; });
  }
  function gradeName(d, gid) { var g = gradeById(d, gid); return g ? g.name : ''; }

  /* ================= الترويسة والشريط ================= */
  function initTheme() {
    var btn = document.getElementById('theme-btn');
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    if (saved === 'dark') document.body.classList.add('dark');
    if (!btn) return;
    function sync() {
      var dark = document.body.classList.contains('dark');
      btn.setAttribute('aria-label', dark ? 'الوضع النهاري' : 'الوضع الليلي');
      btn.setAttribute('title', dark ? 'الوضع النهاري' : 'الوضع الليلي');
    }
    sync();
    btn.addEventListener('click', function () {
      document.body.classList.toggle('dark');
      try { localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
      sync();
    });
  }

  function refreshChrome(active) {
    var s = student();
    var badge = document.getElementById('badge-grade');
    if (badge) badge.textContent = s && s.grade ? s.grade : 'اختر صفك';

    var gid = s && s.gradeId ? s.gradeId : null;
    var member = isMember();
    var bank = document.getElementById('bn-bank');
    var quiz = document.getElementById('bn-quiz');
    if (bank) bank.href = gid ? '#/bank/' + gid : '#/grades';
    if (quiz) quiz.href = gid ? '#/quiz/' + gid + '/10' : '#/grades';

    document.querySelectorAll('.nav-links a, .bottom-nav a').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === active);
    });
  }

  /* ================= اختيار الصف ================= */
  var picker = null;
  function initPicker(data) {
    var modal = document.getElementById('grade-modal');
    if (!modal || picker) return picker;
    var nameIn = document.getElementById('pick-name');
    var mobileIn = document.getElementById('pick-mobile');
    var waIn = document.getElementById('pick-wa');
    var codeIn = document.getElementById('pick-code');
    var gradeSel = document.getElementById('pick-grade');
    var err = document.getElementById('pick-err');
    var go = document.getElementById('pick-go');
    var cancel = document.getElementById('pick-cancel');
    var subFields = document.getElementById('sub-fields');
    var mVisitor = document.getElementById('mode-visitor');
    var mSub = document.getElementById('mode-subscriber');
    var mode = 'visitor';
    var s = student();

    if (s && s.name && s.name !== 'زائر') nameIn.value = s.name;
    if (s && s.mobile) mobileIn.value = s.mobile;

    if (gradeSel.options.length < 2) {
      data.grades.forEach(function (g) {
        var o = document.createElement('option');
        o.value = g.id; o.textContent = g.name;
        gradeSel.appendChild(o);
      });
    }

    function fail(msg) { err.textContent = msg; err.classList.remove('hidden'); }

    function setMode(m) {
      mode = m;
      if (mVisitor) mVisitor.classList.toggle('on', m === 'visitor');
      if (mSub) mSub.classList.toggle('on', m === 'subscriber');
      if (subFields) subFields.classList.toggle('hidden', m !== 'subscriber');
    }

    if (mVisitor) mVisitor.addEventListener('click', function () { setMode('visitor'); });
    if (mSub) mSub.addEventListener('click', function () { setMode('subscriber'); });

    function open(gid, wantMode) {
      err.classList.add('hidden');
      if (gid) gradeSel.value = gid;
      else if (s && s.gradeId) gradeSel.value = s.gradeId;
      setMode(wantMode || (s && s.mode === 'subscriber' ? 'subscriber' : 'visitor'));
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
    }

    go.addEventListener('click', function () {
      err.classList.add('hidden');
      var gid = gradeSel.value;
      var name = nameIn.value.trim();
      var mobile = mobileIn.value.replace(/[\s-]/g, '');
      if (!gid) return fail('اختر صفك الدراسي.');
      if (name.length < 3) return fail('اكتب اسم الطالب كاملاً.');
      if (!/^01[0125][0-9]{8}$/.test(mobile)) return fail('رقم الموبايل غير صحيح.');

      var payload = { name: name, mobile: mobile, mode: mode, gradeId: gid };
      if (mode === 'subscriber') {
        var wa = waIn.value.replace(/[\s-]/g, '');
        var code = codeIn.value.trim().toUpperCase();
        if (!/^01[0125][0-9]{8}$/.test(wa)) return fail('رقم واتساب ولي الأمر غير صحيح.');
        if (!code) return fail('اكتب كود الاشتراك.');
        payload.whatsapp = wa;
        payload.code = code;
      }

      go.disabled = true;
      go.textContent = 'جارٍ الدخول…';
      apiRegister(payload).then(function (res) {
        go.disabled = false;
        go.textContent = 'دخول';
        if (!res.ok) return fail((res.data && res.data.error) || 'تعذّر التسجيل. حاول مرة أخرى.');
        saveStudent({
          name: payload.name,
          mobile: payload.mobile,
          gradeId: gid,
          grade: gradeName(data, gid),
          mode: mode,
          token: res.data.token,
          active: true
        });
        delete cache.banks[gid];
        close();
        location.hash = '#/grade/' + gid;
        route();
      });
    });
    cancel.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });

    picker = { open: open, close: close };
    return picker;
  }

  /* ================= مكوّنات ================= */
  function groupCard(group, count, href, cls) {
    var a = el('a', 'group-card' + (cls ? ' ' + cls : ''));
    a.href = href;
    var ic = el('span', 'g-ico ic-' + group.id);
    ic.innerHTML = svg(group.icon, 23);
    a.appendChild(ic);
    a.appendChild(el('h3', null, group.name));
    a.appendChild(el('span', 'g-count', count));
    return a;
  }

  function lockPanel(gid, opts) {
    opts = opts || {};
    var box = el('div', 'lock');
    var ic = el('span', 'lock-ico');
    ic.innerHTML = svg('lock', 22);
    box.appendChild(ic);
    box.appendChild(el('h3', null, opts.title || 'المحتوى ده مش متوفر إلا للمشترك'));
    box.appendChild(el('p', null, opts.text || 'بنك الأسئلة والاختبارات والامتحانات للمشتركين. اطلب كود من مستر عبد الله واشترك.'));
    var actions = el('div', 'actions');
    if (opts.otherGrade) {
      var go = el('a', 'primary-btn', 'اذهب إلى صفك');
      go.href = '#/grade/' + myGradeId();
      actions.appendChild(go);
    } else {
      var sub = el('a', 'primary-btn', 'اشترك');
      sub.href = '#/request/' + (gid || myGradeId() || '');
      actions.appendChild(sub);
      var have = el('a', 'secondary-btn', 'معايا الكود');
      have.href = '#/join/' + (gid || myGradeId() || '');
      actions.appendChild(have);
      if (opts.sampleHref) {
        var smp = el('a', 'secondary-btn', 'جرّب ٣ أسئلة');
        smp.href = opts.sampleHref;
        actions.appendChild(smp);
      }
    }
    box.appendChild(actions);
    return box;
  }

  function lockedRow(gid, group, otherGrade) {
    var row = el('div', 'locked-row');
    var ic = el('span', 'lr-ico');
    ic.innerHTML = svg('lock', 16);
    row.appendChild(ic);
    row.appendChild(el('span', 'lr-text', 'محتوى ' + group.name + ' متاح للمشتركين'));
    var a = el('a', 'lr-link', otherGrade ? 'صفك المشترك' : 'اشترك');
    a.href = otherGrade ? '#/grade/' + myGradeId() : '#/join/' + gid;
    row.appendChild(a);
    return row;
  }

  function emptyPanel(title, text, btnText, btnHref) {
    var box = el('div', 'empty');
    box.appendChild(el('h3', null, title));
    box.appendChild(el('p', null, text));
    if (btnText) {
      var a = el('a', 'secondary-btn', btnText);
      a.href = btnHref;
      box.appendChild(a);
    }
    return box;
  }

  function pageHead(title, lead) {
    var h = el('div', 'page-head');
    h.appendChild(el('h1', null, title));
    if (lead) h.appendChild(el('p', null, lead));
    return h;
  }

  function sectionHead(group, text) {
    var head = el('div', 'section-head');
    var h2 = el('h2');
    var ic = el('span');
    ic.innerHTML = svg(group.icon, 19);
    h2.appendChild(ic);
    h2.appendChild(document.createTextNode(' ' + group.name));
    head.appendChild(h2);
    head.appendChild(el('p', null, text || group.blurb));
    return head;
  }

  /* ================= الرئيسية ================= */
  function viewHome() {
    var s = student() || {};
    var member = isMember();
    var gid = s.gradeId || null;

    /* صف محفوظ: الشاشة تُغلق، ولا تظهر إلا لمن لم يختر صفه */
    var modal = document.getElementById('grade-modal');
    if (modal && gid) { modal.classList.add('hidden'); document.body.style.overflow = ''; }

    VIEW.innerHTML = '';
    var sec = el('section');
    var c = el('div', 'container');

    /* لافتة الصف */
    var banner = el('div', 'grade-banner');
    var txt = el('div', 'gb-text');
    txt.appendChild(el('span', 'gb-hello', 'أهلاً بك، ' + (s.name && s.name !== 'زائر' ? s.name : 'طالبنا العزيز')));
    txt.appendChild(el('span', 'gb-grade', s.grade || 'اختر صفك الدراسي'));
    if (UPDATES.length) {
      var ann = el('span', 'gb-ann');
      ann.textContent = 'جديد: ' + UPDATES[0].title;
      txt.appendChild(ann);
    }
    txt.appendChild(el('span', 'gb-sub', isSubscriber() ? 'مشترك · محتوى صفك كامل' : (member ? 'زائر · محتوى محدود' : (gid ? 'محتوى الصف' : 'لم تختر صفك بعد'))));
    banner.appendChild(txt);
    var bacts = el('div', 'gb-actions');
    var chg = el('button', 'gb-btn', gid ? 'تغيير الصف' : 'اختر صفك');
    chg.type = 'button';
    chg.addEventListener('click', function () {
      loadGrades().then(function (d) { initPicker(d).open(gid); });
    });
    bacts.appendChild(chg);
    if (gid && !member) {
      var sub = el('a', 'gb-btn', 'اشترك');
      sub.href = '#/join/' + gid;
      bacts.appendChild(sub);
    }
    banner.appendChild(bacts);
    c.appendChild(banner);

    /* آخر التحديثات */
    if (UPDATES.length) {
      var uhead = el('div', 'section-head');
      var uh2 = el('h2');
      var uic = el('span');
      uic.innerHTML = svg('notes', 18);
      uh2.appendChild(uic);
      uh2.appendChild(document.createTextNode(' آخر التحديثات'));
      uhead.appendChild(uh2);
      uhead.appendChild(el('p', null, 'كل جديد يُضاف إلى المنصة يظهر هنا، وأحدثه يظهر إعلاناً في الأعلى.'));
      c.appendChild(uhead);
      var ulist = el('div', 'updates');
      UPDATES.slice(0, 4).forEach(function (u, i) {
        var row = el('div', 'update-row');
        var b = el('div', 'update-body');
        b.appendChild(el('b', null, u.title));
        if (u.note) b.appendChild(el('span', 'update-note', u.note));
        row.appendChild(b);
        row.appendChild(el('span', 'update-date', (u.date || '').slice(0, 10)));
        ulist.appendChild(row);
      });
      c.appendChild(ulist);
    }

    /* أقسام المحتوى */
    var head = el('div', 'section-head');
    var h2 = el('h2');
    var hic = el('span');
    hic.innerHTML = svg('bank', 18);
    h2.appendChild(hic);
    h2.appendChild(document.createTextNode(' أقسام المحتوى التعليمي'));
    head.appendChild(h2);
    head.appendChild(el('p', null, 'كل قسم يفتح صفحته، والمحتوى يُضاف على دفعات.'));
    c.appendChild(head);

    var grid = el('div', 'groups-grid');
    c.appendChild(grid);

    /* اختبر نفسك */
    var qhead = el('div', 'section-head');
    qhead.style.marginTop = '18px';
    var qh2 = el('h2');
    var qic = el('span');
    qic.innerHTML = svg('exams', 18);
    qh2.appendChild(qic);
    qh2.appendChild(document.createTextNode(' اختبار حفظك'));
    qhead.appendChild(qh2);
    qhead.appendChild(el('p', null, 'اختبار حفظ من ١٠ أو ١٥ سؤالاً يُختار عشوائياً من بنك صفك، ودرجة وتصحيح بعد كل محاولة.'));
    c.appendChild(qhead);
    var qbody = el('div', 'item-list');
    c.appendChild(qbody);

    sec.appendChild(c);
    VIEW.appendChild(sec);
    refreshChrome('home');

    loadGrades().then(function (d) {
      if (!d) { grid.appendChild(el('p', 'muted', 'تعذّر تحميل المحتوى.')); return; }

      /* الصفوف لم تُختر بعد: نفتح شاشة الاختيار كما في التصميم الأصلي */
      if (!gid) {
        grid.appendChild(el('p', 'muted', 'اختر صفك أولاً لتظهر أقسام محتواه.'));
        initPicker(d).open(null);
        return;
      }

      loadBank(gid).then(function (bank) {
        var qs = bank && bank.questions ? bank.questions : [];
        var full = member && s.gradeId === gid;
        d.groups.forEach(function (g) {
          var count, href;
          if (g.id === 'bank') { count = qs.length ? qs.length + ' سؤال' : 'لا توجد أسئلة بعد'; href = '#/bank/' + gid; }
          else if (g.id === 'exams') { count = qs.length ? 'من ١٠ أو ١٥ سؤالاً' : 'لا توجد أسئلة بعد'; href = '#/quiz/' + gid + '/10'; }
          else if (g.id === 'iexams') { count = 'امتحان بمؤقت ودرجة'; href = '../exam.html'; }
          else if (g.id === 'drills') { count = qs.length ? 'عشوائي من البنك' : 'لا توجد أسئلة بعد'; href = '#/quiz/' + gid + '/5'; }
          else { var n = libraryOf(d, gid, g.id).length; count = n ? n + ' عنصر' : 'يُضاف قريباً'; href = '#/grade/' + gid + '#g-' + g.id; }
          grid.appendChild(groupCard(g, count, href));
        });

        if (qs.length && full) {
          var a = el('a', 'item-card');
          a.href = '#/quiz/' + gid + '/10';
          var top = el('div', 'item-top');
          top.appendChild(el('h3', null, 'اختبار سريع · ' + Math.min(10, qs.length) + ' أسئلة'));
          a.appendChild(top);
          var meta = el('div', 'pmeta');
          meta.appendChild(el('span', 'pmeta-chip', 'عشوائي لكل محاولة'));
          meta.appendChild(el('span', 'pmeta-chip', 'تصحيح فوري'));
          a.appendChild(meta);
          a.appendChild(el('span', 'item-go', 'ابدأ الاختبار'));
          qbody.appendChild(a);
        } else {
          qbody.appendChild(lockedRow(gid, { name: 'الاختبارات' }, !full && member));
        }
      });
    });
  }

  /* ================= الصفوف ================= */
  function viewGrades() {
    loadGrades().then(function (d) {
      VIEW.innerHTML = '';
      var sec = el('section');
      var c = el('div', 'container');
      c.appendChild(pageHead('الصفوف', 'اختر صفك الدراسي ليظهر لك محتواه فقط.'));
      if (!d) { c.appendChild(el('p', 'muted', 'تعذّر تحميل الصفوف.')); sec.appendChild(c); VIEW.appendChild(sec); return; }

      var s = student();
      var stages = [];
      d.grades.forEach(function (g) { if (stages.indexOf(g.stage) === -1) stages.push(g.stage); });
      stages.forEach(function (stage) {
        var block = el('div', 'stage-block');
        block.appendChild(el('div', 'stage-title', stage));
        var grid = el('div', 'grades-grid');
        d.grades.filter(function (g) { return g.stage === stage; }).forEach(function (g) {
          var a = el('a', 'grade-card' + (s && s.gradeId === g.id ? ' current' : ''));
          a.href = '#/grade/' + g.id;
          var ic = el('span', 'g-ico');
          ic.innerHTML = svg('grade', 20);
          a.appendChild(ic);
          var txt = el('div');
          txt.appendChild(el('h3', null, g.name));
          txt.appendChild(el('span', 'g-sub', 'محتوى الصف'));
          a.appendChild(txt);
          grid.appendChild(a);
        });
        block.appendChild(grid);
        c.appendChild(block);
      });
      sec.appendChild(c);
      VIEW.appendChild(sec);
      refreshChrome('grades');
    });
  }

  /* ================= صفحة الصف ================= */
  function viewGrade(gid) {
    gid = gid || myGradeId();
    if (!gid) { location.hash = '#/grades'; return; }

    loadGrades().then(function (d) {
      var grade = gradeById(d, gid);
      if (!grade) { location.hash = '#/grades'; return; }
      document.title = grade.name + ' · Dr. Chem Abdullah Fadlellah';

      return loadBank(gid).then(function (bank) {
        var s = student() || {};
        var member = isMember();
        var full = member && s.gradeId === gid;
        var otherGrade = member && s.gradeId !== gid;

        VIEW.innerHTML = '';
        var sec = el('section');
        var c = el('div', 'container');

        var banner = el('div', 'grade-banner');
        var txt = el('div', 'gb-text');
        txt.appendChild(el('span', 'gb-hello', 'أهلاً بك، ' + (s.name && s.name !== 'زائر' ? s.name : 'طالبنا العزيز')));
        txt.appendChild(el('span', 'gb-grade', grade.name));
        txt.appendChild(el('span', 'gb-sub', full ? 'اشتراكك نشط على هذا الصف' : 'محتوى الصف'));
        banner.appendChild(txt);
        var bacts = el('div', 'gb-actions');
        var chg = el('button', 'gb-btn', 'تغيير الصف');
        chg.type = 'button';
        chg.addEventListener('click', function () {
          loadGrades().then(function (data) { initPicker(data).open(gid); });
        });
        bacts.appendChild(chg);
        if (!full) {
          var sub = el('a', 'gb-btn', otherGrade ? 'صفك المشترك' : 'اشترك');
          sub.href = otherGrade ? '#/grade/' + s.gradeId : '#/join/' + gid;
          bacts.appendChild(sub);
        }
        banner.appendChild(bacts);
        c.appendChild(banner);

        var qs = bank && bank.questions ? bank.questions : [];
        var hasBank = qs.length > 0;

        var grid = el('div', 'groups-grid');
        grid.style.marginTop = '16px';
        d.groups.forEach(function (g) {
          var count, href;
          if (g.id === 'bank') {
            count = hasBank ? qs.length + ' سؤال' : 'لا توجد أسئلة بعد';
            href = full && hasBank ? '#/bank/' + gid : '#/bank/' + gid;
          } else if (g.id === 'exams') {
            count = hasBank ? 'من ١٠ أو ١٥ سؤالاً' : 'لا توجد أسئلة بعد';
            href = hasBank ? '#/quiz/' + gid + '/10' : '#g-exams';
          } else if (g.id === 'drills') {
            count = hasBank ? 'عشوائي من البنك' : 'لا توجد أسئلة بعد';
            href = hasBank ? '#/quiz/' + gid + '/5' : '#g-drills';
          } else {
            var n = libraryOf(d, gid, g.id).length;
            count = n ? n + ' عنصر' : 'يُضاف قريباً';
            href = '#g-' + g.id;
          }
          grid.appendChild(groupCard(g, count, href));
        });
        c.appendChild(grid);

        /* للمشترك فقط: قفل واحد واضح بدل تكراره في كل قسم */
        if (!full) {
          var lockWrap = el('div');
          lockWrap.style.marginTop = '16px';
          lockWrap.appendChild(lockPanel(gid, otherGrade
            ? { otherGrade: true, title: 'هذا صف آخر', text: 'اشتراكك على ' + s.grade + '. المحتوى الكامل متاح لصفك المشترك.' }
            : { sampleHref: '#/bank/' + gid }));
          c.appendChild(lockWrap);
        }

        /* أقسام المجموعات */
        d.groups.forEach(function (g) {
          var block = el('section', 'group-section');
          block.id = 'g-' + g.id;
          block.appendChild(sectionHead(g));

          if (!full && g.id !== 'bank') {
            block.appendChild(lockedRow(gid, g, otherGrade));
          } else if (g.id === 'videos' || g.id === 'notes' || g.id === 'pdfs') {
            block.appendChild(libraryList(d, gid, g.id));
          } else if (g.id === 'drills') {
            if (!hasBank) block.appendChild(emptyPanel('لا توجد أسئلة لهذا الصف بعد', 'التدريبات تُبنى من بنك أسئلة الصف. أول ما تُضاف الأسئلة يشتغل التدريب تلقائياً.'));
            else block.appendChild(drillCards(gid, qs.length));
          } else if (g.id === 'bank') {
            if (!hasBank) block.appendChild(emptyPanel('لا توجد أسئلة لهذا الصف بعد', 'بنك الأسئلة هو أساس التدريبات والاختبارات. أول ما تُضاف أسئلة الصف تظهر هنا.'));
            else block.appendChild(bankPanel(gid, qs.length, full));
          } else if (g.id === 'exams') {
            block.appendChild(examPanel(d, gid, qs, full, otherGrade, s));
          }
          c.appendChild(block);
        });

        sec.appendChild(c);
        VIEW.appendChild(sec);
        refreshChrome('grade');
        window.scrollTo(0, 0);
      });
    });
  }

  function libraryList(d, gid, group) {
    var items = libraryOf(d, gid, group);
    if (!items.length) {
      return emptyPanel('لا يوجد محتوى هنا لهذا الصف بعد', 'المحتوى يُضاف على دفعات، وستجد هنا كل ما يخص صفك أول ما يُرفع.');
    }
    var list = el('div', 'item-list');
    items.forEach(function (it) {
      var a = el('a', 'item-card' + (it.status === 'soon' ? ' is-soon' : ''));
      a.href = it.exam ? '../exam.html?e=' + encodeURIComponent(it.exam) : '#';
      if (!it.exam) a.addEventListener('click', function (e) { e.preventDefault(); });
      var top = el('div', 'item-top');
      top.appendChild(el('h3', null, it.title));
      if (it.status === 'soon') top.appendChild(el('span', 'soon-badge', 'قريباً'));
      a.appendChild(top);
      var meta = el('div', 'pmeta');
      (it.meta || []).forEach(function (t) { meta.appendChild(el('span', 'pmeta-chip', t)); });
      a.appendChild(meta);
      if (it.what) a.appendChild(el('p', 'item-desc', it.what));
      a.appendChild(el('span', 'item-go', it.exam ? 'ابدأ الامتحان' : 'عرض'));
      list.appendChild(a);
    });
    return list;
  }

  function drillCards(gid, count) {
    var list = el('div', 'item-list');
    [5, 10].forEach(function (n) {
      if (n > count) return;
      var a = el('a', 'item-card');
      a.href = '#/quiz/' + gid + '/' + n;
      var top = el('div', 'item-top');
      top.appendChild(el('h3', null, n + ' أسئلة عشوائية من البنك'));
      a.appendChild(top);
      var meta = el('div', 'pmeta');
      meta.appendChild(el('span', 'pmeta-chip', 'ترتيب مختلف كل مرة'));
      meta.appendChild(el('span', 'pmeta-chip', 'تصحيح فوري'));
      a.appendChild(meta);
      a.appendChild(el('span', 'item-go', 'ابدأ التدريب'));
      list.appendChild(a);
    });
    return list;
  }

  function bankPanel(gid, count, full) {
    var box = el('div', 'item-list');
    var a = el('a', 'item-card');
    a.href = '#/bank/' + gid;
    var top = el('div', 'item-top');
    top.appendChild(el('h3', null, 'بنك الأسئلة (' + count + ' سؤال)'));
    a.appendChild(top);
    var meta = el('div', 'pmeta');
    meta.appendChild(el('span', 'pmeta-chip', 'ترتيب عشوائي'));
    meta.appendChild(el('span', 'pmeta-chip', full ? 'الإجابة والتفسير' : '٣ أسئلة للتجربة'));
    a.appendChild(meta);
    a.appendChild(el('span', 'item-go', full ? 'افتح بنك الأسئلة' : 'جرّب ٣ أسئلة'));
    box.appendChild(a);
    return box;
  }

  function examPanel(d, gid, qs, full, otherGrade, s) {
    var box = el('div', 'item-list');
    var count = qs.length;

    if (count && full) {
      [[10, 'اختبار سريع'], [15, 'اختبار شامل']].forEach(function (pair) {
        var n = Math.min(pair[0], count);
        var a = el('a', 'item-card');
        a.href = '#/quiz/' + gid + '/' + n;
        var top = el('div', 'item-top');
        top.appendChild(el('h3', null, pair[1] + ' · ' + n + ' أسئلة'));
        a.appendChild(top);
        var meta = el('div', 'pmeta');
        meta.appendChild(el('span', 'pmeta-chip', 'عشوائي لكل محاولة'));
        meta.appendChild(el('span', 'pmeta-chip', 'النتيجة والتصحيح أمامك'));
        a.appendChild(meta);
        a.appendChild(el('span', 'item-go', 'ابدأ الاختبار'));
        box.appendChild(a);
      });
    } else if (count) {
      return lockPanel(gid, otherGrade ? { otherGrade: true } : { sampleHref: '#/bank/' + gid });
    }

    var published = libraryOf(d, gid, 'exams').filter(function (it) { return it.exam; });
    published.forEach(function (it) {
      if (!full) return;
      var a = el('a', 'item-card');
      a.href = '../exam.html?e=' + encodeURIComponent(it.exam);
      var top = el('div', 'item-top');
      top.appendChild(el('h3', null, it.title));
      a.appendChild(top);
      var meta = el('div', 'pmeta');
      (it.meta || []).forEach(function (t) { meta.appendChild(el('span', 'pmeta-chip', t)); });
      a.appendChild(meta);
      a.appendChild(el('span', 'item-go', 'ابدأ الامتحان'));
      box.appendChild(a);
    });

    if (!count && !published.length) {
      return emptyPanel('لا توجد أسئلة لهذا الصف بعد', 'الاختبارات تُختار عشوائياً من بنك أسئلة الصف.');
    }
    return box;
  }

  /* ================= بنك الأسئلة ================= */
  function questionCard(q, i, showAnswer) {
    var d = el('details', 'q-card');
    d.id = 'q-' + q.id;
    var sum = el('summary');
    sum.appendChild(el('span', 'q-num', String(i + 1)));
    var txt = el('span');
    txt.appendChild(el('span', null, q.text));
    if (q.topic) {
      txt.appendChild(el('br'));
      txt.appendChild(el('span', 'q-topic', q.topic));
    }
    sum.appendChild(txt);
    d.appendChild(sum);

    var opts = el('div', 'q-opts');
    (q.options || []).forEach(function (o, oi) {
      opts.appendChild(el('p', 'q-opt' + (showAnswer && oi === Number(q.answer) ? ' is-correct' : ''), o));
    });
    d.appendChild(opts);
    if (showAnswer && q.explain) d.appendChild(el('p', 'q-why', q.explain));
    return d;
  }

  function viewBank(gid, qid) {
    gid = gid || myGradeId();
    if (!gid) { location.hash = '#/grades'; return; }

    loadGrades().then(function (d) {
      var grade = gradeById(d, gid);
      if (!grade) { location.hash = '#/grades'; return; }
      document.title = 'بنك الأسئلة · ' + grade.name;

      return loadBank(gid).then(function (bank) {
        var qs = bank && bank.questions ? bank.questions : [];
        var s = student() || {};
        var full = isSubscriber() && s.gradeId === gid;

        VIEW.innerHTML = '';
        var sec = el('section');
        var c = el('div', 'container');
        c.appendChild(pageHead('بنك أسئلة ' + grade.name, full ? 'كل أسئلة الصف بترتيب عشوائي، واضغط على السؤال لعرض الإجابة والتفسير.' : 'هذه ٣ أسئلة للتجربة. بنك الأسئلة كامل للمشتركين.'));

        if (!qs.length) {
          c.appendChild(emptyPanel('لا توجد أسئلة لهذا الصف بعد', 'بنك الأسئلة هو أساس التدريبات والاختبارات. أول ما تُضاف أسئلة الصف تظهر هنا.', 'رجوع إلى الصف', '#/grade/' + gid));
        } else {
          var head = el('div', 'bank-head');
          head.appendChild(el('span', 'pmeta-chip strong', (full ? qs.length : Math.min(3, qs.length)) + ' سؤال'));
          var tools = el('div', 'bank-tools');
          if (full) {
            var again = el('button', 'secondary-btn btn-sm', 'خلط الأسئلة');
            again.type = 'button';
            tools.appendChild(again);
            var test = el('a', 'primary-btn btn-sm', 'اختبر نفسك');
            test.href = '#/quiz/' + gid + '/10';
            tools.appendChild(test);
          } else {
            var sub = el('a', 'primary-btn btn-sm', 'اشترك للمحتوى الكامل');
            sub.href = '#/join/' + gid;
            tools.appendChild(sub);
          }
          head.appendChild(tools);
          c.appendChild(head);

          var host = el('div');
          c.appendChild(host);

          function render() {
            host.innerHTML = '';
            var list = el('div', 'bank-list');
            var source = full ? qs : qs.slice(0, 3);
            shuffle(source).forEach(function (q, i) { list.appendChild(questionCard(q, i, full)); });
            host.appendChild(list);
            if (!full) {
              host.appendChild(lockPanel(gid, { title: 'بنك الأسئلة مش متوفر إلا للمشترك', text: 'باقي الأسئلة (' + qs.length + ' سؤال) للمشتركين. اضغط «اشترك» وابعت الطلب لمستر عبد الله على واتساب.' }));
            }
            if (qid) {
              var node = document.getElementById('q-' + qid);
              if (node) { node.open = true; setTimeout(function () { node.scrollIntoView({ block: 'center' }); }, 120); }
            }
          }
          render();
          if (full) tools.querySelector('button').addEventListener('click', render);
        }

        sec.appendChild(c);
        VIEW.appendChild(sec);
        refreshChrome('bank');
        window.scrollTo(0, 0);
      });
    });
  }

  /* ================= الاختبار ================= */
  function viewQuiz(gid, n) {
    gid = gid || myGradeId();
    if (!gid) { location.hash = '#/grades'; return; }
    var want = parseInt(n, 10) || 10;

    loadGrades().then(function (d) {
      var grade = gradeById(d, gid);
      if (!grade) { location.hash = '#/grades'; return; }
      document.title = 'اختبر نفسك · ' + grade.name;

      return loadBank(gid).then(function (bank) {
        var qs = bank && bank.questions ? bank.questions : [];
        var s = student() || {};
        var full = isSubscriber() && s.gradeId === gid;

        VIEW.innerHTML = '';
        var sec = el('section');
        var c = el('div', 'container');
        c.appendChild(pageHead('اختبر نفسك · ' + grade.name, 'أسئلة تُختار عشوائياً من بنك الصف، وترتيبها مختلف في كل محاولة.'));

        if (!qs.length) {
          c.appendChild(emptyPanel('لا توجد أسئلة لهذا الصف بعد', 'الاختبار يُختار عشوائياً من بنك أسئلة الصف.', 'رجوع إلى الصف', '#/grade/' + gid));
        } else if (!full) {
          c.appendChild(lockPanel(gid, {
            title: 'الامتحان ده مش متوفر إلا للمشترك',
            text: 'سجّل باسمك ورقم موبايلك وبكود من مستر عبد الله، ثم اختبر نفسك بأسئلة عشوائية في كل محاولة.',
            sampleHref: '#/bank/' + gid
          }));
        } else {
          renderQuiz(c, gid, grade, qs, want, s);
        }

        sec.appendChild(c);
        VIEW.appendChild(sec);
        refreshChrome('quiz');
        window.scrollTo(0, 0);
      });
    });
  }

  function renderQuiz(host, gid, grade, qs, want, s) {
    var picked = shuffle(qs).slice(0, Math.min(want, qs.length));
    var form = el('form', 'quiz-form');
    var resultHost = el('div');
    host.appendChild(resultHost);

    picked.forEach(function (q, i) {
      var card = el('div', 'quiz-q');
      card.id = 'qq-' + i;
      var h = el('h3');
      h.appendChild(el('span', 'q-num', String(i + 1)));
      h.appendChild(el('span', null, q.text));
      card.appendChild(h);
      var opts = el('div', 'quiz-opts');
      (q.options || []).forEach(function (o, oi) {
        var label = el('label', 'quiz-opt');
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + i;
        input.value = String(oi);
        label.appendChild(input);
        label.appendChild(el('span', null, o));
        label.dataset.oi = String(oi);
        input.addEventListener('change', function () {
          opts.querySelectorAll('.quiz-opt').forEach(function (l) { l.classList.remove('picked'); });
          label.classList.add('picked');
          updateCount();
        });
        opts.appendChild(label);
      });
      card.appendChild(opts);
      form.appendChild(card);
    });

    var bar = el('div', 'quiz-bar');
    var count = el('span', 'qcount', 'أجبت 0 من ' + picked.length);
    var submit = el('button', 'primary-btn', 'صحّح الاختبار');
    submit.type = 'submit';
    bar.appendChild(count);
    bar.appendChild(submit);
    form.appendChild(bar);
    host.appendChild(form);

    function updateCount() {
      var done = 0;
      picked.forEach(function (q, i) {
        if (form.querySelector('input[name="q' + i + '"]:checked')) done++;
      });
      count.textContent = 'أجبت ' + done + ' من ' + picked.length;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var score = 0, answers = [];
      picked.forEach(function (q, i) {
        var chosen = form.querySelector('input[name="q' + i + '"]:checked');
        var val = chosen ? Number(chosen.value) : -1;
        answers.push(val);
        if (val === Number(q.answer)) score++;
      });

      picked.forEach(function (q, i) {
        var card = document.getElementById('qq-' + i);
        card.querySelectorAll('.quiz-opt').forEach(function (l) {
          var oi = Number(l.dataset.oi);
          l.querySelector('input').disabled = true;
          if (oi === Number(q.answer)) l.classList.add('correct');
          else if (oi === answers[i]) l.classList.add('wrong');
          l.classList.remove('picked');
        });
        card.classList.add(answers[i] === Number(q.answer) ? 'is-right' : 'is-wrong');
        if (q.explain) card.appendChild(el('p', 'quiz-why', q.explain));
      });

      var pct = Math.round(score / picked.length * 100);
      var msg = pct >= 85 ? 'ممتاز، مستوى عالٍ.' : pct >= 60 ? 'جيد، راجع الأخطاء قبل المحاولة التالية.' : 'يحتاج مراجعة الباب قبل إعادة الاختبار.';

      var box = el('div', 'result');
      var sc = el('div', 'score');
      sc.innerHTML = score + ' <small>من ' + picked.length + '</small>';
      box.appendChild(sc);
      box.appendChild(el('h2', null, msg));
      box.appendChild(el('p', null, 'النسبة ' + pct + '% · ' + (s.name && s.name !== 'زائر' ? s.name + ' · ' : '') + grade.name));
      box.appendChild(el('p', 'rline', 'الإجابات الصحيحة والتفسير ظاهرة تحت كل سؤال.'));

      var actions = el('div', 'actions');
      var again = el('button', 'primary-btn', 'اختبار جديد بأسئلة مختلفة');
      again.type = 'button';
      again.addEventListener('click', function () { viewQuiz(gid, String(want)); });
      var back = el('a', 'secondary-btn', 'رجوع إلى الصف');
      back.href = '#/grade/' + gid;
      actions.appendChild(again);
      actions.appendChild(back);
      box.appendChild(actions);

      resultHost.innerHTML = '';
      resultHost.appendChild(box);
      bar.classList.add('hidden');
      window.scrollTo(0, 0);
    });
  }

  /* ================= الاشتراك ================= */
  /* ================= طلب كود اشتراك ================= */
  function viewRequest(gid) {
    loadGrades().then(function (d) {
      if (!d) return;
      var s = student() || {};
      gid = gid || s.gradeId || '';
      var grade = gradeById(d, gid);

      VIEW.innerHTML = '';
      var sec = el('section');
      var c = el('div', 'container');
      c.appendChild(pageHead('طلب كود اشتراك', 'اكتب بياناتك وابعت الطلب لمستر عبد الله على واتساب، وهو يبعتلك الكود. الخطوة دي مش بتصدر كود بنفسها.'));

      var card = el('div', 'form-card');
      card.appendChild(el('h2', null, 'بيانات الطلب'));

      var nameIn = document.createElement('input');
      nameIn.type = 'text'; nameIn.id = 'req-name'; nameIn.maxLength = 60;
      nameIn.placeholder = 'اسم الطالب';
      if (s.name && s.name !== 'زائر') nameIn.value = s.name;

      var mobileIn = document.createElement('input');
      mobileIn.type = 'tel'; mobileIn.id = 'req-mobile'; mobileIn.maxLength = 11;
      mobileIn.placeholder = '01xxxxxxxxx'; mobileIn.inputMode = 'numeric';
      if (s.mobile) mobileIn.value = s.mobile;

      var gradeSel = document.createElement('select');
      gradeSel.id = 'req-grade';
      d.grades.forEach(function (g) {
        var o = document.createElement('option');
        o.value = g.id; o.textContent = g.name;
        if (g.id === gid) o.selected = true;
        gradeSel.appendChild(o);
      });

      var noteIn = document.createElement('textarea');
      noteIn.id = 'req-note'; noteIn.rows = 3;
      noteIn.placeholder = 'أي تفاصيل تحب تضيفها (اختياري)';

      function field(label, node) {
        var f = el('div', 'field');
        var l = document.createElement('label');
        l.setAttribute('for', node.id);
        l.textContent = label;
        f.appendChild(l); f.appendChild(node);
        return f;
      }

      card.appendChild(field('اسم الطالب', nameIn));
      card.appendChild(field('رقم الموبايل', mobileIn));
      card.appendChild(field('الصف', gradeSel));
      card.appendChild(field('ملاحظات', noteIn));

      var wa = el('a', 'primary-btn', 'إرسال الطلب على واتساب');
      wa.href = '#';
      var mail = el('a', 'secondary-btn', 'إرسال على البريد');
      mail.href = '#';
      var have = el('a', 'ghost-btn', 'معايا الكود · سجّل');
      have.href = '#/join/' + (gid || '');

      function message() {
        var nm = nameIn.value.trim() || 'طالب';
        var mb = mobileIn.value.trim() || '—';
        var g = gradeName(d, gradeSel.value) || '—';
        var nt = noteIn.value.trim();
        var msg = 'السلام عليكم مستر عبد الله، أنا ' + nm + '، عايز كود اشتراك في منصة مستر عبد الله فضل الله.\n'
          + 'الصف: ' + g + '\n'
          + 'رقم الموبايل: ' + mb;
        if (nt) msg += '\n' + nt;
        return msg;
      }
      function refreshLinks() {
        wa.href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(message());
        mail.href = 'mailto:' + CONTACT.email
          + '?subject=' + encodeURIComponent('طلب كود اشتراك · ' + (nameIn.value.trim() || 'طالب'))
          + '&body=' + encodeURIComponent(message());
      }
      refreshLinks();
      [nameIn, mobileIn, noteIn].forEach(function (n) { n.addEventListener('input', refreshLinks); });
      gradeSel.addEventListener('change', refreshLinks);

      var actions = el('div', 'actions');
      actions.appendChild(wa);
      actions.appendChild(mail);
      actions.appendChild(have);
      card.appendChild(actions);
      card.appendChild(el('p', 'hint', 'واتساب أسرع للرد. لو ما عندكش واتساب، ابعت على البريد. الكود بييجي من مستر عبد الله ويُستخدم لطالب واحد ورقم واحد.'));

      c.appendChild(card);
      sec.appendChild(c);
      VIEW.appendChild(sec);
      refreshChrome('join');
      window.scrollTo(0, 0);
    });
  }

  function viewJoin(gid) {
    loadGrades().then(function (d) {
      if (!d) return;
      var s = student() || {};
      gid = gid || s.gradeId || '';
      var grade = gradeById(d, gid);

      VIEW.innerHTML = '';
      var sec = el('section');
      var c = el('div', 'container');
      c.appendChild(pageHead('التسجيل بالكود', 'التسجيل بالاسم ورقم الموبايل وكود من مستر عبد الله. لا بريد إلكتروني ولا كلمة سر.'));

      if (isMember()) {
        var ok = el('div', 'ok-box');
        ok.textContent = 'أنت مشترك بالفعل على ' + s.grade + '.';
        c.appendChild(ok);
        var go = el('a', 'primary-btn', 'افتح محتوى صفك');
        go.href = '#/grade/' + s.gradeId;
        c.appendChild(go);
        sec.appendChild(c);
        VIEW.appendChild(sec);
        refreshChrome('join');
        return;
      }

      var card = el('div', 'form-card');
      card.appendChild(el('h2', null, 'بيانات الطالب'));
      card.appendChild(el('p', 'lead', 'الكود يُصدره مستر عبد الله، ويُستخدم لطالب واحد ورقم موبايل واحد فقط.'));

      var demo = el('div', 'demo-note');
      demo.innerHTML = '<span>معاينة: التحقق من الكود يجري حالياً داخل المتصفح حتى يُجهَّز الخادم. الكود التجريبي <b>ABD-2027</b>.</span>';
      card.appendChild(demo);

      var errBox = el('div', 'bad-box hidden');
      card.appendChild(errBox);

      var f1 = el('div', 'field');
      f1.appendChild(el('label', null, 'اسم الطالب'));
      var nameIn = document.createElement('input');
      nameIn.type = 'text'; nameIn.maxLength = 60; nameIn.placeholder = 'الاسم كما تريد أن يظهر';
      f1.appendChild(nameIn);
      card.appendChild(f1);

      var f2 = el('div', 'field');
      f2.appendChild(el('label', null, 'رقم الموبايل'));
      var phoneIn = document.createElement('input');
      phoneIn.type = 'tel'; phoneIn.inputMode = 'numeric'; phoneIn.placeholder = '01xxxxxxxxx'; phoneIn.maxLength = 11;
      f2.appendChild(phoneIn);
      var hint = el('p', 'hint', 'رقم مصري من 11 رقماً يبدأ بـ 010 أو 011 أو 012 أو 015.');
      f2.appendChild(hint);
      card.appendChild(f2);

      var f3 = el('div', 'field');
      f3.appendChild(el('label', null, 'الصف الدراسي'));
      var gradeSel = document.createElement('select');
      d.grades.forEach(function (g) {
        var o = document.createElement('option');
        o.value = g.id; o.textContent = g.name;
        gradeSel.appendChild(o);
      });
      if (gid) gradeSel.value = gid;
      f3.appendChild(gradeSel);
      card.appendChild(f3);

      var f4 = el('div', 'field');
      f4.appendChild(el('label', null, 'كود الاشتراك'));
      var codeIn = document.createElement('input');
      codeIn.type = 'text'; codeIn.placeholder = 'مثال: ABD-2027'; codeIn.autocomplete = 'off';
      f4.appendChild(codeIn);
      card.appendChild(f4);

      var btn = el('button', 'primary-btn', 'تسجيل الدخول إلى المنصة');
      btn.type = 'button';
      card.appendChild(btn);

      function fail(msg) {
        errBox.textContent = msg;
        errBox.classList.remove('hidden');
      }

      btn.addEventListener('click', function () {
        errBox.classList.add('hidden');
        var name = nameIn.value.trim();
        var phone = phoneIn.value.replace(/\s|-/g, '');
        var code = codeIn.value.trim().toUpperCase();
        var chosen = gradeSel.value;

        if (name.length < 3) return fail('اكتب اسم الطالب كاملاً.');
        if (!/^01[0125][0-9]{8}$/.test(phone)) return fail('رقم الموبايل غير صحيح. اكتب 11 رقماً يبدأ بـ 010 أو 011 أو 012 أو 015.');
        if (!chosen) return fail('اختر الصف الدراسي.');
        if (!code) return fail('اكتب كود الاشتراك الذي أرسله مستر عبد الله.');

        loadJSON(DATA + 'codes.json').then(function (codes) {
          var list = (codes && codes.codes) || [];
          var found = list.filter(function (c) { return String(c.code).toUpperCase() === code; })[0];
          if (!found) return fail('الكود غير معروف. تأكد منه أو اطلبه من مستر عبد الله.');

          var used = [];
          try { used = JSON.parse(localStorage.getItem('usedCodes') || '[]'); } catch (e) {}
          if (used.indexOf(code) !== -1) return fail('هذا الكود مستخدم بالفعل. كل كود لطالب واحد فقط.');

          used.push(code);
          try { localStorage.setItem('usedCodes', JSON.stringify(used)); } catch (e) {}

          saveStudent({
            name: name, mobile: phone, code: code, active: true,
            gradeId: chosen, grade: gradeName(d, chosen),
            joinedAt: new Date().toISOString()
          });

          location.hash = '#/grade/' + chosen;
          refreshChrome('grade');
        });
      });

      c.appendChild(card);
      sec.appendChild(c);
      VIEW.appendChild(sec);
      refreshChrome('join');
      window.scrollTo(0, 0);
    });
  }

  /* ================= البحث ================= */
  function viewSearch(q) {
    q = (q || '').trim();

    loadGrades().then(function (d) {
      if (!d) return;
      VIEW.innerHTML = '';
      var sec = el('section');
      var c = el('div', 'container');
      c.appendChild(pageHead('البحث', 'ابحث في أسئلة بنك صفك والملازم والفيديوهات.'));

      var box = el('div', 'search-hero');
      var form = document.createElement('form');
      var input = document.createElement('input');
      input.type = 'search';
      input.placeholder = 'اكتب كلمة: الماء، التأكسد، الروابط…';
      input.value = q;
      var go = el('button', 'primary-btn', 'ابحث');
      go.type = 'submit';
      form.appendChild(input);
      form.appendChild(go);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = input.value.trim();
        location.hash = '#/search/' + encodeURIComponent(v);
      });
      box.appendChild(form);
      c.appendChild(box);

      var host = el('div');
      c.appendChild(host);

      if (!q) {
        host.appendChild(emptyPanel('اكتب كلمة للبحث', 'مثال: الماء، الخاصية الشعرية، أعداد الكم.'));
        sec.appendChild(c);
        VIEW.appendChild(sec);
        refreshChrome('search');
        return;
      }

      document.title = 'بحث: ' + q;
      var member = isMember();
      var gid = myGradeId();
      var bankLoad = member && gid ? loadBank(gid) : Promise.resolve(null);

      bankLoad.then(function (bank) {
        var needle = q.toLowerCase();
        var items = (d.library || []).filter(function (it) {
          var hay = (it.title + ' ' + (it.what || '') + ' ' + (it.meta || []).join(' ')).toLowerCase();
          return hay.indexOf(needle) !== -1;
        });
        var qs = [];
        if (bank) {
          (bank.questions || []).forEach(function (qq) {
            var hay = (qq.text + ' ' + (qq.options || []).join(' ') + ' ' + (qq.explain || '') + ' ' + (qq.topic || '')).toLowerCase();
            if (hay.indexOf(needle) !== -1) qs.push(qq);
          });
        }

        host.innerHTML = '';
        host.appendChild(el('p', 'muted small', 'نتائج «' + q + '»: ' + qs.length + ' سؤال، ' + items.length + ' عنصر.'));

        if (!qs.length && !items.length) {
          host.appendChild(emptyPanel('لا نتائج', 'جرّب كلمة أقصر أو اسم الدرس.'));
          return;
        }

        if (items.length) {
          var g1 = el('div', 'res-group');
          g1.appendChild(el('h2', null, 'محتوى'));
          var list = el('div', 'item-list');
          items.forEach(function (it) {
            var a = el('a', 'item-card');
            a.href = '#/grade/' + it.grade + '';
            var top = el('div', 'item-top');
            top.appendChild(el('h3', null, it.title));
            a.appendChild(top);
            var meta = el('div', 'pmeta');
            meta.appendChild(el('span', 'pmeta-chip', gradeName(d, it.grade)));
            (it.meta || []).forEach(function (t) { meta.appendChild(el('span', 'pmeta-chip', t)); });
            a.appendChild(meta);
            list.appendChild(a);
          });
          g1.appendChild(list);
          host.appendChild(g1);
        }

        if (qs.length) {
          var g2 = el('div', 'res-group');
          g2.appendChild(el('h2', null, 'أسئلة من بنك صفك'));
          var ql = el('div', 'bank-list');
          qs.slice(0, 30).forEach(function (qq, i) { ql.appendChild(questionCard(qq, i, true)); });
          g2.appendChild(ql);
          host.appendChild(g2);
        } else if (!member) {
          host.appendChild(lockPanel(gid || '', { title: 'البحث في بنك الأسئلة مش متوفر إلا للمشترك', text: 'البحث داخل بنك الأسئلة للمشتركين. اضغط «اشترك» وابعت الطلب لمستر عبد الله.' }));
        }
      });

      sec.appendChild(c);
      VIEW.appendChild(sec);
      refreshChrome('search');
    });
  }

  /* ================= حولنا والتواصل ================= */
  function viewAbout() {
    VIEW.innerHTML = '';
    var sec = el('section');
    var c = el('div', 'container');
    c.appendChild(pageHead('حول المنصة', 'منصة تعليمية لمادة الكيمياء والعلوم المتكاملة، من إعداد د. عبد الله فضل الله.'));
    var card = el('div', 'form-card');
    card.appendChild(el('h2', null, 'ماذا تجد هنا؟'));
    var ul = document.createElement('div');
    ul.className = 'pmeta';
    ['محتوى مرئي', 'ملازم', 'شروحات PDF', 'تدريبات', 'بنك أسئلة', 'اختبارات تفاعلية'].forEach(function (t) {
      ul.appendChild(el('span', 'pmeta-chip', t));
    });
    card.appendChild(ul);
    card.appendChild(el('p', 'lead', 'كل صف له محتواه الخاص. بنك الأسئلة هو الأساس: منه تُبنى التدريبات والاختبارات، وكل محاولة تختلف عن التي قبلها.'));
    card.appendChild(el('p', 'lead', 'الاشتراك بكود يصدره مستر عبد الله، ويُستخدم لطالب واحد فقط.'));
    c.appendChild(card);
    sec.appendChild(c);
    VIEW.appendChild(sec);
    refreshChrome('about');
    window.scrollTo(0, 0);
  }

  function viewContact() {
    VIEW.innerHTML = '';
    var sec = el('section');
    var c = el('div', 'container');
    c.appendChild(pageHead('تواصل معنا', 'للاستفسار عن الاشتراك أو الدروس أو طلب اختبار على باب معيّن.'));
    var card = el('div', 'form-card');
    card.appendChild(el('h2', null, 'بيانات التواصل'));
    card.appendChild(el('p', 'lead', 'وسيلة التواصل المباشرة (واتساب أو فورم) تُضاف هنا.'));
    card.appendChild(el('p', 'muted small', 'للحصول على كود اشتراك: تواصل مع مستر عبد الله، ويصلك الكود الخاص بك.'));
    var sub = el('a', 'primary-btn', 'الاشتراك بكود');
    sub.href = '#/join/' + (myGradeId() || '');
    card.appendChild(sub);
    c.appendChild(card);
    sec.appendChild(c);
    VIEW.appendChild(sec);
    refreshChrome('contact');
    window.scrollTo(0, 0);
  }

  /* ================= التوجيه ================= */
  function route() {
    if (picker) picker.close();
    var raw = location.hash.replace(/^#\/?/, '');
    var parts = raw.split('/').filter(function (x) { return x.length; }).map(function (x) {
      try { return decodeURIComponent(x); } catch (e) { return x; }
    });
    var v = parts[0] || 'home';

    if (v === 'grades') return viewGrades();
    if (v === 'grade') return viewGrade(parts[1]);
    if (v === 'bank') return viewBank(parts[1], parts[2]);
    if (v === 'quiz') return viewQuiz(parts[1], parts[2]);
    if (v === 'join') return viewJoin(parts[1]);
    if (v === 'request') return viewRequest(parts[1]);
    if (v === 'search') return viewSearch(parts.slice(1).join('/'));
    if (v === 'about') return viewAbout();
    if (v === 'contact') return viewContact();
    return viewHome();
  }

  /* ================= تشغيل ================= */
  initTheme();

  var searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = searchForm.querySelector('input').value.trim();
      location.hash = '#/search/' + encodeURIComponent(q);
    });
  }

  var badgeBtn = document.getElementById('user-badge');
  if (badgeBtn) {
    badgeBtn.addEventListener('click', function () {
      loadGrades().then(function (d) { initPicker(d).open(myGradeId()); });
    });
  }

  window.addEventListener('hashchange', route);
  route();
})();
