# -*- coding: utf-8 -*-
import sys, re; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(13)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="حرارة وضغط ورياح">
      <circle cx="70" cy="50" r="20" fill="#fcd34d"/>
      <g stroke="#fcd34d" stroke-width="3"><path d="M70 22v-8M42 50h-8M98 50h8"/></g>
      <path d="M40 110 q50 -16 90 0 t60 -8" stroke="#7dd3fc" stroke-width="5" fill="none"/>
      <path d="M40 132 q50 -16 90 0 t60 -8" stroke="#0284c7" stroke-width="4" fill="none"/>
    </svg>'''
heat_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 200" role="img" aria-label="آليات انتقال الحرارة">
          <rect x="20" y="40" width="130" height="90" rx="10" fill="#fbe4e0" stroke="#c9533f" stroke-width="2"/>
          <text x="85" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">التوصيل</text>
          <text x="85" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">في الأجسام الصلبة</text>
          <rect x="170" y="40" width="130" height="90" rx="10" fill="#fdf0d5" stroke="#e8a21a" stroke-width="2"/>
          <text x="235" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#b97c0a" font-family="Cairo,sans-serif">الحمل</text>
          <text x="235" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">في الموائع</text>
          <rect x="320" y="40" width="130" height="90" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="385" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7" font-family="Cairo,sans-serif">الإشعاع</text>
          <text x="385" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">بدون وسط مادي</text>
          <text x="235" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">الحرارة تنتقل دائمًا من الأعلى إلى الأقل</text>
        </svg>
        <figcaption>آليات انتقال الحرارة الثلاث</figcaption>
      </figure>'''
press_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 200" role="img" aria-label="الضغط الجوي مع الارتفاع">
          <line x1="70" y1="170" x2="430" y2="170" stroke="#0a6e8f" stroke-width="2"/>
          <line x1="70" y1="170" x2="70" y2="30" stroke="#0a6e8f" stroke-width="2"/>
          <path d="M90 150 C180 120 300 70 410 44" fill="none" stroke="#0284c7" stroke-width="4"/>
          <text x="250" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif">الارتفاع عن سطح البحر</text>
          <text x="34" y="100" font-size="12" font-weight="800" fill="#4d6a7a" font-family="Cairo,sans-serif" transform="rotate(-90 34 100)">الضغط</text>
          <text x="250" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">كلما ارتفعنا قل الضغط والأكسجين</text>
        </svg>
        <figcaption>الضغط الجوي يقل بالارتفاع</figcaption>
      </figure>'''
ICONS={
 'أولًا: الحرارة':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
 'آليات انتقال الحرارة':'<path d="M4 12h16"/><path d="M8 8l4-4 4 4M8 16l4 4 4-4"/>',
 'تكيف الكائنات الحية مع التغيرات الطبيعية في درجات الحرارة':'<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>',
 'ثانيًا: الضغط الجوي (ضغط الهواء)':'<path d="M12 3v18"/><path d="M5 8h14"/><path d="M5 16h14"/>',
 'ثالثًا: الرياح':'<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 13h15a3 3 0 1 1-3 3"/>',
 'رابعًا: الرطوبة':'<path d="M12 3c3 4 5 6.6 5 9a5 5 0 0 1-10 0c0-2.4 2-5 5-9z"/>',
 'تأثير الرطوبة على الكائنات الحية':'<path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3z"/>'}
secs=[];cur=None
for l in L:
    if l.startswith('[') and '] ' in l:
        head=clean(l)
        if l.startswith('[ae] '):
            cur={'id':'s%d'%(len(secs)+1),'head':head,'icon':IC(ICONS.get(head,'<circle cx="12" cy="12" r="7"/>')),'blocks':[]}
            secs.append(cur); continue
        if l.startswith('[ad] ') and cur is not None:
            cur['blocks'].append(('h3',head)); continue
    if cur is not None and l.strip():
        txt=re.sub('[\ue000-\uf8ff]','',clean(l))
        if cur['blocks'] and cur['blocks'][-1][0]=='ul': cur['blocks'][-1][1].append(txt)
        else: cur['blocks'].append(('ul',[txt]))
# figures
for s in secs:
    if s['head']=='آليات انتقال الحرارة': s['blocks'].append(('fig',heat_fig))
    if s['head']=='ثانيًا: الضغط الجوي (ضغط الهواء)': s['blocks'].append(('fig',press_fig))
mapcards=[('الحرارة','تؤثر في الضغط والرياح<br>والرطوبة'),
          ('الانتقال','توصيل، حمل، إشعاع'),
          ('التكيف','الضفدع الخشبي وسمك الجليد<br>والسحلية الشوكية'),
          ('الضغط','1 atm = 1.013×10⁵ Pa'),
          ('الارتفاع','يقل الضغط والأكسجين'),
          ('الرياح','من ضغط مرتفع إلى منخفض'),
          ('الرطوبة','تؤثر على فقد الماء والتنفس')]
open('lesson-13.html','w',encoding='utf-8').write(page(13,'العوامل الفيزيائية وتأثيرها في الغلاف الجوي','الحرارة والضغط والرياح والرطوبة','الوحدة الثانية',hero,secs,mapcards))
print('written',len(secs))
