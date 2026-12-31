# -*- coding: utf-8 -*-
import sys, json; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(7); T=json.load(open('/tmp/tables.json'))
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="غازات في الماء">
      <path d="M40 70 q40 -20 70 0 t70 0 v60 q-35 18 -70 0 t-70 0 z" fill="#7dd3fc" opacity=".7"/>
      <g fill="#fff" opacity=".9"><circle cx="80" cy="95" r="6"/><circle cx="120" cy="112" r="5"/><circle cx="150" cy="88" r="7"/><circle cx="100" cy="120" r="4"/></g>
      <g stroke="#eaf7fb" stroke-width="3" opacity=".9"><path d="M80 60 l-6 -18"/><path d="M120 56 l4 -20"/><path d="M150 58 l8 -16"/></g>
    </svg>'''
def tbl(rows):
    head=rows[0]; body=rows[1:]
    h='      <table class="tbl">\n        <thead><tr>'+''.join('<th>%s</th>'%esc(c) for c in head)+'</tr></thead>\n        <tbody>\n'
    for r in body:
        if len(r)==2:
            h+='          <tr><td>%s</td><td colspan="2">%s</td></tr>\n'%(esc(r[0]),esc(r[1]).replace('\n','<br>'))
        else:
            h+='          <tr>'+''.join('<td>%s</td>'%esc(c).replace('\n','<br>') for c in r)+'</tr>\n'
    return h+'        </tbody>\n      </table>'
sol_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 200" role="img" aria-label="الذوبانية ودرجة الحرارة">
          <line x1="70" y1="160" x2="420" y2="160" stroke="#0a6e8f" stroke-width="2"/>
          <line x1="70" y1="160" x2="70" y2="30" stroke="#0a6e8f" stroke-width="2"/>
          <path d="M90 50 C180 70 280 110 400 148" fill="none" stroke="#0284c7" stroke-width="4"/>
          <text x="245" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">درجة الحرارة</text>
          <text x="34" y="100" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif" transform="rotate(-90 34 100)">الذوبانية</text>
          <text x="250" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">بزيادة الحرارة تقل ذوبانية الغازات</text>
        </svg>
        <figcaption>من العوامل المؤثرة في الذوبانية: الحرارة والضغط وطبيعة المواد</figcaption>
      </figure>'''
ext=[clean(x) for x in L[:4]]
sol=items(L,'الذوبانية')
sup=items(L,'الدعامة في الكائنات المائية')
secs=[
 dict(id='factors',head='العوامل الخارجية المؤثرة على البيئة المائية',icon=IC('<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>'),
      blocks=[('ul',ext[1:])]),
 dict(id='sol',head='الذوبانية',icon=IC('<path d="M12 3c3 4 5 6.6 5 9a5 5 0 0 1-10 0c0-2.4 2-5 5-9z"/>'),
      blocks=[('def',sol[0]),('def',sol[1]),('ul',sol[2:6]),('p',sol[6]),('fig',sol_fig)]),
 dict(id='support',head='الدعامة في الكائنات المائية',icon=IC('<path d="M12 3v18"/><path d="M8 7h8M8 12h8M8 17h8"/>'),
      blocks=[('ul',sup[:1]),('ul',sup[1:3]),('ul',sup[3:5]),('ul',sup[5:])]),
 dict(id='gases',head='الأكسجين وثاني أكسيد الكربون في الماء',icon=IC('<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M7 11v4a3 3 0 0 0 3 3h4"/>'),
      blocks=[('html',tbl(T[6]))]),
]
mapcards=[('عوامل مؤثرة','ذوبان الغازات<br>الضوء والضغط'),
          ('الذوبانية','كتلة الغاز المذاب ÷ الحجم'),
          ('العوامل','حرارة، ضغط،<br>طبيعة المواد'),
          ('الدعامة','داخلية: عظم وكولاجين<br>خارجية: كيتين وكربونات'),
          ('الأكسجين','21% في الهواء<br>تنفس وبناء ضوئي'),
          ('ثاني أكسيد الكربون','0.04% في الهواء<br>يذوب أكثر من الأكسجين'),
          ('الزيادة','أكسجين: تنفس أفضل<br>CO₂: تحمض وضعف دعامة')]
open('lesson-7.html','w',encoding='utf-8').write(page(7,'تأثير غازات الهواء الجوي على البيئات المائية','الذوبانية والدعامة وغازات الماء','الوحدة الأولى',hero,secs,mapcards))
print('written')
