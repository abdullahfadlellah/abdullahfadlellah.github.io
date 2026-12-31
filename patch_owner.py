import re, sys

p = '/tmp/site/index.html'
s = open(p, encoding='utf-8').read()
orig = s
applied = []

def sub(old, new, label):
    global s
    if old not in s:
        print('MISS:', label)
        return False
    s = s.replace(old, new, 1)
    applied.append(label)
    return True

# ---------- 1. owner + grade modals, owner badge ----------
MODALS = '''
    <!-- نافذة دخول المالك -->
    <div id="ownerModal" class="hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm items-center justify-center p-4">
        <div class="modal-pop bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            <div class="bg-gradient-to-l from-amber-600 to-amber-800 p-5 text-white flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-extrabold">دخول المالك</h3>
                    <p class="text-xs text-amber-100">مفتاح لوحة المعلّم — من غير رقم ومن غير كود ومن غير جهاز</p>
                </div>
                <button onclick="closeModal('ownerModal')" class="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition"><i class="fa-solid fa-xmark text-lg"></i></button>
            </div>
            <div class="p-5 space-y-4">
                <div>
                    <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">مفتاح المالك</label>
                    <input type="password" id="ownerKeyInput" dir="ltr" autocomplete="off" placeholder="admin key"
                        class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-amber-500 outline-none text-sm font-mono">
                    <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-semibold">السيرفر هو اللي بيتحقق من المفتاح، والمفتاح مش مكتوب في الصفحة.</p>
                </div>
                <div id="ownerKeyError" class="hidden p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-xs font-bold text-rose-700 dark:text-rose-300">المفتاح مش صح. جرّب تاني.</div>
                <button onclick="ownerLogin()" id="ownerLoginBtn" class="w-full py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm transition flex items-center justify-center gap-2"><i class="fa-solid fa-key"></i> دخول كمالك</button>
            </div>
        </div>
    </div>

    <!-- نافذة تبديل الصف للمالك -->
    <div id="ownerGradeModal" class="hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm items-center justify-center p-4">
        <div class="modal-pop bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden">
            <div class="bg-gradient-to-l from-amber-600 to-amber-800 p-4 text-white flex items-center justify-between">
                <div>
                    <h3 class="text-base font-extrabold">تبديل الصف — وضع المالك</h3>
                    <p class="text-[11px] text-amber-100">المنصة هتعرض محتوى الصف اللي تختاره زي ما الطالب بيشوفه</p>
                </div>
                <button onclick="closeModal('ownerGradeModal')" class="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition"><i class="fa-solid fa-xmark text-lg"></i></button>
            </div>
            <div class="p-4 space-y-2" id="ownerGradeList"></div>
        </div>
    </div>

    <!-- شارة وضع المالك -->
    <div id="ownerBadge" class="hidden fixed bottom-4 left-4 z-40 px-3 py-1.5 rounded-full bg-amber-600 text-white text-[11px] font-black shadow-lg items-center gap-1.5">
        <i class="fa-solid fa-user-shield"></i> وضع المالك
    </div>

'''
sub('    <!-- ==================== 4. النوافذ المنبثقة (Modals) ==================== -->',
    MODALS + '    <!-- ==================== 4. النوافذ المنبثقة (Modals) ==================== -->',
    'modals')

# ---------- 2. isSubscriberUser ----------
sub("""        function isSubscriberUser() {
            return !!(currentUser && currentUser.role === 'subscriber' && !currentUser.locked);
        }""",
    """        function isSubscriberUser() {
            /* وضع المالك بيفتح كل حاجة بدون اشتراك — والتحقق منه في السيرفر عند الدخول */
            if (currentUser && currentUser.role === 'owner' && !currentUser.locked) return true;
            return !!(currentUser && currentUser.role === 'subscriber' && !currentUser.locked);
        }
        function isOwner() { return !!(currentUser && currentUser.role === 'owner'); }""",
    'isSubscriberUser')

