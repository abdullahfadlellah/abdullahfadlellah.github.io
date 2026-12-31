# -*- coding: utf-8 -*-
import sys; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(10)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
def seg(start):
    out=[];on=False
    for l in L:
        if l.startswith('[') and '] ' in l:
            head=clean(l)
            if head==start: on=True; continue
            if on and (l.startswith('[20] ') or l.startswith('[ad] ')): break
        if on and l.strip(): out.append(clean(l))
    return out
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="توازن بيئي">
      <circle cx="110" cy="85" r="58" fill="#eaf7fb" opacity=".2" stroke="#bfe9f5" stroke-width="2"/>
      <path d="M70 100 q20 -20 40 0 t40 0" stroke="#7dd3fc" stroke-width="4" fill="none"/>
      <path d="M70 120 q20 -20 40 0 t40 0" stroke="#0284c7" stroke-width="4" fill="none"/>
      <circle cx="85" cy="65" r="9" fill="#5fc48a"/><circle cx="135" cy="65" r="9" fill="#e8a21a"/>
      <path d="M85 74 q25 14 50 0" stroke="#4d6a7a" stroke-width="3" fill="none" stroke-dasharray="5 4"/>
    </svg>'''
web_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 220" role="img" aria-label="تدفق الطاقة في الشبكة الغذائية">
          <rect x="30" y="30" width="120" height="60" rx="12" fill="#d5f0ef" stroke="#0a6e8f" stroke-width="2"/>
          <text x="90" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">منتجات (طحالب)</text>
          <rect x="175" y="90" width="120" height="60" rx="12" fill="#fdf0d5" stroke="#e8a21a" stroke-width="2"/>
          <text x="235" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#b97c0a" font-family="Cairo,sans-serif">آكلات عشب</text>
          <rect x="320" y="150" width="120" height="60" rx="12" fill="#fbe4e0" stroke="#c9533f" stroke-width="2"/>
          <text x="380" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">مفترسة</text>
          <g stroke="#4d6a7a" stroke-width="3" marker-end="url(#e2)">
            <path d="M150 66 L175 104"/><path d="M295 128 L320 166"/>
          </g>
          <defs><marker id="e2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#4d6a7a"/></marker></defs>
        </svg>
        <figcaption>الطاقة تتدفق من المنتجات إلى المستهلكات</figcaption>
      </figure>'''
nut=seg('(1) توازن العناصر الغذائية:')
org=seg('(2) التوازن بين الكائنات الحية:')
flow=seg('(3) تدفق الطاقة عبر الشبكة الغذائية:')
human=items(L,'تأثير الأنشطة البشرية على الحياة المائية')
role=items(L,'دور الإنسان في المحافظة على التوازن البيئي')
secs=[
 dict(id='balance',head='مظاهر التوازن البيئي',icon=IC('<path d="M12 3v18M5 8l7-5 7 5"/><path d="M5 8l-3 6h6zM19 8l-3 6h6z"/>'),
      blocks=[('def',clean(L[0])),
              ('h3','(1) توازن العناصر الغذائية:'),('ul',nut),
              ('h3','(2) التوازن بين الكائنات الحية:'),('ul',org),
              ('h3','(3) تدفق الطاقة عبر الشبكة الغذائية:'),('ul',flow),('fig',web_fig)]),
 dict(id='human',head='تأثير الأنشطة البشرية على الحياة المائية',icon=IC('<path d="M12 3v18"/><path d="M5 8h14"/><path d="M5 16h14"/>'),
      blocks=[('ul',human)]),
 dict(id='role',head='دور الإنسان في المحافظة على التوازن البيئي',icon=IC('<path d="M12 21v-7"/><path d="M12 14C12 9 8 7 4 7c0 4 3 7 8 7z"/><path d="M12 12c0-4 3-6 8-6 0 4-3 6-8 6z"/>'),
      blocks=[('ul',role)]),
]
mapcards=[('التوازن','استقرار ديناميكي'),
          ('العناصر','نيتروجين وفوسفور<br>زيادتها تزهر الطحالب'),
          ('الكائنات','تراجع المفترسات يخل بالتوازن'),
          ('الطاقة','منتجات ← مستهلكات'),
          ('الأنشطة','تلوث، صيد جائر، تدمير مواطن'),
          ('الدور','استخدام مستدام وتوعية'),
          ('التنمية','تلبية الحاضر دون الإضرار بالمستقبل')]
open('lesson-10.html','w',encoding='utf-8').write(page(10,'التوازن البيئي ودور الإنسان في استدامة الحياة المائية','كيف يستقر النظام المائي ومن يحافظ عليه','الوحدة الأولى',hero,secs,mapcards))
print('written')
