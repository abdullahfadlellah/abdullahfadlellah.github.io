# -*- coding: utf-8 -*-
import sys, json; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(6); T=json.load(open('/tmp/tables.json'))
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
def tbl_html(rows,cls='tbl'):
    head=rows[0]; body=rows[1:]
    h='      <table class="%s">\n        <thead><tr>'%cls+''.join('<th>%s</th>'%esc(c) for c in head)+'</tr></thead>\n        <tbody>\n'
    for r in body:
        h+='          <tr>'+''.join('<td>%s</td>'%esc(c).replace('\n','<br>') for c in r)+'</tr>\n'
    return h+'        </tbody>\n      </table>'
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="سمكة">
      <path d="M40 88 q40 -34 90 0 q-50 34 -90 0z" fill="#7dd3fc" opacity=".85"/>
      <path d="M40 88 l-22 -18 v36 z" fill="#0284c7"/>
      <circle cx="112" cy="82" r="4" fill="#06283d"/>
      <path d="M78 72 q14 16 0 32" stroke="#0284c7" stroke-width="3" fill="none"/>
    </svg>'''
fish_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 220" role="img" aria-label="تكيفات السمكة التركيبية">
          <path d="M90 110 q70 -50 160 0 q-90 50 -160 0z" fill="#7dd3fc" stroke="#0284c7" stroke-width="3"/>
          <path d="M90 110 l-36 -26 v52 z" fill="#0284c7"/>
          <circle cx="220" cy="102" r="6" fill="#06283d"/>
          <path d="M170 88 q20 22 0 44" stroke="#0284c7" stroke-width="3" fill="none"/>
          <g fill="#0a6e8f" opacity=".55"><circle cx="130" cy="100" r="3"/><circle cx="150" cy="114" r="3"/><circle cx="185" cy="98" r="3"/></g>
          <text x="250" y="52" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">جسم انسيابي + زعانف</text>
          <text x="250" y="176" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">قشور ومخاط يقللان المقاومة</text>
          <text x="250" y="200" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">خياشيم تستخلص الأكسجين الذائب</text>
        </svg>
        <figcaption>تكيفات السمكة التركيبية</figcaption>
      </figure>'''
osm_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 210" role="img" aria-label="التكيف مع الضغط الأسموزي">
          <rect x="30" y="40" width="190" height="130" rx="12" fill="#eaf7fb" stroke="#0a6e8f" stroke-width="2"/>
          <rect x="260" y="40" width="190" height="130" rx="12" fill="#d5f0ef" stroke="#0a6e8f" stroke-width="2"/>
          <text x="125" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7" font-family="Cairo,sans-serif">مياه عذبة</text>
          <text x="355" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">مياه مالحة</text>
          <path d="M200 105 L120 105" stroke="#c9533f" stroke-width="4" marker-end="url(#q1)"/>
          <path d="M300 105 L380 105" stroke="#2e8b57" stroke-width="4" marker-end="url(#q2)"/>
          <defs>
            <marker id="q1" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#c9533f"/></marker>
            <marker id="q2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#2e8b57"/></marker>
          </defs>
          <text x="125" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#c9533f" font-family="Cairo,sans-serif">الماء يدخل الجسم</text>
          <text x="355" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#2e8b57" font-family="Cairo,sans-serif">الماء يخرج من الجسم</text>
          <text x="240" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">الماء ينتقل من الضغط الأسموزي المنخفض إلى المرتفع</text>
        </svg>
        <figcaption>اتجاه حركة الماء حسب بيئة الكائن</figcaption>
      </figure>'''
intro=[clean(x) for x in L[:3]]
str_a=items(L,'(1) التكيفات التركيبية (التشريحية)')
beh=items(L,'(2) التكيفات السلوكية')
phy=items(L,'(3) التكيفات الفسيولوجية (الوظيفية)')
fresh=items_after(L,'التكيف مع اختلاف الضغط الأسموزي')
secs=[
 dict(id='adapt',head='التكيف وأنواعه',icon=IC('<path d="M12 3v18M4 9l8-6 8 6"/><circle cx="12" cy="15" r="4"/>'),
      blocks=[('def',intro[0]),('ul',intro[1:])]),
 dict(id='struct',head='(1) التكيفات التركيبية (التشريحية)',icon=IC('<path d="M4 12h6M14 12h6"/><path d="M10 8l-4 4 4 4M14 8l4 4-4 4"/>'),
      blocks=[('ul',str_a[:2]),('ul',str_a[2:6]),('ul',str_a[6:]),('fig',fish_fig)]),
 dict(id='behav',head='(2) التكيفات السلوكية',icon=IC('<path d="M4 12c3-6 13-6 16 0-3 6-13 6-16 0z"/><circle cx="12" cy="12" r="2.5"/>'),
      blocks=[('ul',beh)]),
 dict(id='phys',head='(3) التكيفات الفسيولوجية (الوظيفية)',icon=IC('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'),
      blocks=[('ul',phy[:1]),('h3','التكيف مع نقص الأكسجين والضغط المرتفع:'),('html',tbl_html(T[5])),
              ('h3','التكيف مع اختلاف الضغط الأسموزي'),('ul',[fresh[0]]),('fig',osm_fig),
              ('p',fresh[1]),('ul',fresh[2:6]),('p',fresh[6]),('ul',fresh[7:])]),
]
mapcards=[('التكيف','سمات تساعد البقاء'),
          ('تركيبي','انسيابية، زعانف،<br>قشور، خياشيم'),
          ('سلوكي','أصوات الحيتان<br>هجرة السلمون'),
          ('فسيولوجي','تنفس وأيض وهيموجلوبين<br>ضغط الدم والهياكل'),
          ('مياه عذبة','الماء يدخل<br>فجوة منقبضة وكلى'),
          ('مياه مالحة','الماء يخرج<br>ابتلاع ماء البحر'),
          ('القرش','يوريا عالية في الدم')]
open('lesson-6.html','w',encoding='utf-8').write(page(6,'التكيفات البيولوجية للكائنات المائية','كيف تعيش الكائنات في بيئتها المائية','الوحدة الأولى',hero,secs,mapcards))
print('written')
