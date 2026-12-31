# -*- coding: utf-8 -*-
import sys, json, re; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(8)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
def strip_icon(t): return re.sub(r'^[\ue300-\ue3ff]\s*','',t)
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="شمس وماء">
      <circle cx="110" cy="52" r="26" fill="#fcd34d"/>
      <g stroke="#fcd34d" stroke-width="3"><path d="M110 12v-8M110 100v8M70 52h-8M158 52h8M82 24l-6-6M144 80l6 6M138 24l6-6M82 80l-6 6"/></g>
      <path d="M40 118 q40 -16 70 0 t70 0 v26 q-35 12 -70 0 t-70 0 z" fill="#7dd3fc" opacity=".75"/>
      <g stroke="#bfe9f5" stroke-width="3"><path d="M96 86 l-6 26"/><path d="M124 86 l6 26"/></g>
    </svg>'''
spec_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 150" role="img" aria-label="ألوان الطيف">
          <rect x="40" y="40" width="400" height="44" rx="6" fill="url(#sp)"/>
          <defs><linearGradient id="sp" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#ef4444"/><stop offset="0.16" stop-color="#f97316"/>
            <stop offset="0.33" stop-color="#eab308"/><stop offset="0.5" stop-color="#22c55e"/>
            <stop offset="0.66" stop-color="#3b82f6"/><stop offset="0.83" stop-color="#6366f1"/>
            <stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
          <text x="40" y="118" font-size="11" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">طاقة أعلى / طول موجي أقل</text>
          <text x="440" y="118" text-anchor="end" font-size="11" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">طاقة أقل / طول موجي أكبر</text>
        </svg>
        <figcaption>ألوان الطيف المرئي مرتبة من الأقل إلى الأعلى طاقة</figcaption>
      </figure>'''
zone_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 240" role="img" aria-label="المناطق الضوئية في المحيط">
          <rect x="40" y="20" width="380" height="200" rx="10" fill="#e0f2fe"/>
          <rect x="40" y="20" width="380" height="60" fill="#7dd3fc"/>
          <rect x="40" y="80" width="380" height="60" fill="#38bdf8" opacity=".75"/>
          <rect x="40" y="140" width="380" height="80" fill="#0c4a6e"/>
          <text x="230" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="#06283d" font-family="Cairo,sans-serif">المنطقة المضيئة (السطحية)</text>
          <text x="230" y="115" text-anchor="middle" font-size="13" font-weight="800" fill="#06283d" font-family="Cairo,sans-serif">المنطقة الشفقية (متوسطة العمق)</text>
          <text x="230" y="185" text-anchor="middle" font-size="13" font-weight="800" fill="#e0f2fe" font-family="Cairo,sans-serif">المنطقة المظلمة (الأعماق)</text>
        </svg>
        <figcaption>كلما زاد العمق تقل شدة الضوء</figcaption>
      </figure>'''
depth_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 200" role="img" aria-label="امتصاص الضوء بالعمق">
          <line x1="60" y1="30" x2="60" y2="170" stroke="#0a6e8f" stroke-width="2"/>
          <line x1="60" y1="30" x2="420" y2="30" stroke="#0a6e8f" stroke-width="2"/>
          <rect x="120" y="40" width="70" height="26" rx="6" fill="#c9533f"/>
          <text x="205" y="58" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">10 سم: تمتص الأشعة تحت الحمراء كلها</text>
          <rect x="120" y="86" width="150" height="26" rx="6" fill="#e8a21a"/>
          <text x="285" y="104" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">10 م: أكثر من 50% من الضوء المرئي</text>
          <rect x="120" y="132" width="40" height="26" rx="6" fill="#0284c7"/>
          <text x="175" y="150" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">100 م: حوالي 1% فقط</text>
          <text x="40" y="100" font-size="11" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif" transform="rotate(-90 40 100)">العمق</text>
        </svg>
        <figcaption>امتصاص الإشعاع الشمسي داخل الماء</figcaption>
      </figure>'''
s1=items(L,'الضوء والطيف الكهرومغناطيسي')
s2=items(L,'الإشعاع الشمسي')
s3=items(L,'المناطق الضوئية في مياه المحيطات')
s4=items(L,'امتصاص الإشعاع الشمسي في المياه')
s5=items(L,'تأثير الإشعاع الشمسي على البيئات المائية')
s6=items_after(L,'تأثير التغيرات في شدة الإشعاع الشمسي')
secs=[
 dict(id='light',head='الضوء والطيف الكهرومغناطيسي',icon=IC('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
      blocks=[('ul',s1),('fig',spec_fig)]),
 dict(id='solar',head='الإشعاع الشمسي',icon=IC('<circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>'),
      blocks=[('def',s2[0]),('ul',s2[1:])]),
 dict(id='zones',head='المناطق الضوئية في مياه المحيطات',icon=IC('<path d="M3 6h18M3 12h18M3 18h18"/>'),
      blocks=[('p',s3[0]),('ul',s3[1:4]),('p',s3[4]),('fig',zone_fig)]),
 dict(id='absorb',head='امتصاص الإشعاع الشمسي في المياه',icon=IC('<path d="M12 3v18"/><path d="M6 9l6-6 6 6"/>'),
      blocks=[('ul',s4),('fig',depth_fig)]),
 dict(id='effects',head='تأثير الإشعاع الشمسي على البيئات المائية',icon=IC('<circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><path d="M7 10v4a3 3 0 0 0 3 3h4"/>'),
      blocks=[('h3',strip_icon(s5[0])),('ul',s5[1:2]),
              ('h3',strip_icon(s5[2])),('ul',s5[3:5]),
              ('h3',strip_icon(s5[5])),('ul',s5[6:8]),
              ('h3',strip_icon(s5[8])),('ul',s5[9:])]),
 dict(id='change',head='تأثير التغيرات في شدة الإشعاع الشمسي',icon=IC('<path d="M4 12h16"/><path d="M12 4v16"/>'),
      blocks=[('ul',s6)]),
]
mapcards=[('الطيف','طول موجي وتردد<br>7 ألوان'),
          ('الإشعاع','المصدر الأساسي للطاقة'),
          ('العمودي والمائل','عمودي يخترق أكثر'),
          ('المناطق','مضيئة، شفقية، مظلمة'),
          ('الامتصاص','10 سم: تحت الحمراء<br>100 م: 1%'),
          ('الألوان','الأحمر يُمتص أولًا<br>الأزرق ينفذ أعمق'),
          ('التغيرات','الفصول تخل بالتوازن')]
open('lesson-8.html','w',encoding='utf-8').write(page(8,'تأثير الضوء والإشعاع الشمسي على البيئات المائية','الضوء والمناطق الضوئية وامتصاص الإشعاع','الوحدة الأولى',hero,secs,mapcards))
print('written')
