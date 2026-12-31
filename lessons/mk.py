# -*- coding: utf-8 -*-
"""أدوات بناء صفحات الدروس من نص الملزمة (بدون تغيير أي كلمة)."""
import re, html, os
BASE=os.path.dirname(os.path.abspath(__file__))
SHELL=os.path.join(BASE,'lesson-1.html')
EXTRA_CSS='''
.lesson .tbl{width:100%;border-collapse:collapse;margin:14px 0;font-weight:700;background:var(--card);border-radius:14px;overflow:hidden;box-shadow:0 4px 14px rgba(6,65,90,.08)}
.lesson .tbl th,.lesson .tbl td{border:1px solid var(--line);padding:9px 8px;text-align:center;font-size:calc(.95rem * var(--lf-scale))}
.lesson .tbl th{background:var(--foam);color:var(--sea);font-family:var(--lf-head)}
.lesson .tbl td:first-child{background:rgba(10,110,143,.05)}
.lesson .eq{direction:ltr;text-align:center;font-weight:800;letter-spacing:.2px;background:var(--foam);border:1px dashed var(--sea);border-radius:12px;padding:10px 12px;margin:12px 0;font-size:calc(1rem * var(--lf-scale));overflow-x:auto}
.lesson .fig{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;margin:14px 0;text-align:center}
.lesson .fig svg{width:100%;max-width:520px;height:auto;display:block;margin:0 auto}
.lesson .fig figcaption{font-size:calc(.86rem * var(--lf-scale));color:var(--mut);font-weight:700;margin-top:6px}
.lesson ul.sub-list{margin:.15rem 0 .1rem;padding-right:.6rem}
.lesson ul.sub-list li::before{background:var(--sun);opacity:.85;width:.38rem;height:.38rem}
.lesson ul.sub-list li{font-weight:700;color:var(--mut)}
.lesson .phbar{display:flex;direction:ltr;border-radius:12px;overflow:hidden;font-weight:800;font-size:calc(.8rem * var(--lf-scale));color:#06283d}
.lesson .phbar span{flex:1;text-align:center;padding:8px 0}
.lesson .phzones{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;font-weight:700;font-size:calc(.88rem * var(--lf-scale))}
.lesson .phzones div{background:var(--foam);border:1px solid var(--line);border-radius:12px;padding:8px;text-align:center}
'''

def load(n):
    return [l for l in open('/tmp/lessons_txt/l%02d.txt'%n,encoding='utf-8').read().split('\n')]

def clean(l):
    return re.sub(r'^\[[0-9a-z]+\]\s*','',l).strip()

def between(lines,start,end=None):
    """نص العناصر بين عنوانين (بدون العناوين)."""
    i=None
    for k,l in enumerate(lines):
        if l.startswith('[20] ') and clean(l)==start: i=k; break
    if i is None: raise SystemExit('heading not found: '+start)
    out=[]
    for l in lines[i+1:]:
        if l.startswith('[20] '): break
        if end is not None and l.startswith('[ad] ') and clean(l)==end: break
        if l.strip(): out.append(l)
    return out

def items(lines,start,end=None):
    return [clean(l) for l in between(lines,start,end) if not l.startswith('[ad] ')]


def items_after(lines,ad_head):
    """عناصر [a1]/[a9] اللي بعد عنوان فرعي [ad] لحد العنوان الرئيسي اللي بعده."""
    i=None
    for k,l in enumerate(lines):
        if l.startswith('[ad] ') and clean(l)==ad_head: i=k; break
    if i is None: raise SystemExit('ad not found: '+ad_head)
    out=[]
    for l in lines[i+1:]:
        if l.startswith('[20] '): break
        if l.startswith('[ad] '): continue
        if l.strip(): out.append(clean(l))
    return out

def esc(t): return html.escape(t,quote=False)

def lis(rows): return '\n'.join('            <li>%s</li>'%esc(r) for r in rows)

def page(num,title,sub,unit,hero_svg,secs,mapcards,lead=None):
    """secs: list of dicts {id,head,icon,blocks:[('ul',[...]),('def',txt),('fig',html),('h3',txt),('html',html)]}"""
    src=open(SHELL,encoding='utf-8').read()
    i_art=src.index('<article class="lesson" id="lesson">')
    head=src[:i_art]
    i_tail=src.index('\n  </div>\n</article>')
    tail=src[i_tail:]
    head=head.replace('<title>الغلاف المائي — الدرس الأول | منصة مستر عبد الله فضل الله</title>',
        '<title>%s — الدرس %s | منصة مستر عبد الله فضل الله</title>'%(title,num))
    head=head.replace('</head>','<style>'+EXTRA_CSS+'</style>\n</head>')
    nav='\n'.join('      <a href="#%s">%s</a>'%(s['id'],esc(s['head'][:34])) for s in secs)
    nav+='\n      <a href="#map">الخلاصة</a>'
    out=[head,'<article class="lesson" id="lesson">','''
  <div class="hero">
    <a class="back" href="../index.html"><i class="fa-solid fa-arrow-right"></i> رجوع للمنصة</a>
    <span class="eyebrow">%s · الدرس (%s)</span>
    <h1>%s</h1>
    <p class="sub">%s</p>
    %s
    <div class="wavewrap" aria-hidden="true">
      <svg viewBox="0 0 800 70" preserveAspectRatio="none"><path class="wave" fill="var(--bg)" d="M0 35Q100 0 200 35T400 35T600 35T800 35T1000 35T1200 35V70H0Z"/></svg>
    </div>
  </div>

  <nav class="secnav" aria-label="أقسام الدرس">
    <div class="row" id="secnavRow">
%s
    </div>
    <div class="bar"><i id="progress"></i></div>
  </nav>

  <div class="lwrap">
%s
'''%(esc(unit),num,esc(title),esc(sub),hero_svg,nav,
     ('    <div class="card" style="margin-top:22px"><p style="font-weight:700">%s</p></div>\n'%esc(lead)) if lead else '')]
    for s in secs:
        out.append('    <section id="%s">'%s['id'])
        out.append('      <h2><span class="ico">%s</span>%s</h2>'%(s['icon'],esc(s['head'])))
        card_open=False
        for kind,val in s['blocks']:
            if kind=='h3':
                if card_open: out.append('      </div>'); card_open=False
                out.append('      <h3>%s</h3>'%esc(val))
            elif kind=='fig' or kind=='html':
                if card_open: out.append('      </div>'); card_open=False
                out.append(val)
            else:
                if not card_open: out.append('      <div class="card">'); card_open=True
                if kind=='ul': out.append('        <ul>\n%s\n        </ul>'%lis(val))
                elif kind=='def': out.append('        <div class="def">%s</div>'%esc(val))
                elif kind=='p': out.append('        <p>%s</p>'%esc(val))
        if card_open: out.append('      </div>')
        out.append('    </section>')
        out.append('')
    cards='\n'.join('          <div class="card"><h3>%s</h3><p>%s</p></div>'%(esc(a),b) for a,b in mapcards)
    out.append('''    <section id="map">
      <div class="map">
        <h2><span class="ico" style="--c:#ffd166"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z"/></svg></span>الخلاصة</h2>
        <div class="root">%s</div>
        <div class="grid">
%s
        </div>
      </div>
    </section>

'''%(esc(title),cards))
    out.append(tail)
    return '\n'.join(out)
