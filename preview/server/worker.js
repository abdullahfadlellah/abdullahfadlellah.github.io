/**
 * exam-results worker — تسجيل الطلاب بكود، تقديم بنك الأسئلة، ولوحة بسيطة للمعلّم.
 * Cloudflare Worker + D1. لا يحتاج أي بناء (single file, module worker).
 *
 * Bindings المطلوبة:
 *   DB         → D1 database (exam-results)
 *   ADMIN_KEY  → secret: كلمة المعلّم للوحة الإدارة
 *
 * المسارات:
 *   GET  /                       صفحة بسيطة
 *   GET  /admin                  لوحة المعلّم (إصدار أكواد + قائمة المسجلين)
 *   GET  /api/health
 *   POST /api/register           {name, mobile, code, gradeId}  → {token, student}
 *   GET  /api/me                 Authorization: Bearer <token>
 *   GET  /api/bank?grade=s1      Authorization: Bearer <token>  → bank json
 *   GET  /api/admin/codes        x-admin-key
 *   POST /api/admin/codes        {count, note}
 *   GET  /api/admin/students     x-admin-key
 *   POST /api/admin/bank         {gradeId, data}
 *   GET  /api/admin/bank?grade=  x-admin-key
 */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type, authorization, x-admin-key',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'content-type': 'application/json; charset=utf-8' }
  });

const now = () => new Date().toISOString();
const clean = s => String(s == null ? '' : s).trim();

function randomCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let out = '';
  for (const b of bytes) out += abc[b % abc.length];
  return 'ABD-' + out;
}

function randomToken() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function readJson(request) {
  try { return await request.json(); } catch (e) { return {}; }
}

function studentByToken(request, env) {
  const auth = request.headers.get('authorization') || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  if (!token) return Promise.resolve(null);
  return env.DB.prepare('SELECT id, name, mobile, grade_id, created_at FROM students WHERE token = ?')
    .bind(token).first();
}

const isAdmin = (request, env) =>
  (request.headers.get('x-admin-key') || '') === (env.ADMIN_KEY || '\u0000none');

