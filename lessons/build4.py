# -*- coding: utf-8 -*-
import sys; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(4)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="محلول مائي">
      <rect x="55" y="30" width="110" height="115" rx="14" fill="#eaf7fb" opacity=".18" stroke="#bfe9f5" stroke-width="2"/>
      <path d="M60 80 h100 v55 a10 10 0 0 1-10 10 H70 a10 10 0 0 1-10-10 z" fill="#7dd3fc" opacity=".55"/>
      <g fill="#ffffff" opacity=".85"><circle cx="85" cy="105" r="5"/><circle cx="110" cy="120" r="4"/><circle cx="135" cy="100" r="6"/><circle cx="120" cy="140" r="4"/><circle cx="92" cy="132" r="4"/></g>
    </svg>'''
vp='''      <figure class="fig">
        <svg viewBox="0 0 460 210" role="img" aria-label="اتزان بخار السائل في إناء مغلق">
          <rect x="60" y="30" width="340" height="150" rx="14" fill="#eaf7fb" stroke="#0a6e8f" stroke-width="3"/>
          <rect x="60" y="120" width="340" height="60" fill="#7dd3fc" opacity=".5"/>
          <g stroke="#0284c7" stroke-width="3" marker-end="url(#v1)">
            <path d="M140 116 L140 70"/><path d="M230 116 L230 62"/><path d="M320 116 L320 70"/>
          </g>
          <defs><marker id="v1" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#0284c7"/></marker></defs>
          <g stroke="#c9533f" stroke-width="3" marker-end="url(#v2)">
            <path d="M180 70 L180 114"/><path d="M275 62 L275 114"/>
          </g>
          <defs><marker id="v2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#c9533f"/></marker></defs>
          <text x="230" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">تبخر = تكثف ⇐ اتزان ديناميكي</text>
          <text x="352" y="56" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">بخار</text>
          <text x="352" y="150" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">سائل</text>
        </svg>
        <figcaption>الضغط البخاري: ضغط البخار على سطح السائل</figcaption>
      </figure>'''
boil='''      <figure class="fig">
        <svg viewBox="0 0 460 210" role="img" aria-label="درجة الغليان والضغط">
          <line x1="70" y1="170" x2="430" y2="170" stroke="#0a6e8f" stroke-width="2"/>
          <line x1="70" y1="170" x2="70" y2="30" stroke="#0a6e8f" stroke-width="2"/>
          <path d="M90 150 C160 140 240 100 400 40" fill="none" stroke="#0284c7" stroke-width="4"/>
          <circle cx="150" cy="144" r="6" fill="#e8a21a"/><circle cx="300" cy="80" r="6" fill="#e8a21a"/>
          <text x="150" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">قمة جبل</text>
          <text x="320" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">سطح البحر</text>
          <text x="40" y="100" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif" transform="rotate(-90 40 100)">الضغط</text>
          <text x="250" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">بزيادة الضغط ترتفع درجة الغليان</text>
        </svg>
        <figcaption>حلة الضغط مثال على زيادة الضغط ورفع درجة الغليان</figcaption>
      </figure>'''
osm='''      <figure class="fig">
        <svg viewBox="0 0 480 220" role="img" aria-label="الأسموزية بين محلولين">
          <rect x="30" y="40" width="190" height="150" rx="12" fill="#eaf7fb" stroke="#0a6e8f" stroke-width="2"/>
          <rect x="260" y="40" width="190" height="150" rx="12" fill="#d5f0ef" stroke="#0a6e8f" stroke-width="2"/>
          <rect x="228" y="40" width="24" height="150" fill="#cbd5e1" stroke="#0a6e8f" stroke-width="2" stroke-dasharray="6 5"/>
          <g fill="#ffffff" opacity=".9"><circle cx="80" cy="90" r="5"/><circle cx="120" cy="130" r="5"/><circle cx="170" cy="100" r="5"/></g>
          <g fill="#0a6e8f" opacity=".8"><circle cx="300" cy="80" r="7"/><circle cx="340" cy="110" r="7"/><circle cx="380" cy="85" r="7"/><circle cx="410" cy="140" r="7"/><circle cx="320" cy="150" r="7"/><circle cx="370" cy="160" r="7"/></g>
          <path d="M180 120 L300 120" stroke="#c9533f" stroke-width="4" marker-end="url(#o1)"/>
          <defs><marker id="o1" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#c9533f"/></marker></defs>
          <text x="125" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">محلول مخفف</text>
          <text x="355" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">محلول مركز</text>
          <text x="240" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">غشاء شبه منفذ</text>
        </svg>
        <figcaption>الماء ينتقل من المخفف إلى المركز</figcaption>
      </figure>'''
secs=[
 dict(id='sol',head='المحاليل المائية',icon=IC('<path d="M8 3h8l-1 6 4 8a2 2 0 0 1-1.8 3H6.8A2 2 0 0 1 5 17l4-8z"/>'),
      blocks=[('ul',[clean(x) for x in load(4)[:6] if x.strip() and not x.startswith('[20]') and not x.startswith('[a1] المحلول:')]),
              ('def','المحلول: خليط متجانس من مذيب ومذاب.')]),
 dict(id='vp',head='(1) الضغط البخاري',icon=IC('<path d="M6 18a6 6 0 0 1 .6-12A7 7 0 0 1 20 8.4 4.6 4.6 0 0 1 19 18z"/>'),
      blocks=[('ul',items(L,'(1) الضغط البخاري')[:-1]),('def',items(L,'(1) الضغط البخاري')[-1].replace('الضغط البخاري: ','الضغط البخاري: ')),('fig',vp)]),
 dict(id='boil',head='(2) درجة الغليان',icon=IC('<path d="M14 14V5a2 2 0 1 0-4 0v9a4 4 0 1 0 4 0z"/>'),
      blocks=[('ul',items(L,'(2) درجة الغليان')),('fig',boil)]),
 dict(id='freeze',head='(3) درجة التجمد',icon=IC('<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>'),
      blocks=[('ul',items(L,'(3) درجة التجمد:'))]),
 dict(id='osm',head='(4) الأسموزية والضغط الأسموزي',icon=IC('<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>'),
      blocks=[('ul',items(L,'(4) الأسموزية والضغط الأسموزي')),('fig',osm)]),
 dict(id='collig',head='الخواص الجمعية للمحاليل',icon=IC('<circle cx="7" cy="7" r="2.6"/><circle cx="17" cy="7" r="2.6"/><circle cx="12" cy="16" r="2.6"/><path d="M9 8.5l2 5M15 8.5l-2 5"/>'),
      blocks=[('ul',['من الخواص الجمعية للمحاليل:','انخفاض الضغط البخاري.','ارتفاع درجة الغليان.','انخفاض درجة التجمد.','الضغط الأسموزي.']),
              ('def','الخواص الجمعية للمحاليل: هي خواص تعتمد على عدد جزيئات أو أيونات المادة المذابة غير المتطايرة، وليس على نوع المذاب.'),
              ('html','''      <div class="grid">
        <div class="card" style="--c:var(--coral)"><h3>انخفاض الضغط البخاري</h3><p>جزيئات المذاب تشغل سطح السائل</p></div>
        <div class="card" style="--c:var(--sun)"><h3>ارتفاع درجة الغليان</h3><p>التغلب على التجاذب يحتاج طاقة أكبر</p></div>
        <div class="card" style="--c:var(--sea)"><h3>انخفاض درجة التجمد</h3><p>المذاب يعوق بناء بلورات الثلج</p></div>
        <div class="card" style="--c:var(--leaf)"><h3>الضغط الأسموزي</h3><p>يزيد بزيادة تركيز المذاب</p></div>
      </div>'''),
              ('h3','عند إذابة مادة غير متطايرة في الماء'),
              ('ul',[clean(x) for x in load(4)[[i for i,l in enumerate(load(4)) if l.startswith('[a1] عند إذابة مادة غير متطايرة في الماء')][0]+1:] if x.strip()]),
             ]),
]
mapcards=[('المحلول','مذيب + مذاب'),
          ('الضغط البخاري','اتزان ديناميكي<br>بخار على السطح'),
          ('الغليان','100°C عند الضغط المعتاد<br>حلة الضغط ترفعه'),
          ('التجمد','0°C<br>الملح يخفضه'),
          ('الأسموزية','من المخفف إلى المركز'),
          ('الخواص الجمعية','تعتمد على عدد الجزيئات'),
          ('كلما زاد المذاب','انخفاض بخاري وتجمد<br>ارتفاع غليان وضغط أسموزي')]
lead=clean(load(4)[0])
open('lesson-4.html','w',encoding='utf-8').write(page(4,'المحاليل المائية وخواصها','الماء ليس نقيًا: مذيب ومذاب وخواص','الوحدة الأولى',hero,secs,mapcards,lead=lead))
print('written')
