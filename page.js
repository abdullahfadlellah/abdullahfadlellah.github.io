/* صفحات الأقسام والعناصر: تقرأ catalog.json فلا يوجد زر لا يؤدي إلى شيء */
(function () {
  'use strict';
  var params = new URLSearchParams(location.search);
  var page = document.getElementById('page');
  var catalog = null;

  function profile() {
    try {
      var p = JSON.parse(localStorage.getItem('student') || 'null');
      return p && p.grade ? p : null;
    } catch (e) { return null; }
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function chips(box, list) {
    (list || []).forEach(function (t) { box.appendChild(el('span', 'pmeta-chip', t)); });
  }

  function crumb(parts) {
    var nav = el('nav', 'crumb');
    nav.setAttribute('aria-label', 'مسار الصفحة');
    parts.forEach(function (p, i) {
      if (i) nav.appendChild(el('span', 'crumb-sep', '/'));
      if (p.href) {
        var a = el('a', null, p.text);
        a.href = p.href;
        nav.appendChild(a);
      } else {
        nav.appendChild(el('span', 'crumb-now', p.text));
      }
    });
    return nav;
  }

  function load(cb) {
    if (catalog) { cb(catalog); return; }
    fetch('catalog.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('x'); return r.json(); })
      .then(function (d) { catalog = d; cb(d); })
      .catch(function () {
        page.innerHTML = '';
        page.appendChild(el('p', 'muted', 'تعذّر تحميل المحتوى. أعد تحميل الصفحة.'));
      });
  }

  function findSection(data, id) {
    for (var i = 0; i < data.sections.length; i++) if (data.sections[i].id === id) return data.sections[i];
    return null;
  }

  /* ---------- صفحة القسم ---------- */

  function renderSection(data) {
    var id = (params.get('s') || '').trim();
    var s = findSection(data, id);
    if (!s) { location.replace('index.html'); return; }
    var prof = profile();
    document.title = s.title + ' · Dr. Chem Abdullah Fadlellah';

    page.innerHTML = '';
    page.appendChild(crumb([{ text: 'الرئيسية', href: 'index.html' }, { text: s.title }]));

    var head = el('div', 'page-head');
    head.appendChild(el('h1', null, s.title));
    head.appendChild(el('p', 'page-blurb', s.blurb));
    page.appendChild(head);

    var bar = el('div', 'filter-bar');
    bar.appendChild(el('span', 'pmeta-chip strong', prof ? prof.grade : 'كل الصفوف'));
    var change = el('a', 'filter-link', prof ? 'تغيير الصف' : 'اختر صفك');
    change.href = 'index.html';
    bar.appendChild(change);
    page.appendChild(bar);

    var items = s.items.filter(function (it) { return !prof || !it.grade || it.grade === prof.grade; });

    if (!items.length) {
      var empty = el('div', 'empty-state');
      empty.appendChild(el('h3', null, s.empty));
      empty.appendChild(el('p', 'muted', 'المحتوى يُضاف على دفعات، وستجد هنا كل ما يخص صفك أول ما يُرفع.'));
      var all = el('a', 'primary-btn wide', 'اعرض كل الصفوف');
      all.href = 'section.html?s=' + encodeURIComponent(s.id) + '&all=1';
      empty.appendChild(all);
      page.appendChild(empty);
      return;
    }

    var list = el('div', 'item-list');
    items.forEach(function (it) {
      var a = el('a', 'item-card' + (it.status === 'soon' ? ' is-soon' : ''));
      a.href = 'item.html?s=' + encodeURIComponent(s.id) + '&id=' + encodeURIComponent(it.id);
      var top = el('div', 'item-top');
      top.appendChild(el('h3', null, it.title));
      if (it.status === 'soon') top.appendChild(el('span', 'soon-badge', 'قريباً'));
      a.appendChild(top);
      var meta = el('div', 'pmeta');
      chips(meta, it.meta);
      a.appendChild(meta);
      a.appendChild(el('span', 'item-go', 'افتح'));
      list.appendChild(a);
    });
    page.appendChild(list);
  }

  /* ---------- صفحة العنصر ---------- */

  function soonPanel(it) {
    var box = el('div', 'soon-panel');
    box.appendChild(el('span', 'soon-badge', 'قريباً'));
    if (it.what) box.appendChild(el('p', 'page-blurb', it.what));
    if (it.when) box.appendChild(el('p', 'muted', it.when));
    return box;
  }

  function docBody(it) {
    var box = el('div', 'doc-frame');
    box.appendChild(el('div', 'doc-bar', 'ملف الملزمة'));
    var sheet = el('div', 'doc-sheet');
    for (var i = 0; i < 7; i++) sheet.appendChild(el('span', 'doc-line' + (i % 3 === 2 ? ' short' : '')));
    box.appendChild(sheet);
    return box;
  }

  function videoBody(it) {
    var box = el('div', 'video-frame');
    box.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5L10 15.5z"/></svg>';
    box.appendChild(el('p', 'muted small', it.when || 'يُضاف رابط المحاضرة قريباً.'));
    return box;
  }

  function bankBody(it) {
    var box = el('div', 'bank-wrap');
    box.appendChild(el('p', 'muted small', 'اضغط على السؤال لعرض الإجابة الصحيحة وتفسيرها.'));
    fetch(it.exam + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (exam) {
        (exam.questions || []).forEach(function (q, i) {
          var d = el('details', 'bank-q');
          var sum = el('summary', null, (i + 1) + '. ' + q.text);
          d.appendChild(sum);
          var ul = el('div', 'bank-opts');
          (q.options || []).forEach(function (o, oi) {
            var row = el('p', 'bank-opt' + (oi === Number(q.answer) ? ' is-correct' : ''), o);
            ul.appendChild(row);
          });
          d.appendChild(ul);
          if (q.explain) d.appendChild(el('p', 'bank-why', q.explain));
          box.appendChild(d);
        });
      })
      .catch(function () { box.appendChild(el('p', 'muted', 'تعذّر تحميل الأسئلة.')); });
    return box;
  }

  function examBody(it) {
    var box = el('div', 'start-panel');
    var a = el('a', 'primary-btn wide', 'ابدأ الآن');
    a.href = 'exam.html?e=' + encodeURIComponent(it.exam);
    box.appendChild(a);
    box.appendChild(el('p', 'muted small', 'الامتحان يعمل الآن: تصحيح فوري وتقرير أخطاء بعد التسليم.'));
    return box;
  }

  function renderItem(data) {
    var sid = (params.get('s') || '').trim();
    var iid = (params.get('id') || '').trim();
    var s = findSection(data, sid);
    var it = null;
    if (s) for (var i = 0; i < s.items.length; i++) if (s.items[i].id === iid) it = s.items[i];
    if (!s || !it) { location.replace('index.html'); return; }
    document.title = it.title + ' · Dr. Chem Abdullah Fadlellah';

    page.innerHTML = '';
    page.appendChild(crumb([
      { text: 'الرئيسية', href: 'index.html' },
      { text: s.title, href: 'section.html?s=' + encodeURIComponent(s.id) },
      { text: it.title }
    ]));

    var head = el('div', 'page-head');
    head.appendChild(el('h1', null, it.title));
    var meta = el('div', 'pmeta');
    if (it.grade) meta.appendChild(el('span', 'pmeta-chip', it.grade));
    chips(meta, it.meta);
    head.appendChild(meta);
    page.appendChild(head);

    if (it.status === 'soon') {
      page.appendChild(soonPanel(it));
      if (it.kind === 'doc') page.appendChild(docBody(it));
      if (it.kind === 'video') page.appendChild(videoBody(it));
    } else if (it.kind === 'bank') {
      page.appendChild(bankBody(it));
    } else if (it.kind === 'exam' || it.kind === 'drill') {
      page.appendChild(examBody(it));
    }

    var back = el('div', 'back-row');
    var b1 = el('a', 'ghost-btn', 'رجوع إلى ' + s.title);
    b1.href = 'section.html?s=' + encodeURIComponent(s.id);
    var b2 = el('a', 'ghost-btn', 'كل الأقسام');
    b2.href = 'index.html#content';
    back.appendChild(b1);
    back.appendChild(b2);
    page.appendChild(back);
  }

  /* ---------- الترويسة والوضع الليلي ---------- */

  function paintHeader() {
    var prof = profile();
    var badge = document.getElementById('badge-grade');
    if (badge) badge.textContent = prof ? prof.grade : 'الصف…';
    var nm = document.getElementById('nav-name');
    if (nm) nm.textContent = prof ? prof.name : 'زائر';
  }

  function theme() {
    var btn = document.getElementById('theme-btn');
    var label = btn ? btn.querySelector('span') : null;
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* تجاهل */ }
    if (saved === 'dark') document.body.classList.add('dark');
    function sync() {
      if (label) label.textContent = document.body.classList.contains('dark') ? 'الوضع النهاري' : 'الوضع الليلي';
    }
    sync();
    if (!btn) return;
    btn.addEventListener('click', function () {
      document.body.classList.toggle('dark');
      try { localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch (e) { /* تجاهل */ }
      sync();
    });
  }

  var sId = (params.get('s') || '').trim();
  var iId = (params.get('id') || '').trim();
  paintHeader();
  theme();
  load(iId ? renderItem : renderSection);
})();