/* ---------------- لوحة المعلّم ---------------- */
function adminPage() {
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>لوحة المعلّم · أكواد الاشتراك</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800&display=swap" rel="stylesheet">
<style>
body{font-family:Cairo,Tahoma,sans-serif;background:#f1f5f9;color:#1e293b;margin:0;padding:18px;line-height:1.8}
.wrap{max-width:820px;margin:auto}
h1{font-size:20px;margin:0 0 4px}.sub{color:#64748b;font-size:13px;margin-bottom:18px}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:16px;margin-bottom:14px;box-shadow:0 4px 16px rgba(15,23,42,.06)}
input,button{font-family:inherit;font-size:14px}
input{width:100%;padding:11px 13px;border:2px solid #e2e8f0;border-radius:10px;margin-bottom:9px}
button{background:#0284c7;color:#fff;border:0;border-radius:10px;padding:10px 16px;font-weight:800;cursor:pointer}
button.ghost{background:#fff;color:#0284c7;border:1px solid #0284c7}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{text-align:right;padding:7px 6px;border-bottom:1px solid #e2e8f0}
code{background:#eef4fa;padding:2px 7px;border-radius:6px;font-size:13px;direction:ltr;display:inline-block}
.muted{color:#64748b;font-size:12px}.row{display:flex;gap:8px;flex-wrap:wrap}
</style></head><body><div class="wrap">
<h1>لوحة المعلّم</h1>
<div class="sub">إصدار أكواد الاشتراك ومتابعة الطلاب المسجلين.</div>

<div class="card" id="login">
  <div class="muted">أدخل كلمة الإدارة (ADMIN_KEY) للمتابعة.</div>
  <input id="key" type="password" placeholder="كلمة الإدارة">
  <button onclick="saveKey()">دخول</button>
</div>

<div id="app" style="display:none">
  <div class="card">
    <b>إصدار أكواد جديدة</b>
    <div class="muted">كل كود يُستخدم لطالب واحد ورقم موبايل واحد فقط.</div>
    <div class="row" style="margin-top:8px">
      <input id="count" type="number" value="10" min="1" max="100" style="max-width:110px">
      <input id="note" placeholder="ملاحظة (اختياري): دفعة أكتوبر" style="flex:1">
      <button onclick="makeCodes()">أصدر</button>
    </div>
  </div>
  <div class="card">
    <b>الأكواد</b>
    <table><thead><tr><th>الكود</th><th>ملاحظة</th><th>الحالة</th><th>الطالب</th></tr></thead><tbody id="codes"></tbody></table>
  </div>
  <div class="card">
    <b>الطلاب المسجلون</b>
    <table><thead><tr><th>الاسم</th><th>الموبايل</th><th>الصف</th><th>الكود</th><th>التاريخ</th></tr></thead><tbody id="students"></tbody></table>
  </div>
</div>
<script>
const key = () => localStorage.getItem('cf_admin_key') || '';
const H = () => ({ 'content-type': 'application/json', 'x-admin-key': key() });
function saveKey(){ localStorage.setItem('cf_admin_key', document.getElementById('key').value.trim()); boot(); }
async function boot(){
  if(!key()) return;
  document.getElementById('login').style.display='none';
  document.getElementById('app').style.display='block';
  await loadCodes(); await loadStudents();
}
async function loadCodes(){
  const r = await fetch('/api/admin/codes', { headers: H() });
  if(!r.ok){ document.getElementById('codes').innerHTML='<tr><td colspan=4 class=muted>تعذّر التحميل - راجع كلمة الإدارة</td></tr>'; return; }
  const d = await r.json();
  document.getElementById('codes').innerHTML = (d.codes||[]).map(c =>
    '<tr><td><code>'+c.code+'</code></td><td>'+(c.note||'')+'</td><td>'+(c.used_at?'مستخدم':'متاح')+'</td><td>'+(c.student_name||'-')+'</td></tr>').join('')
    || '<tr><td colspan=4 class=muted>لا توجد أكواد بعد</td></tr>';
}
async function loadStudents(){
  const r = await fetch('/api/admin/students', { headers: H() });
  if(!r.ok) return;
  const d = await r.json();
  document.getElementById('students').innerHTML = (d.students||[]).map(s =>
    '<tr><td>'+s.name+'</td><td><code>'+s.mobile+'</code></td><td>'+(s.grade_id||'')+'</td><td><code>'+(s.code||'')+'</code></td><td>'+(s.created_at||'').slice(0,10)+'</td></tr>').join('')
    || '<tr><td colspan=5 class=muted>لا يوجد طلاب بعد</td></tr>';
}
async function makeCodes(){
  const count = Number(document.getElementById('count').value||10);
  const note = document.getElementById('note').value.trim();
  const r = await fetch('/api/admin/codes', { method:'POST', headers: H(), body: JSON.stringify({count, note}) });
  if(r.ok){ document.getElementById('note').value=''; await loadCodes(); } else { alert('تعذّر إصدار الأكواد'); }
}
boot();
</script></div></body></html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    try {
      if (url.pathname === '/' ) {
        return new Response('exam-results worker is running', { headers: { ...CORS, 'content-type': 'text/plain; charset=utf-8' } });
      }
      if (url.pathname === '/admin') {
        return new Response(adminPage(), { headers: { 'content-type': 'text/html; charset=utf-8' } });
      }
      if (url.pathname === '/api/health') return json({ ok: true, time: now() });

      /* ---------- تسجيل الطالب ---------- */
      if (url.pathname === '/api/register' && request.method === 'POST') {
        const body = await readJson(request);
        const name = clean(body.name);
        const mobile = clean(body.mobile).replace(/[\s-]/g, '');
        const code = clean(body.code).toUpperCase();
        const gradeId = clean(body.gradeId);

        if (name.length < 3) return json({ error: 'اكتب اسم الطالب كاملاً.' }, 400);
        if (!/^01[0125][0-9]{8}$/.test(mobile)) return json({ error: 'رقم الموبايل غير صحيح.' }, 400);
        if (!code) return json({ error: 'اكتب كود الاشتراك.' }, 400);

        const exists = await env.DB.prepare('SELECT id FROM students WHERE mobile = ?').bind(mobile).first();
        if (exists) return json({ error: 'رقم الموبايل مسجل بالفعل. تواصل مع مستر عبد الله.' }, 409);

        const row = await env.DB.prepare('SELECT code FROM codes WHERE code = ? AND used_at IS NULL').bind(code).first();
        if (!row) return json({ error: 'الكود غير معروف أو مستخدم بالفعل.' }, 403);

        const token = randomToken();
        const stamp = now();

        // حجز الكود بشكل ذري: أول طالب فقط ينجح
        const claim = await env.DB.prepare('UPDATE codes SET used_at = ? WHERE code = ? AND used_at IS NULL')
          .bind(stamp, code).run();
        if (!claim.meta || claim.meta.changes !== 1) {
          return json({ error: 'الكود غير معروف أو مستخدم بالفعل.' }, 403);
        }

        try {
          const ins = await env.DB.prepare(
            'INSERT INTO students (name, mobile, code, grade_id, token, created_at) VALUES (?, ?, ?, ?, ?, ?)'
          ).bind(name, mobile, code, gradeId, token, stamp).run();
          const id = ins.meta && ins.meta.last_row_id;
          await env.DB.prepare('UPDATE codes SET student_id = ? WHERE code = ?').bind(id, code).run();
          return json({ token, student: { id, name, mobile, grade_id: gradeId } });
        } catch (e) {
          // رجّع الكود لو فشل حفظ الطالب
          await env.DB.prepare('UPDATE codes SET used_at = NULL, student_id = NULL WHERE code = ?').bind(code).run();
          return json({ error: 'تعذّر إتمام التسجيل. حاول مرة أخرى.' }, 500);
        }
      }

      /* ---------- بيانات الطالب ---------- */
      if (url.pathname === '/api/me') {
        const st = await studentByToken(request, env);
        if (!st) return json({ error: 'unauthorized' }, 401);
        return json({ student: st });
      }

      /* ---------- بنك الأسئلة (للمشتركين فقط) ---------- */
      if (url.pathname === '/api/bank') {
        const st = await studentByToken(request, env);
        if (!st) return json({ error: 'unauthorized' }, 401);
        const grade = clean(url.searchParams.get('grade')) || st.grade_id;
        const row = await env.DB.prepare('SELECT grade_id, data, updated_at FROM banks WHERE grade_id = ?').bind(grade).first();
        if (!row) return json({ error: 'no bank' }, 404);
        return new Response(row.data, { headers: { ...CORS, 'content-type': 'application/json; charset=utf-8' } });
      }

      /* ---------- الإدارة ---------- */
      if (url.pathname.startsWith('/api/admin/')) {
        if (!isAdmin(request, env)) return json({ error: 'forbidden' }, 403);

        if (url.pathname === '/api/admin/codes' && request.method === 'GET') {
          const { results } = await env.DB.prepare(
            `SELECT c.code, c.note, c.created_at, c.used_at, s.name AS student_name
             FROM codes c LEFT JOIN students s ON s.id = c.student_id
             ORDER BY c.created_at DESC LIMIT 500`
          ).all();
          return json({ codes: results || [] });
        }

        if (url.pathname === '/api/admin/codes' && request.method === 'POST') {
          const body = await readJson(request);
          const count = Math.max(1, Math.min(100, Number(body.count) || 10));
          const note = clean(body.note).slice(0, 80);
          const stamp = now();
          const made = [];
          for (let i = 0; i < count; i++) {
            for (let attempt = 0; attempt < 5; attempt++) {
              const code = randomCode();
              const r = await env.DB.prepare('INSERT OR IGNORE INTO codes (code, note, created_at) VALUES (?, ?, ?)')
                .bind(code, note, stamp).run();
              if (r.meta && r.meta.changes === 1) { made.push(code); break; }
            }
          }
          return json({ created: made });
        }

        if (url.pathname === '/api/admin/students') {
          const { results } = await env.DB.prepare(
            'SELECT id, name, mobile, grade_id, code, created_at FROM students ORDER BY created_at DESC LIMIT 1000'
          ).all();
          return json({ students: results || [] });
        }

        if (url.pathname === '/api/admin/bank' && request.method === 'POST') {
          const body = await readJson(request);
          const gradeId = clean(body.gradeId);
          if (!gradeId || !body.data) return json({ error: 'gradeId and data required' }, 400);
          const data = typeof body.data === 'string' ? body.data : JSON.stringify(body.data);
          await env.DB.prepare(
            `INSERT INTO banks (grade_id, data, updated_at) VALUES (?, ?, ?)
             ON CONFLICT(grade_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
          ).bind(gradeId, data, now()).run();
          return json({ ok: true, gradeId });
        }

        if (url.pathname === '/api/admin/bank' && request.method === 'GET') {
          const grade = clean(url.searchParams.get('grade'));
          const row = await env.DB.prepare('SELECT grade_id, data, updated_at FROM banks WHERE grade_id = ?').bind(grade).first();
          if (!row) return json({ error: 'no bank' }, 404);
          return new Response(row.data, { headers: { ...CORS, 'content-type': 'application/json; charset=utf-8' } });
        }
      }

      return json({ error: 'not found' }, 404);
    } catch (e) {
      return json({ error: 'server error', detail: String(e && e.message || e) }, 500);
    }
  }
};
