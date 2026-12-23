/* محرك الامتحان المحمي
   ضع رابط خدمة النتائج في API_BASE بعد تركيبها، مثال:
   var API_BASE = 'https://exam-results.abdullah.workers.dev';
   الأسئلة والإجابات الصحيحة لا تصل إلى الصفحة: الخدمة تصحّح. */

var API_BASE = '';

(function () {
  'use strict';

  var LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

  /* أسماء الأصناف التي يولّدها المحرك — كل ما يخصّ الشكل في مكان واحد.
     تغيير التصميم = تغيير هذه القيم (أو إبقاؤها) + ملف CSS جديد. */
  var CLASS = {
    optionRow: 'option-item',
    option: 'option-face',
    optionLetter: 'option-prefix',
    reviewItem: 'review-item',
    reviewStem: 'review-q-text',
    reviewLineOk: 'ans-tag correct-ans',
    reviewLineBad: 'ans-tag student-wrong',
    reviewWhy: 'explanation-box',
    answered: 'answered',
    current: 'current',
    hidden: 'hidden'
  };
  var params = new URLSearchParams(window.location.search);
  var examId = (params.get('e') || '').trim();

  var state = {
    exam: null,
    attempt: null,
    questions: [],
    answers: {},
    index: 0,
    reviewOpen: false,
    submitted: false
  };

  var el = {
    loading: document.getElementById('loading'),
    closed: document.getElementById('closed'),
    blocked: document.getElementById('blocked'),
    blockedLine: document.getElementById('blocked-line'),
    intro: document.getElementById('intro'),
    runner: document.getElementById('runner'),
    done: document.getElementById('done'),
    introTitle: document.getElementById('intro-title'),
    introSubject: document.getElementById('intro-subject'),
    introTeacher: document.getElementById('intro-teacher'),
    introCount: document.getElementById('intro-count'),
    introMinutes: document.getElementById('intro-minutes'),
    introErr: document.getElementById('intro-err'),
    name: document.getElementById('name'),
    startBtn: document.getElementById('start-btn'),
    runnerTitle: document.getElementById('runner-title'),
    timer: document.getElementById('timer'),
    progressBar: document.getElementById('progress-bar'),
    qIndex: document.getElementById('q-index'),
    qTotal: document.getElementById('q-total'),
    qText: document.getElementById('q-text'),
    qOptions: document.getElementById('q-options'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    review: document.getElementById('review'),
    reviewGrid: document.getElementById('review-grid'),
    reviewCount: document.getElementById('review-count'),
    reviewOpen: document.getElementById('review-open'),
    openReview: document.getElementById('open-review'),
    submitBtn: document.getElementById('submit-btn'),
    scoreNum: document.getElementById('score-num'),
    scoreTotal: document.getElementById('score-total'),
    scoreSay: document.getElementById('score-say'),
    scoreName: document.getElementById('score-name'),
    shareWa: document.getElementById('share-wa'),
    reviewList: document.getElementById('review-list')
  };

  function show(section) {
    ['loading', 'closed', 'blocked', 'intro', 'runner', 'done'].forEach(function (k) {
      el[k].classList.toggle('hidden', k !== section);
    });
  }

  function api(path) {
    return API_BASE.replace(/\/$/, '') + path;
  }

  function storageKey() {
    return 'attempt:' + examId;
  }

  function saveAttempt() {
    try {
      sessionStorage.setItem(storageKey(), JSON.stringify({
        attempt: state.attempt, exam: state.exam, questions: state.questions, answers: state.answers, index: state.index
      }));
    } catch (e) { /* التخزين قد يكون معطلاً */ }
  }

  function loadAttempt() {
    try {
      var raw = sessionStorage.getItem(storageKey());
      if (!raw) return false;
      var data = JSON.parse(raw);
      if (!data || !data.attempt || !data.questions) return false;
      state.attempt = data.attempt;
      state.exam = data.exam;
      state.questions = data.questions;
      state.answers = data.answers || {};
      state.index = data.index || 0;
      return true;
    } catch (e) { return false; }
  }

  function clearAttempt() {
    try { sessionStorage.removeItem(storageKey()); } catch (e) { /* تجاهل */ }
  }

  /* ---------- التحميل ---------- */

  function load() {
    if (!/^[a-z0-9_-]+$/i.test(examId)) {
      show('closed');
      return;
    }
    if (!API_BASE) { loadLocal(); return; }

    fetch(api('/api/exam?e=' + encodeURIComponent(examId)), { cache: 'no-store' })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok) { show('closed'); return; }
        state.exam = res.d.exam;
        if (state.exam.closed) { show('closed'); return; }
        if (loadAttempt()) { startRunner(); return; }
        renderIntro();
        show('intro');
      })
      .catch(function () {
        el.loading.innerHTML = '<p class="err">تعذّر الاتصال بخدمة الامتحان. تحقق من الإنترنت ثم أعد تحميل الصفحة.</p>';
      });
  }

  /* ---------- الوضع المحلي: بلا خدمة، تصحيح في المتصفح ---------- */

  function localQuestions(raw) {
    return (raw.questions || []).map(function (q, i) {
      var qid = 'q' + (i + 1);
      return {
        id: qid,
        text: q.text,
        explain: q.explain || '',
        options: (q.options || []).map(function (t, j) {
          return { id: qid + '-o' + (j + 1), text: t };
        }),
        correct: qid + '-o' + (Number(q.answer) + 1)
      };
    });
  }

  function loadLocal() {
    fetch(examId + '.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('nf'); return r.json(); })
      .then(function (raw) {
        var qs = localQuestions(raw);
        if (!qs.length) throw new Error('empty');
        state.local = true;
        state.questions = qs;
        state.exam = {
          id: examId,
          title: raw.title,
          subject: raw.subject || '',
          teacher: raw.teacher || '',
          grade: raw.grade || '',
          minutes: raw.minutes || 30,
          questions: qs.length,
          access: 'public'
        };
        if (loadAttempt()) { startRunner(); return; }
        renderIntro();
        var note = document.createElement('p');
        note.className = 'fine';
        note.textContent = 'النتيجة تُحسب على جهازك ولا تُرسل للمعلم في هذه النسخة.';
        el.startBtn.parentNode.insertBefore(note, el.startBtn.nextSibling);
        show('intro');
      })
      .catch(function () { show('closed'); });
  }

  function renderIntro() {
    var e = state.exam;
    el.introTitle.textContent = e.title;
    el.introSubject.textContent = e.subject;
    el.introTeacher.textContent = e.teacher ? ('إعداد ' + e.teacher) : '';
    var formGroup = document.querySelector('#intro .form-group');
    if (formGroup) formGroup.classList.toggle('hidden', e.access === 'public');
    el.introCount.textContent = e.questions;
    el.introMinutes.textContent = e.minutes;
    document.title = e.title + ' · ' + (e.teacher || '');
    try {
      var saved = localStorage.getItem('student-name');
      if (saved) el.name.value = saved;
    } catch (err) { /* تجاهل */ }
  }

  /* ---------- البدء ---------- */

  function start() {
    if (state.local) {
      state.answers = {};
      state.index = 0;
      state.submitted = false;
      state.attempt = {
        id: 'local-' + Date.now(),
        token: 'local',
        deadline_at: new Date(Date.now() + (state.exam.minutes || 30) * 60000).toISOString()
      };
      saveAttempt();
      startRunner();
      return;
    }
    var isPublic = state.exam && state.exam.access === 'public';
    var name = el.name.value.trim();
    if (!isPublic && name.length < 3) {
      el.introErr.textContent = 'اكتب اسمك كاملاً قبل بدء الامتحان.';
      el.introErr.classList.remove('hidden');
      return;
    }
    el.introErr.classList.add('hidden');
    el.startBtn.disabled = true;
    el.startBtn.textContent = 'جارٍ البدء…';

    fetch(api('/api/start'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ exam: examId, name: name })
    })
      .then(function (r) { return r.json().then(function (d) { return { status: r.status, d: d }; }); })
      .then(function (res) {
        el.startBtn.disabled = false;
        el.startBtn.textContent = 'ابدأ الامتحان';

        if (res.status === 409 && res.d.error === 'already_attempted') {
          el.blockedLine.textContent = res.d.submitted && res.d.score != null
            ? ('درجتك السابقة: ' + res.d.score + ' من ' + res.d.total + '. لا يُسمح بمحاولة ثانية.')
            : 'بدأت هذا الامتحان من قبل ولم تُسلّمه، ولا يُسمح بمحاولة ثانية.';
          show('blocked');
          return;
        }
        if (res.status === 410 || res.d.error === 'exam_closed') { show('closed'); return; }
        if (res.status !== 200) {
          el.introErr.textContent = (res.d && res.d.message) || 'تعذّر بدء الامتحان. حاول مرة أخرى.';
          el.introErr.classList.remove('hidden');
          return;
        }

        try { localStorage.setItem('student-name', name); } catch (err) { /* تجاهل */ }
        state.attempt = res.d.attempt;
        state.exam = res.d.exam;
        state.questions = res.d.questions;
        state.answers = {};
        state.index = 0;
        saveAttempt();
        startRunner();
      })
      .catch(function () {
        el.startBtn.disabled = false;
        el.startBtn.textContent = 'ابدأ الامتحان';
        el.introErr.textContent = 'تعذر الاتصال. تحقق من الشبكة وحاول مرة أخرى.';
        el.introErr.classList.remove('hidden');
      });
  }

  /* ---------- شاشة الامتحان ---------- */

  var timerId = null;

  function startRunner() {
    show('runner');
    if (el.runnerTitle) el.runnerTitle.textContent = state.exam.title;
    el.qTotal.textContent = state.questions.length;
    renderQuestion();
    tick();
    if (!timerId) timerId = setInterval(tick, 1000);
  }

  function remainingMs() {
    if (!state.attempt) return 0;
    return Date.parse(state.attempt.deadline_at) - Date.now();
  }

  function fmt(ms) {
    if (ms < 0) ms = 0;
    var total = Math.floor(ms / 1000);
    var m = Math.floor(total / 60);
    var s = total % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function tick() {
    var ms = remainingMs();
    el.timer.textContent = fmt(ms);
    el.timer.classList.toggle('low', ms < 5 * 60 * 1000);
    if (ms <= 0 && !state.submitted) {
      clearInterval(timerId);
      timerId = null;
      submit(true);
    }
  }

  function renderQuestion() {
    var q = state.questions[state.index];
    if (!q) return;
    el.qIndex.textContent = state.index + 1;
    el.qText.textContent = q.text;
    el.qOptions.innerHTML = '';

    q.options.forEach(function (opt, oi) {
      var label = document.createElement('label');
      label.className = CLASS.optionRow;

      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'q';
      input.value = opt.id;
      input.checked = state.answers[q.id] === opt.id;
      input.addEventListener('change', function () {
        state.answers[q.id] = opt.id;
        saveAttempt();
        updateChrome();
      });

      var face = document.createElement('span');
      face.className = CLASS.option;
      var letter = document.createElement('span');
      letter.className = CLASS.optionLetter;
      letter.textContent = LETTERS[oi] || String(oi + 1);
      var body = document.createElement('span');
      body.textContent = opt.text;
      face.appendChild(letter);
      face.appendChild(body);

      label.appendChild(input);
      label.appendChild(face);
      el.qOptions.appendChild(label);
    });

    el.prevBtn.disabled = state.index === 0;
    el.nextBtn.textContent = state.index === state.questions.length - 1 ? 'مراجعة وتسليم' : 'التالي';
    updateChrome();
  }

  function updateChrome() {
    var total = state.questions.length || 1;
    var pct = Math.round(((state.index + 1) / total) * 100);
    el.progressBar.style.width = pct + '%';
    if (state.reviewOpen) renderReview();
    saveAttempt();
  }

  function go(delta) {
    var next = state.index + delta;
    if (next < 0) return;
    if (next >= state.questions.length) { openReview(); return; }
    state.index = next;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openReview() {
    state.reviewOpen = true;
    el.review.classList.remove('hidden');
    el.reviewOpen.classList.add('hidden');
    renderReview();
    el.review.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderReview() {
    el.reviewGrid.innerHTML = '';
    state.questions.forEach(function (q, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = i + 1;
      if (state.answers[q.id]) b.classList.add(CLASS.answered);
      if (i === state.index) b.classList.add(CLASS.current);
      b.addEventListener('click', function () {
        state.index = i;
        el.review.classList.add('hidden');
        el.reviewOpen.classList.remove('hidden');
        state.reviewOpen = false;
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      el.reviewGrid.appendChild(b);
    });
    var answered = Object.keys(state.answers).length;
    var missing = state.questions.length - answered;
    el.reviewCount.textContent = missing
      ? ('باقي ' + missing + ' سؤالاً بدون إجابة.')
      : 'أجبت كل الأسئلة.';
  }

  /* ---------- التسليم ---------- */

  function submit(auto) {
    if (state.submitted || !state.attempt) return;
    if (!auto) {
      var missing = state.questions.length - Object.keys(state.answers).length;
      if (missing && !window.confirm('باقي ' + missing + ' سؤالاً بدون إجابة. هل تريد التسليم الآن؟')) return;
    }
    if (state.local) { localSubmit(); return; }
    state.submitted = true;
    el.submitBtn.disabled = true;
    el.submitBtn.textContent = 'جارٍ التسليم…';

    var answers = state.questions.map(function (q) {
      return { q: q.id, o: state.answers[q.id] || null };
    });

    fetch(api('/api/submit'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ attempt: state.attempt.id, token: state.attempt.token, answers: answers })
    })
      .then(function (r) { return r.json().then(function (d) { return { status: r.status, d: d }; }); })
      .then(function (res) {
        if (res.status !== 200) {
          state.submitted = false;
          el.submitBtn.disabled = false;
          el.submitBtn.textContent = 'تسليم الامتحان';
          window.alert((res.d && res.d.message) || 'تعذّر التسليم. أعد المحاولة.');
          return;
        }
        clearAttempt();
        if (timerId) { clearInterval(timerId); timerId = null; }
        renderResult(res.d);
      })
      .catch(function () {
        state.submitted = false;
        el.submitBtn.disabled = false;
        el.submitBtn.textContent = 'تسليم الامتحان';
        window.alert('تعذر الاتصال أثناء التسليم. الإجابات محفوظة على جهازك، اضغط تسليم مرة أخرى.');
      });
  }

  function localSubmit() {
    state.submitted = true;
    if (timerId) { clearInterval(timerId); timerId = null; }
    var score = 0;
    var review = state.questions.map(function (q) {
      var picked = state.answers[q.id] || null;
      var ok = picked === q.correct;
      if (ok) score++;
      var pickedText = '';
      var correctText = '';
      q.options.forEach(function (o) {
        if (o.id === picked) pickedText = o.text;
        if (o.id === q.correct) correctText = o.text;
      });
      return { text: q.text, ok: ok, picked_text: pickedText, correct_text: correctText, explain: q.explain };
    });
    var name = '';
    try { name = localStorage.getItem('student-name') || ''; } catch (e) { /* تجاهل */ }
    clearAttempt();
    renderResult({
      result: { score: score, total: state.questions.length, name: name || 'زائر', exam: state.exam.title },
      review: review
    });
  }

  function renderResult(data) {
    var r = data.result;
    el.scoreNum.textContent = r.score;
    el.scoreTotal.textContent = r.total;
    el.scoreSay.textContent = verdict(r.score, r.total);
    el.scoreName.textContent = r.name + ' · ' + r.exam;

    var pct = r.total ? Math.round((r.score / r.total) * 100) : 0;
    el.shareWa.href = 'https://wa.me/?text=' + encodeURIComponent(
      'نتيجة امتحان: ' + r.exam + '\nالاسم: ' + r.name + '\nالدرجة: ' + r.score + ' من ' + r.total + ' (' + pct + '%)'
    );

    el.reviewList.innerHTML = '';
    (data.review || []).forEach(function (item, i) {
      var box = document.createElement('div');
      box.className = CLASS.reviewItem;

      var stem = document.createElement('p');
      stem.className = CLASS.reviewStem;
      stem.textContent = (i + 1) + '. ' + item.text;
      box.appendChild(stem);

      if (item.ok) {
        var good = document.createElement('p');
        good.className = CLASS.reviewLineOk;
        good.textContent = 'إجابتك صحيحة: ' + item.picked_text;
        box.appendChild(good);
      } else {
        var wrong = document.createElement('p');
        wrong.className = CLASS.reviewLineBad;
        wrong.textContent = item.picked_text ? ('إجابتك: ' + item.picked_text) : 'لم تُجب عن هذا السؤال.';
        box.appendChild(wrong);

        var right = document.createElement('p');
        right.className = CLASS.reviewLineOk;
        right.textContent = 'الإجابة الصحيحة: ' + item.correct_text;
        box.appendChild(right);

        if (item.explain) {
          var why = document.createElement('p');
          why.className = CLASS.reviewWhy;
          why.textContent = item.explain;
          box.appendChild(why);
        }
      }
      el.reviewList.appendChild(box);
    });

    show('done');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function verdict(score, total) {
    var pct = total ? (score / total) * 100 : 0;
    if (pct >= 90) return 'ممتاز، أتقنت الامتحان.';
    if (pct >= 75) return 'جيد جداً، راجع الأسئلة التي أخطأت فيها.';
    if (pct >= 50) return 'مقبول، راجع شرح كل سؤال أخطأت فيه بالأسفل.';
    return 'تحتاج مراجعة الباب ثم العودة للامتحان.';
  }

  /* ---------- الأحداث ---------- */

  /* الخط: يُحفظ على جهازه فلا يعيد اختياره */
  (function initFace() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.face-switch button'));
    function apply(face) {
      document.body.setAttribute('data-face', face === 'sans' ? 'sans' : 'naskh');
      buttons.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-face') === face);
      });
      try { localStorage.setItem('exam-face', face); } catch (e) { /* تجاهل */ }
    }
    var saved = 'naskh';
    try { saved = localStorage.getItem('exam-face') || 'naskh'; } catch (e) { /* تجاهل */ }
    apply(saved);
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-face')); });
    });
  })();

  el.startBtn.addEventListener('click', start);
  el.name.addEventListener('keydown', function (e) { if (e.key === 'Enter') start(); });
  el.prevBtn.addEventListener('click', function () { go(-1); });
  el.nextBtn.addEventListener('click', function () { go(1); });
  el.openReview.addEventListener('click', openReview);
  el.submitBtn.addEventListener('click', function () { submit(false); });

  window.addEventListener('beforeunload', function (e) {
    if (state.attempt && !state.submitted) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  load();
})();
