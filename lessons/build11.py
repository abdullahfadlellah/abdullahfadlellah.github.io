# -*- coding: utf-8 -*-
import sys, re; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(11)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
def seg(name):
    out=[];on=False
    for l in L:
        if l.startswith('[') and '] ' in l:
            head=clean(l)
            if head==name: on=True; continue
            if on and (l.startswith('[ae] ') or l.startswith('[ad] ')): break
        if on and l.strip(): out.append(clean(l))
    return out
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="طبقات الغلاف الجوي">
      <circle cx="110" cy="150" r="60" fill="#2e8b57" opacity=".25"/>
      <path d="M40 120 q70 -30 140 0" stroke="#7dd3fc" stroke-width="6" fill="none"/>
      <path d="M46 92 q64 -26 128 0" stroke="#38bdf8" stroke-width="5" fill="none"/>
      <path d="M54 66 q56 -22 112 0" stroke="#0284c7" stroke-width="4" fill="none"/>
      <circle cx="170" cy="34" r="10" fill="#fcd34d"/>
    </svg>'''
comp_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 150" role="img" aria-label="نسب مكونات الهواء الجوي">
          <rect x="20" y="40" width="330" height="40" fill="#0284c7"/>
          <rect x="350" y="40" width="89" height="40" fill="#38bdf8"/>
          <rect x="439" y="40" width="8" height="40" fill="#7dd3fc"/>
          <text x="150" y="66" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">النيتروجين N₂ 78%</text>
          <text x="394" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#06283d" font-family="Cairo,sans-serif">O₂ 21%</text>
          <text x="235" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">أرجون 0.93% · ثاني أكسيد الكربون 0.04% · غازات أخرى 0.03%</text>
        </svg>
        <figcaption>مكونات الغلاف الجوي الرئيسية</figcaption>
      </figure>'''
layers_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 300" role="img" aria-label="طبقات الغلاف الجوي">
          <rect x="40" y="20" width="380" height="50" fill="#e0f2fe"/>
          <rect x="40" y="70" width="380" height="50" fill="#bae6fd"/>
          <rect x="40" y="120" width="380" height="50" fill="#7dd3fc"/>
          <rect x="40" y="170" width="380" height="50" fill="#38bdf8"/>
          <rect x="40" y="220" width="380" height="60" fill="#0284c7"/>
          <g font-size="12" font-weight="800" font-family="Cairo,sans-serif">
            <text x="60" y="50" fill="#06283d">الإكسوسفير — 700 إلى 1000 كم</text>
            <text x="60" y="100" fill="#06283d">الثرموسفير — 80 إلى 700 كم (ويشمل الأيونوسفير)</text>
            <text x="60" y="150" fill="#06283d">الميزوسفير — 50 إلى 80 كم (أبرد طبقة)</text>
            <text x="60" y="200" fill="#06283d">الستراتوسفير — 10 إلى 50 كم (الأوزون)</text>
            <text x="60" y="256" fill="#fff">التروبوسفير — 0 إلى 10 كم (الظواهر الجوية)</text>
          </g>
        </svg>
        <figcaption>طبقات الغلاف الجوي من السطح إلى الفضاء</figcaption>
      </figure>'''
comp=[clean(x) for x in L]
nitr=[x for x in comp if x.startswith('ينتج من تحلل') or x.startswith('نسبة أكاسيده') or x.startswith('⤶ لأنه غاز خامل')]
oxy=[x for x in comp if x.startswith('ينتج من البناء الضوئي') or x.startswith('ضروري لعملية التنفس')]
arg=[x for x in comp if x.startswith('غاز خامل، مثل الهيليوم')]
co2=[x for x in comp if x.startswith('تتفاوت مستوياته') or x.startswith('أحد الغازات الدفيئة')]
oth=[x for x in comp if x.startswith('مثل: بخار الماء') or x.startswith('غازات أخرى')]
rest=[x for x in comp if x.startswith('نسب هذه المكونات') or x.startswith('في عملية التنفس') or x.startswith('في عملية البناء الضوئي') or x.startswith('الظواهر الجيولوجية')]
imp=seg('أهمية الغلاف الجوي')
trop=seg('1 طبقة التروبوسفير:')
strat=seg('2طبقة الستراتوسفير:')
meso=seg('3 طبقة الميزوسفير:')
thermo=seg('4 طبقة الثرموسفير:')
iono=seg('الأيونوسفير:')
exo=seg('5 طبقة الإكسوسفير:')
escv=seg('سرعة الإفلات (الهروب)')
def card(title,sub,items,color):
    return '<div class="card" style="--c:%s"><h3>%s</h3><p><b>%s</b></p><ul>%s</ul></div>'%(color,title,sub,''.join('<li>%s</li>'%esc(x) for x in items))
secs=[
 dict(id='comp',head='مكونات الغلاف الجوي',icon=IC('<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16"/>'),
      blocks=[('def',comp[1]),('p',comp[2]),
              ('html','      <div class="grid">'+card('النيتروجين (N₂)','78%',nitr,'var(--sea)')+card('الأكسجين (O₂)','21%',oxy,'var(--leaf)')+card('الأرجون (Ar)','0.93%',arg,'var(--sun)')+card('ثاني أكسيد الكربون (CO₂)','0.04%',co2,'var(--coral)')+'</div>'),
              ('ul',oth),('fig',comp_fig),('ul',rest)]),
 dict(id='imp',head='أهمية الغلاف الجوي',icon=IC('<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/><path d="M3 12h18"/>'),
      blocks=[('ul',imp)]),
 dict(id='layers',head='طبقات الغلاف الجوي',icon=IC('<path d="M3 6h18M3 12h18M3 18h18"/>'),
      blocks=[('fig',layers_fig),
              ('h3','1 طبقة التروبوسفير:'),('ul',trop),
              ('h3','2طبقة الستراتوسفير:'),('ul',strat),
              ('h3','3 طبقة الميزوسفير:'),('ul',meso),
              ('h3','4 طبقة الثرموسفير:'),('ul',thermo),
              ('h3','الأيونوسفير:'),('ul',iono),
              ('h3','5 طبقة الإكسوسفير:'),('ul',exo)]),
 dict(id='escape',head='سرعة الإفلات (الهروب)',icon=IC('<path d="M12 21V6"/><path d="M7 11l5-5 5 5"/>'),
      blocks=[('ul',escv)]),
]
mapcards=[('النيتروجين','78%'),
          ('الأكسجين','21%'),
          ('أخرى','أرجون 0.93%<br>CO₂ 0.04%'),
          ('التروبوسفير','0-10 كم<br>الظواهر الجوية'),
          ('الستراتوسفير','10-50 كم<br>الأوزون والطائرات'),
          ('الميزوسفير','50-80 كم<br>أبرد طبقة والشهب'),
          ('الثرموسفير','80-700 كم<br>الأيونوسفير والشفق'),
          ('الإكسوسفير','700-1000 كم<br>الأقمار الصناعية'),
          ('سرعة الإفلات','11.2 كم/ث للأرض')]
open('lesson-11.html','w',encoding='utf-8').write(page(11,'مكونات وطبقات الغلاف الجوي','من سطح الأرض إلى الفضاء','الوحدة الثانية',hero,secs,mapcards))
print('written')
