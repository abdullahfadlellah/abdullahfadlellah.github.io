# -*- coding: utf-8 -*-
import sys, re; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(9)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
def seg(start,end=None):
    """كل السطور بين عنوانين (أي نوع)، بدون العناوين."""
    out=[];on=False
    for l in L:
        if l.startswith('[') and '] ' in l:
            head=clean(l)
            if head==start: on=True; continue
            if on and (end and head==end): break
            if on and (l.startswith('[20] ') or l.startswith('[ad] ')): break
        if on and l.strip(): out.append(clean(l))
    return out
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="ضغط الماء">
      <rect x="40" y="30" width="140" height="120" rx="12" fill="#7dd3fc" opacity=".45"/>
      <path d="M40 60 h140" stroke="#bfe9f5" stroke-width="3"/>
      <path d="M110 60 v70" stroke="#0284c7" stroke-width="4" marker-end="url(#pz)"/>
      <defs><marker id="pz" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#0284c7"/></marker></defs>
      <text x="150" y="100" font-size="13" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">العمق</text>
    </svg>'''
press_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 220" role="img" aria-label="زيادة الضغط مع العمق">
          <rect x="60" y="20" width="180" height="180" fill="#dff1fb" stroke="#0a6e8f" stroke-width="2"/>
          <line x1="60" y1="20" x2="60" y2="200" stroke="#0a6e8f" stroke-width="2"/>
          <g font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">
            <text x="70" y="40">السطح: 1 ضغط جوي</text>
            <text x="70" y="92">10 م: +1 ضغط جوي</text>
            <text x="70" y="142">20 م: +2 ضغط جوي</text>
            <text x="70" y="192">30 م: +3 ضغط جوي</text>
          </g>
          <g stroke="#0284c7" stroke-width="3">
            <line x1="240" y1="40" x2="240" y2="200" stroke-dasharray="4 4"/>
          </g>
          <path d="M250 40 L420 190" stroke="#c9533f" stroke-width="4"/>
          <text x="330" y="120" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">الضغط يزيد</text>
          <text x="330" y="146" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">مع العمق</text>
          <text x="150" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">كل 10 أمتار ≈ ضغط جوي واحد</text>
        </svg>
        <figcaption>الضغط المائي يزداد بالعمق وبكثافة السائل</figcaption>
      </figure>'''
bladder_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 230" role="img" aria-label="المثانة الهوائية على أعماق مختلفة">
          <rect x="30" y="20" width="410" height="190" rx="12" fill="#e0f2fe"/>
          <rect x="30" y="20" width="410" height="60" fill="#7dd3fc"/>
          <rect x="30" y="80" width="410" height="60" fill="#38bdf8" opacity=".7"/>
          <rect x="30" y="140" width="410" height="70" fill="#0c4a6e"/>
          <g font-size="11" font-weight="800" font-family="Cairo,sans-serif">
            <text x="250" y="52" text-anchor="middle" fill="#06283d">السطحية: بنية أقل قوة</text>
            <text x="250" y="114" text-anchor="middle" fill="#06283d">200-1000 م (السلمون): مثانة غازية للطفو</text>
            <text x="250" y="178" text-anchor="middle" fill="#e0f2fe">أكبر من 2000 م (الراي): مثانة سائلة وكبد زيتي</text>
          </g>
        </svg>
        <figcaption>المثانة الهوائية تتغير مع عمق الكائن</figcaption>
      </figure>'''
press=seg('الضغط')
adapt=seg('(1) المثانة الهوائية')
skel=seg('(2) الهيكل العظمي والغضروفي')
memb=seg('(3) الأغشية الخلوية')
intro=[clean(x) for x in L[:3] if x.strip()]
secs=[
 dict(id='fluids',head='الموائع والضغط',icon=IC('<path d="M4 8c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M4 14c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2"/>'),
      blocks=[('ul',intro),('ul',[x for x in press if not x.startswith('حساب القوة') and not x.startswith('حيث إن')]),
              ('p',[x for x in press if x.startswith('حساب القوة')][0]),
              ('html','        <div class="eq">F = P × A</div>'),
              ('ul',[x for x in press if x.startswith('حيث إن')]),
              ('fig',press_fig)]),
 dict(id='adapt',head='تأثير الضغط على التكيفات البيولوجية للكائنات البحرية',icon=IC('<path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3z"/>'),
      blocks=[('h3','(1) المثانة الهوائية'),('ul',adapt),('fig',bladder_fig),
              ('h3','(2) الهيكل العظمي والغضروفي'),('ul',skel),
              ('h3','(3) الأغشية الخلوية'),('ul',memb)]),
]
mapcards=[('الضغط','يزيد بالعمق والكثافة'),
          ('F = P × A','القوة الضاغطة على الجسم'),
          ('كل 10 أمتار','≈ ضغط جوي واحد'),
          ('السطحية','بنية أقل قوة'),
          ('200-1000 م','مثانة غازية (السلمون)'),
          ('أعماق سحيقة','مثانة سائلة وكبد زيتي (الراي)'),
          ('الهيكل','عظمي قوي / غضروفي مرن'),
          ('الأغشية','أحماض دهنية غير مشبعة')]
open('lesson-9.html','w',encoding='utf-8').write(page(9,'تأثير الضغط المائي على الكائنات الحية','الضغط والتكيفات في أعماق الماء','الوحدة الأولى',hero,secs,mapcards))
print('written')
