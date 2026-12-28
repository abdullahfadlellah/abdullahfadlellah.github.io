# الخادم (Cloudflare Worker + D1)

هذا المجلد فيه كل ما يحتاجه الخادم الذي يحمي محتوى المنصة:

- `worker.js` — العامل نفسه: تسجيل الطلاب بكود، تقديم بنك الأسئلة للمشتركين فقط، ولوحة إدارة بسيطة.
- `schema.sql` — جداول قاعدة البيانات (أكواد، طلاب، بنوك أسئلة).

## النشر (مرة واحدة)

1. Cloudflare → Storage & databases → D1 → Create database بالاسم `exam-results`.
2. افتح الداتابيز → Console → الصق محتوى `schema.sql` → Execute.
3. Workers & Pages → Create → Worker بالاسم `exam-results` → Deploy.
4. Edit code → امسح الكود الافتراضي والصق `worker.js` → Deploy.
5. Settings → Bindings:
   - D1 database: الاسم `DB` → اختر `exam-results`.
   - Secret: الاسم `ADMIN_KEY` → كلمة إدارة طويلة من اختيارك (هي مفتاح لوحة المعلّم).
6. Settings → Domains & Routes → Enable `workers.dev` → اختر الاسم `abdullah`
   فيصبح العنوان: `https://exam-results.abdullah.workers.dev`

## الاستخدام اليومي

- **إصدار أكواد:** افتح `https://exam-results.abdullah.workers.dev/admin` → اكتب `ADMIN_KEY` →
  اكتب العدد → «أصدر». كل كود لطالب واحد ورقم موبايل واحد، ويظهر في الجدول «متاح» أو «مستخدم».
- **متابعة المسجلين:** نفس الصفحة، جدول الطلاب بالاسم والموبايل والصف والكود والتاريخ.
- **رفع بنك أسئلة:** `POST /api/admin/bank` بجسم `{ "gradeId": "s1", "data": { ... } }`
  والترويسة `x-admin-key`. هذا يضع البنك في قاعدة البيانات بدل ملف عام.

## واجهات العامل

| المسار | الوصف |
| --- | --- |
| `POST /api/register` | `{name, mobile, code, gradeId}` → يرجع `token` |
| `GET /api/me` | بيانات الطالب (Bearer token) |
| `GET /api/bank?grade=s1` | بنك أسئلة الصف (Bearer token) |
| `GET/POST /api/admin/codes` | عرض/إصدار أكواد (x-admin-key) |
| `GET /api/admin/students` | كل المسجلين (x-admin-key) |
| `GET/POST /api/admin/bank` | قراءة/كتابة بنك صف (x-admin-key) |

## ملاحظات

- لا يوجد بريد إلكتروني في التسجيل: الاسم + الموبايل + الكود فقط.
- حجز الكود ذري (`UPDATE ... WHERE used_at IS NULL`)، فلا يمكن لطالبين استخدام نفس الكود.
- رقم الموبايل فريد: لا يسجل نفس الرقم مرتين.
- تكلفة التشغيل صفر على الخطة المجانية (100 ألف طلب يومياً، و5 جيجا لقاعدة D1).
