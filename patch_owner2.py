import re
p='/tmp/site/index.html'
s=open(p,encoding='utf-8').read()
orig=s

# 1. remove footer entry button
old_footer = """                    <button onclick="openOwnerLogin()" class="mt-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 transition flex items-center gap-1.5 md:mx-0 mx-auto"><i class="fa-solid fa-user-shield"></i> دخول المالك</button>\n"""
assert old_footer in s
s = s.replace(old_footer, "", 1)

# 2. remove the owner modal block
start = s.index("    <!-- نافذة دخول المالك -->")
end = s.index("    <!-- نافذة تبديل الصف للمالك -->")
s = s[:start] + s[end:]

# 3. replace openOwnerLogin + ownerLogin with the private-link flow
js_start = s.index("        function openOwnerLogin() {")
js_end = s.index("        function exitOwnerMode() {")
new_js = '''        function ownerLinkToken() {
            var h = location.hash || '';
            var m = h.match(/^#owner=([^&]+)/);
            return m ? decodeURIComponent(m[1]) : '';
        }

        async function ownerFromLink() {
            var token = ownerLinkToken();
            if (!token) return false;
            try { history.replaceState(history.state, '', location.pathname + location.search + '#/home'); } catch (e) {}
            try {
                var r = await fetch(API + '/api/admin/settings?key=' + encodeURIComponent(token));
                if (!r.ok) return false;
                var prevGrade = (currentUser && currentUser.grade) ? String(currentUser.grade) : '1';
                currentUser = {
                    name: OWNER_NAME, phone: '', parentPhone: '', grade: prevGrade,
                    role: 'owner', locked: false, token: null, ownerKey: token, email: '', endsAt: null
                };
                try {
                    localStorage.setItem('dr_chem_user', JSON.stringify(currentUser));
                    localStorage.setItem(OWNER_KEY_STORE, token);
                } catch (e) {}
                updateUIForUser();
                showDashboard();
                showToast('key', 'وضع المالك', 'إنت في وضع المالك: كل حاجة مفتوحة، ومن غير رقم ومن غير كود.', 'success');
                return true;
            } catch (e) { return false; }
        }

        window.addEventListener('load', function () { setTimeout(ownerFromLink, 300); setTimeout(ownerFromLink, 1400); });
        window.addEventListener('hashchange', function () { if (ownerLinkToken()) ownerFromLink(); });

'''
s = s[:js_start] + new_js + s[js_end:]

# 4. drop ownerModal from NAV_MODALS
s = s.replace("'ownerModal', 'ownerGradeModal'", "'ownerGradeModal'", 1)

open(p,'w',encoding='utf-8').write(s)
print('ok', len(orig), '->', len(s))
print('openOwnerLogin left:', s.count('openOwnerLogin'))
print('ownerModal left:', s.count('ownerModal'))
print('ownerFromLink:', s.count('ownerFromLink'))
