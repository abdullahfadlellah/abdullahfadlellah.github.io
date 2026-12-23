/* الصفحة الرئيسية · تقرأ exams/list.json وتعرض الامتحانات */
(function () {
  'use strict';

  var box = document.getElementById('exam-list');

  /* أسماء الأصناف — مكان واحد لتبديل التصميم */
  var CLASS = { card: 'card', meta: 'meta', start: 'start', muted: 'muted', error: 'error' };

  function card(exam, file) {
    var a = document.createElement('a');
    a.className = CLASS.card;
    a.href = 'practice.html?e=' + encodeURIComponent(file);
    a.style.textDecoration = 'none';
    a.style.color = 'inherit';
    a.style.display = 'block';

    var h = document.createElement('h3');
    h.textContent = exam.title || file;
    a.appendChild(h);

    var meta = document.createElement('p');
    meta.className = CLASS.meta;
    var parts = [];
    if (exam.subject) parts.push(exam.subject);
    if (exam.grade) parts.push(exam.grade);
    if (exam.term) parts.push(exam.term);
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

  fetch('exams.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('list');
      return r.json();
    })
    .then(function (files) {
      if (!Array.isArray(files) || files.length === 0) {
        box.innerHTML = '<p class="' + CLASS.muted + '">لا توجد امتحانات منشورة بعد.</p>';
        return;
      }
      box.innerHTML = '';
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
              box.innerHTML = '';
              var shown = 0;
              items.forEach(function (item) {
                if (!item) return;
                box.appendChild(card(item.exam, item.file));
                shown++;
              });
              if (!shown) box.innerHTML = '<p class="' + CLASS.muted + '">لا توجد امتحانات منشورة بعد.</p>';
            }
          });
      });
    })
    .catch(function () {
      box.innerHTML = '<p class="' + CLASS.error + '">تعذّر تحميل قائمة الامتحانات. حدّث الصفحة بعد قليل.</p>';
    });
})();