# ---------- 3. openLesson guard ----------
sub("            if (!currentUser || !currentUser.token) { openAuthModal(); return; }",
    "            if (!currentUser || (!currentUser.token && currentUser.role !== 'owner')) { openAuthModal(); return; }",
    'openLesson')

# ---------- 4. grade header button ----------
sub('onclick="openAuthModal()" id="gradeHeaderBtn"', 'onclick="onGradeHeaderClick()" id="gradeHeaderBtn"', 'gradeBtn')

# ---------- 5. owner branch in renderAccountState ----------
sub("            if (!currentUser) { subBtn.classList.remove('hidden'); chip.classList.add('hidden'); return; }",
    """            if (!currentUser) { subBtn.classList.remove('hidden'); chip.classList.add('hidden'); var ob0 = document.getElementById('ownerBadge'); if (ob0) { ob0.classList.add('hidden'); ob0.classList.remove('flex'); } return; }
            if (currentUser.role === 'owner') {
                chip.textContent = 'وضع المالك';
                chip.className = 'px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60';
                chip.classList.remove('hidden');
                subBtn.classList.add('hidden');
                var ob = document.getElementById('ownerBadge');
                if (ob) { ob.classList.remove('hidden'); ob.classList.add('flex'); }
                return;
            }
            var obx = document.getElementById('ownerBadge');
            if (obx) { obx.classList.add('hidden'); obx.classList.remove('flex'); }""",
    'renderAccountState')

# ---------- 6. owner JS ----------
OWNER_JS = '''        /* ==================== وضع المالك ==================== */
        var OWNER_KEY_STORE = 'cf_admin_key';
        var OWNER_NAME = 'عبد الله فضل الله';

        function openOwnerLogin() {
            var m = document.getElementById('ownerModal');
            var err = document.getElementById('ownerKeyError');
            if (err) err.classList.add('hidden');
            var inp = document.getElementById('ownerKeyInput');
            if (inp) inp.value = '';
            if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
            if (inp) setTimeout(function () { inp.focus(); }, 80);
        }

        async function ownerLogin() {
            var inp = document.getElementById('ownerKeyInput');
            var key = (inp && inp.value ? inp.value : '').trim();
            if (!key) return;
            var btn = document.getElementById('ownerLoginBtn');
            var err = document.getElementById('ownerKeyError');
            if (err) err.classList.add('hidden');
            if (btn) btn.disabled = true;
            try {
                var r = await fetch(API + '/api/admin/settings?key=' + encodeURIComponent(key));
                if (!r.ok) { if (err) err.classList.remove('hidden'); return; }
                var prevGrade = (currentUser && currentUser.grade) ? String(currentUser.grade) : '1';
                currentUser = {
                    name: OWNER_NAME, phone: '', parentPhone: '', grade: prevGrade,
                    role: 'owner', locked: false, token: null, ownerKey: key, email: '', endsAt: null
                };
                try {
                    localStorage.setItem('dr_chem_user', JSON.stringify(currentUser));
                    localStorage.setItem(OWNER_KEY_STORE, key);
                } catch (e) {}
                closeModal('ownerModal');
                updateUIForUser();
                showDashboard();
                showToast('key', 'وضع المالك اتفعّل', 'كل حاجة مفتوحة لك، ومن غير رقم ولا كود ولا جهاز. العلامة الذهبية تحت بتقول إنك في وضع المالك.', 'success');
            } catch (e) {
                if (err) err.classList.remove('hidden');
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        function exitOwnerMode() {
            try { localStorage.removeItem(OWNER_KEY_STORE); } catch (e) {}
            logoutStudent();
        }

        function onGradeHeaderClick() {
            if (isOwner()) { openOwnerGradeSwitch(); return; }
            openAuthModal();
        }

        function openOwnerGradeSwitch() {
            var list = document.getElementById('ownerGradeList');
            if (list) {
                list.innerHTML = '';
                Object.keys(GRADE_NAMES).forEach(function (g) {
                    var active = currentUser && String(currentUser.grade) === String(g);
                    var b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'w-full text-right px-4 py-3 rounded-2xl text-sm font-extrabold transition flex items-center justify-between ' +
                        (active ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700');
                    b.innerHTML = '<span>' + GRADE_NAMES[g] + '</span>' + (active ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-chevron-left text-[11px] opacity-60"></i>');
                    b.onclick = function () { setOwnerGrade(g); };
                    list.appendChild(b);
                });
                var back = document.createElement('button');
                back.type = 'button';
                back.className = 'w-full text-right px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition mt-1';
                back.innerHTML = '<i class="fa-solid fa-rotate-right ml-1"></i> رجوع للصف الحالي';
                back.onclick = function () { closeModal('ownerGradeModal'); };
                list.appendChild(back);
            }
            var m = document.getElementById('ownerGradeModal');
            if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
        }

        function setOwnerGrade(g) {
            if (!isOwner()) return;
            currentUser.grade = String(g);
            try { localStorage.setItem('dr_chem_user', JSON.stringify(currentUser)); } catch (e) {}
            closeModal('ownerGradeModal');
            updateUIForUser();
            var dash = document.getElementById('view-dashboard');
            if (dash && !dash.classList.contains('hidden')) { showDashboard(true); }
            else { showDashboard(true); }
            showToast('key', 'الصف اتغيّر', 'المنصة دلوقتي بتعرض محتوى ' + (GRADE_NAMES[String(g)] || '') + ' زي ما الطالب بيشوفه.', 'success');
        }

        function openTeacherPanel() {
            window.open(API + '/admin', '_blank', 'noopener');
        }

'''
sub("        function updateUIForUser() {", OWNER_JS + "        function updateUIForUser() {", 'ownerJS')

