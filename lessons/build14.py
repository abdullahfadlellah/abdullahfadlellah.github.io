# -*- coding: utf-8 -*-
import sys, re; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(14)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="الأرض والغلاف الجوي">
      <circle cx="110" cy="95" r="52" fill="#2e8b57" opacity=".45"/>
      <path d="M40 70 q70 -34 140 0" stroke="#7dd3fc" stroke-width="5" fill="none"/>
      <path d="M46 46 q64 -26 128 0" stroke="#38bdf8" stroke-width="4" fill="none"/>
      <path d="M150 30 l6 -14 M158 34 l12 -6" stroke="#c9533f" stroke-width="3"/>
    </svg>'''
green_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 240" role="img" aria-label="مبدأ الصوبة الزجاجية">
          <path d="M20 34 q110 -22 220 0 t220 0" stroke="#7dd3fc" stroke-width="7" fill="none"/>
          <path d="M20 52 q110 -22 220 0 t220 0" stroke="#38bdf8" stroke-width="4" fill="none" opacity=".75"/>
          <text x="240" y="20" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7" font-family="Cairo,sans-serif">الغلاف الجوي والغازات الدفيئة</text>
          <path d="M60 228 q180 -80 360 0 z" fill="#2e8b57" opacity=".45"/>
          <g stroke="#e8a21a" stroke-width="4" marker-end="url(#g1)">
            <path d="M150 80 L150 172"/>
          </g>
          <defs><marker id="g1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#e8a21a"/></marker></defs>
          <g stroke="#c9533f" stroke-width="4" marker-end="url(#g2)">
            <path d="M240 172 L240 104"/>
          </g>
          <defs><marker id="g2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#c9533f"/></marker></defs>
          <path d="M240 100 q40 -26 80 6" stroke="#c9533f" stroke-width="3" fill="none" stroke-dasharray="6 4" marker-end="url(#g3)"/>
          <defs><marker id="g3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#c9533f"/></marker></defs>
          <g font-size="12" font-weight="800" font-family="Cairo,sans-serif" text-anchor="middle">
            <text x="80" y="132" fill="#b97c0a">إشعاع شمسي</text>
            <text x="80" y="150" fill="#b97c0a">قصير الموجة</text>
            <text x="392" y="132" fill="#c9533f">إشعاع حراري</text>
            <text x="392" y="150" fill="#c9533f">طويل الموجة</text>
          </g>
          <text x="240" y="222" text-anchor="middle" font-size="12" font-weight="800" fill="#1f5c3a" font-family="Cairo,sans-serif">سطح الأرض</text>
        </svg>
        <figcaption>الغلاف الجوي يمرر الإشعاع قصير الموجة، والغازات الدفيئة تحبس جزءًا من الإشعاع الحراري فيرتد إلى الأرض</figcaption>
      </figure>'''
ICONS={
 'الاحتباس الحراري':'<circle cx="12" cy="12" r="8"/><path d="M12 4v16"/>',
 'تلوث الهواء':'<path d="M4 16c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2"/>',
 'تكوين الأمطار الحمضية':'<path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3z"/><path d="M9 20l-2 2M15 20l2 2"/>',
 'تهديد التلوث والأمطار الحمضية للاستدامة':'<path d="M12 3v18M4 9l8-6 8 6"/>',
 'دور العلم في الحماية والتعافي (المراقبة والتنبؤ)':'<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/><path d="M12 8v5l3 3"/>'}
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
        txt=clean(l)
        if '→' in txt or '⟶' in txt:
            cur['blocks'].append(('html','        <div class="eq">%s</div>'%esc(txt)))
        elif cur['blocks'] and cur['blocks'][-1][0]=='ul': cur['blocks'][-1][1].append(txt)
        else: cur['blocks'].append(('ul',[txt]))
for s in secs:
    if s['head']=='الاحتباس الحراري': s['blocks'].insert(2,('fig',green_fig))
mapcards=[('الاحتباس','ارتفاع مستمر في حرارة الهواء'),
          ('الغازات','CO₂، CH₄، N₂O، CFCs'),
          ('الصوبة','إشعاع قصير يدخل<br>وطويل يُحبس'),
          ('الآثار','ذوبان الجليد وغرق السواحل'),
          ('الحلول','طاقة متجددة وتشجير'),
          ('الأمطار الحمضية','H₂SO₄ وHNO₃'),
          ('دور العلم','مراقبة وتنبؤ وحماية')]
lead=' '.join(clean(x) for x in L[:2] if x.strip())
open('lesson-14.html','w',encoding='utf-8').write(page(14,'الغلاف الجوي ودور العلم في استدامته','الاحتباس الحراري وتلوث الهواء وحماية الغلاف','الوحدة الثانية',hero,secs,mapcards,lead=lead))
print('written',len(secs))
