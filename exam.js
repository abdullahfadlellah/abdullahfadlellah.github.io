/* مشغّل الامتحان التفاعلي — يقرأ ملف الامتحان من <اسم الملف>.json */

/* ============================================================
   إعدادات حفظ النتائج (اختياري)
   ------------------------------------------------------------
   النتائج تُحفظ في خدمة خارجية (Cloudflare Worker) وليس في الصفحة.
   ضع رابط الخدمة أدناه واجعل enabled: true بعد تركيبها.
   إن بقيت enabled: false لا يُرسَل أي شيء ويعمل الموقع عادياً.
   ============================================================ */
var RESULTS = {
  enabled: false,
  endpoint: ''
};
(function () {
  'use strict';

  var LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
  var params = new URLSearchParams(window.location.search);
  var slug = (params.get('e') || '').trim();

  var elHeadTitle = document.getElementById('ex-title');
  var elHeadSub = document.getElementById('ex-sub');
  var elQuestions = document.getElementById('questions');
  var elForm = document.getElementById('exam-form');
  var elProgress = document.getElementById('progress');
  var elSubmit = document.getElementById('submit');
  var elScore = document.getElementById('score');
  var elScoreNum = document.getElementById('score-num');
  var elScoreSay = document.getElementById('score-say');
  var elScoreBar = document.getElementById('score-bar');
  var elRetry = document.getElementById('retry');
  var elName = document.getElementById('student-name');
  var elShare = document.getElementById('share-wa');

  var exam = null;
  var graded = false;

  try {
    var savedName = window.localStorage.getItem('student-name');
    if (savedName && elName) elName.value = savedName;
  } catch (e) { /* التخزين المحلي قد يكون معطلاً */ }

  function fail(message) {
    elHeadTitle.textContent = 'تعذّر فتح الامتحان';
    elHeadSub.textContent = '';
    elQuestions.innerHTML = '';
    elSubmit.style.display = 'none';
    var p = document.createElement('p');
    p.className = 'error';
    p.textContent = message;
    elQuestions.appendChild(p);
  }

  function load() {
    if (!/^[a-z0-9_-]+$/i.test(slug)) {
      fail('رابط الامتحان غير صحيح. ارجع إلى الصفحة الرئيسية واختر امتحاناً من القائمة.');
      return;
    }
    fetch(slug + '.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        exam = data;
        render();
      })
      .catch(function () {
        fail('لم أجد هذا الامتحان. تأكد أن ملف الامتحان «' + slug + '.json» موجود، أو اختر امتحاناً من الصفحة الرئيسية.');
      });
  }

  function render() {
    document.title = (exam.title || 'امتحان') + ' · عبد الله فضل الله';
    elHeadTitle.textContent = exam.title || 'امتحان';
    var bits = [];
    if (exam.subject) bits.push(exam.subject);
    if (exam.grade) bits.push(exam.grade);
    if (exam.term) bits.push(exam.term);
    var qCount = (exam.questions || []).length;
    bits.push(qCount + ' أسئلة');
    bits.push((exam.marks || qCount) + ' درجات');
    elHeadSub.textContent = bits.join(' · ');

    elQuestions.innerHTML = '';

    (exam.questions || []).forEach(function (q, qi) {
      var wrap = document.createElement('section');
      wrap.className = 'q';
      wrap.id = 'q' + (qi + 1);

      var top = document.createElement('div');
      top.className = 'q-top';
      var num = document.createElement('span');
      num.className = 'q-num';
      num.textContent = String(qi + 1);
      var text = document.createElement('div');
      text.className = 'q-text';
      text.textContent = q.text;
      top.appendChild(num);
      top.appendChild(text);
      wrap.appendChild(top);

      var opts = document.createElement('div');
      opts.className = 'opts' + ((q.options || []).length > 2 ? ' two' : '');
      opts.setAttribute('role', 'group');
      opts.setAttribute('aria-label', 'اختيارات السؤال ' + (qi + 1));

      (q.options || []).forEach(function (optText, oi) {
        var label = document.createElement('label');
        label.className = 'opt-row';

        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + qi;
        input.value = String(oi);
        input.dataset.q = String(qi);
        input.dataset.o = String(oi);
        input.addEventListener('change', updateProgress);

        var face = document.createElement('span');
        face.className = 'opt';

        var letter = document.createElement('span');
        letter.className = 'opt-letter';
        letter.textContent = LETTERS[oi] || String(oi + 1);

        var body = document.createElement('span');
        body.className = 'opt-body';
        body.textContent = optText;

        face.appendChild(letter);
        face.appendChild(body);

        label.appendChild(input);
        label.appendChild(face);
        opts.appendChild(label);
      });

      wrap.appendChild(opts);
      elQuestions.appendChild(wrap);
    });

    updateProgress();
  }

  function answeredCount() {
    if (!exam) return 0;
    var n = 0;
    (exam.questions || []).forEach(function (_, qi) {
      if (elForm.querySelector('input[name="q' + qi + '"]:checked')) n++;
    });
    return n;
  }

  function updateProgress() {
    if (!exam || graded) return;
    var total = (exam.questions || []).length;
    elProgress.innerHTML = 'أجبت <b>' + answeredCount() + '</b> من ' + total;
  }

  function grade() {
    if (!exam) return;
    var total = (exam.questions || []).length;
    var right = 0;

    (exam.questions || []).forEach(function (q, qi) {
      var inputs = elForm.querySelectorAll('input[name="q' + qi + '"]');
      var chosen = null;
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) { chosen = Number(inputs[i].value); break; }
      }
      var correct = Number(q.answer);
      var isRight = chosen === correct;
      if (isRight) right++;

      for (var j = 0; j < inputs.length; j++) {
        var oi = Number(inputs[j].value);
        var face = inputs[j].nextElementSibling;
        inputs[j].disabled = true;
        if (oi === correct) {
          face.classList.add('correct');
        } else if (oi === chosen) {
          face.classList.add('wrong');
        }
      }

      var mark = document.createElement('div');
      mark.className = 'mark ' + (isRight ? 'ok' : 'bad');
      mark.textContent = isRight ? 'إجابتك صحيحة' : (chosen === null ? 'لم تُجب' : 'إجابتك غير صحيحة');
      var chosenFace = chosen !== null ? inputs[chosen].nextElementSibling : null;
      if (chosenFace) chosenFace.appendChild(mark);
      else if (inputs[correct]) inputs[correct].nextElementSibling.appendChild(mark);

      if (q.explain) {
        var ex = document.createElement('p');
        ex.className = 'explain';
        ex.textContent = 'الإجابة الصحيحة (' + (LETTERS[correct] || String(correct + 1)) + '). ' + q.explain;
        var optsBox = elQuestions.querySelector('#q' + (qi + 1) + ' .opts');
        if (optsBox && optsBox.parentNode) {
          optsBox.parentNode.insertBefore(ex, optsBox.nextSibling);
        }
      }
    });

    var marks = exam.marks || total;
    var pct = total ? Math.round((right / total) * 100) : 0;
    elScoreNum.innerHTML = 'درجتك <b>' + right + '</b> من ' + total;
    elScoreSay.textContent = verdict(pct);
    elScore.classList.add('show');
    elScoreBar.style.width = pct + '%';
    setShareLink(right, total, pct);
    sendResult(right, total);
    graded = true;
    elSubmit.style.display = 'none';
    elProgress.parentElement.style.display = 'none';
    elScore.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function setShareLink(right, total, pct) {
    if (!elShare) return;
    var name = (elName && elName.value ? elName.value.trim() : '');
    var lines = [];
    lines.push('نتيجة امتحان: ' + (exam.title || ''));
    lines.push('الاسم: ' + (name || 'بدون اسم'));
    lines.push('الدرجة: ' + right + ' من ' + total + ' (' + pct + '%)');
    if (exam.subject) lines.push(exam.subject + (exam.grade ? ' · ' + exam.grade : ''));
    elShare.href = 'https://wa.me/?text=' + encodeURIComponent(lines.join('\n'));
  }

  function verdict(pct) {
    if (pct >= 90) return 'ممتاز، أتقنت الامتحان.';
    if (pct >= 75) return 'جيد جداً، راجع الأسئلة التي أخطأت فيها فقط.';
    if (pct >= 50) return 'مقبول، راجع الشرح تحت كل سؤال أخطأت فيه.';
    return 'تحتاج مراجعة الدرس ثم أعد المحاولة.';
  }

  if (elName) {
    elName.addEventListener('change', function () {
      try { window.localStorage.setItem('student-name', elName.value.trim()); } catch (e) { /* تجاهل */ }
    });
  }

  elForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!exam || graded) return;
    var total = (exam.questions || []).length;
    var missing = total - answeredCount();
    if (missing > 0) {
      var go = window.confirm('باقي ' + missing + ' سؤال من غير إجابة. تحب تصحّح كده برضه؟');
      if (!go) return;
    }
    grade();
  });

  elRetry.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    graded = false;
    elScore.classList.remove('show');
    elSubmit.style.display = '';
    elProgress.parentElement.style.display = '';
    var marks = elQuestions.querySelectorAll('.mark, .explain');
    for (var i = 0; i < marks.length; i++) marks[i].remove();
    var faces = elQuestions.querySelectorAll('.opt');
    for (var j = 0; j < faces.length; j++) faces[j].classList.remove('correct', 'wrong');
    var inputs = elForm.querySelectorAll('input');
    for (var k = 0; k < inputs.length; k++) { inputs[k].disabled = false; inputs[k].checked = false; }
    updateProgress();
  });

  /* ---------- حفظ النتيجة في خدمة النتائج ---------- */

  function stamp() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function sendResult(right, total) {
    if (!RESULTS.enabled || !RESULTS.endpoint) return;
    var name = (elName && elName.value ? elName.value.trim() : '');
    var payload = {
      name: name,
      exam: exam.title || '',
      exam_id: slug,
      score: right,
      total: total,
      at: stamp()
    };
    try {
      fetch(RESULTS.endpoint.replace(/\/$/, '') + '/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(function () { /* الفشل لا يؤثر على عرض النتيجة */ });
    } catch (e) { /* تجاهل */ }
  }

  load();
})();