# ---------- 7. footer entry ----------
sub("""                    <p class="text-sm font-bold text-brand-600 dark:text-brand-400">منصة مستر عبد الله فضل الله</p>
                    """,
    """                    <p class="text-sm font-bold text-brand-600 dark:text-brand-400">منصة مستر عبد الله فضل الله</p>
                    <button onclick="openOwnerLogin()" class="mt-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 transition flex items-center gap-1.5 md:mx-0 mx-auto"><i class="fa-solid fa-user-shield"></i> دخول المالك</button>
                    """,
    'footerEntry')

# ---------- 8. account menu: teacher panel + owner line ----------
sub("""            <button onclick="closeAccountMenu(); logoutStudent()" """,
    """            <button id="accountTeacherBtn" onclick="closeAccountMenu(); openTeacherPanel()" class="hidden w-full text-right px-3 py-2.5 rounded-xl text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition flex items-center gap-2">
                <i class="fa-solid fa-user-shield"></i>
                <span>لوحة المعلّم — الأرقام والأجهزة والصفوف</span>
            </button>
            <button onclick="closeAccountMenu(); logoutStudent()" """,
    'accountMenuBtn')

# show/hide teacher button in renderAvatar (owner only)
sub("        function renderAvatar() {",
    """        function renderAvatar() {
            var tb = document.getElementById('accountTeacherBtn');
            if (tb) { if (isOwner()) tb.classList.remove('hidden'); else tb.classList.add('hidden'); }""",
    'renderAvatar')

# ---------- 9. NAV_MODALS ----------
sub("var NAV_MODALS = ['authModal', 'infoModal', 'avatarModal', 'searchModal'];",
    "var NAV_MODALS = ['authModal', 'infoModal', 'avatarModal', 'searchModal', 'ownerModal', 'ownerGradeModal'];",
    'navModals')

open(p, 'w', encoding='utf-8').write(s)
print('applied:', applied)
print('size', len(orig), '->', len(s))
