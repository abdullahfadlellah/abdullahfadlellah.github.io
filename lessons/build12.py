# -*- coding: utf-8 -*-
import sys, re; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(12)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
def seg(name):
    out=[];on=False
    for l in L:
        if l.startswith('[') and '] ' in l:
            head=clean(l)
            if head==name: on=True; continue
            if on and (l.startswith('[ae] ') or l.startswith('[ad] ')): break
        if on and l.strip() and 'IMG' not in l: out.append(clean(l))
    return out
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="أشعة وأوزون">
      <circle cx="110" cy="60" r="22" fill="#fcd34d"/>
      <g stroke="#fcd34d" stroke-width="3"><path d="M110 26v-10M80 60h-12M140 60h12"/></g>
      <path d="M40 110 q70 -18 140 0" stroke="#0284c7" stroke-width="5" fill="none"/>
      <path d="M40 130 q70 -18 140 0" stroke="#38bdf8" stroke-width="5" fill="none"/>
    </svg>'''
uv_fig='''      <figure class="fig">
        <svg viewBox="0 0 470 200" role="img" aria-label="طيف الأشعة فوق البنفسجية والضوء المرئي">
          <line x1="40" y1="120" x2="440" y2="120" stroke="#0a6e8f" stroke-width="2"/>
          <rect x="40" y="90" width="90" height="30" fill="#c4b5fd"/>
          <rect x="130" y="90" width="35" height="30" fill="#a78bfa"/>
          <rect x="165" y="90" width="85" height="30" fill="#ddd6fe"/>
          <rect x="250" y="90" width="190" height="30" fill="url(#vis)"/>
          <defs><linearGradient id="vis" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#8b5cf6"/><stop offset="0.2" stop-color="#3b82f6"/>
            <stop offset="0.4" stop-color="#22c55e"/><stop offset="0.6" stop-color="#eab308"/>
            <stop offset="0.8" stop-color="#f97316"/><stop offset="1" stop-color="#ef4444"/></linearGradient></defs>
          <g font-size="11" font-weight="800" font-family="Cairo,sans-serif" fill="#06283d">
            <text x="85" y="110" text-anchor="middle">UVC</text>
            <text x="147" y="110" text-anchor="middle">UVB</text>
            <text x="207" y="110" text-anchor="middle">UVA</text>
            <text x="345" y="110" text-anchor="middle" fill="#fff">الضوء المرئي</text>
          </g>
          <g font-size="10" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">
            <text x="40" y="140">100</text><text x="120" y="140">240</text><text x="165" y="140">310</text>
            <text x="245" y="140">400</text><text x="430" y="140">700 نانومتر</text>
          </g>
          <g stroke="#c9533f" stroke-width="3">
            <path d="M120 60 v28"/><path d="M165 60 v28"/>
          </g>
          <g font-size="10" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">
            <text x="60" y="54">امتصاص O₂ وN₂ وO (أقل من 240)</text>
            <text x="196" y="54">امتصاص الأوزون O₃ (240 - 310)</text>
          </g>
        </svg>
        <figcaption>مناطق امتصاص الأشعة فوق البنفسجية في الغلاف الجوي</figcaption>
      </figure>'''
abs_=seg('امتصاص الأشعة فوق البنفسجية')
use=seg('استخدامات الأشعة فوق البنفسجية')
ozone=seg('تكوين الأوزون')
deplete=seg('تآكل طبقة الأوزون')
fix_=seg('الحد من تآكل الأوزون')
tropo=seg('الأوزون في طبقة التروبوسفير')
secs=[
 dict(id='uv',head='امتصاص الأشعة فوق البنفسجية',icon=IC('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
      blocks=[('def',abs_[0]),('ul',abs_[1:]),('fig',uv_fig)]),
 dict(id='uses',head='استخدامات الأشعة فوق البنفسجية',icon=IC('<path d="M9 3h6M10 3v5l-4 7a3 3 0 0 0 2.7 4.4h6.6A3 3 0 0 0 18 15l-4-7V3"/>'),
      blocks=[('ul',use)]),
 dict(id='ozone',head='تكوين الأوزون',icon=IC('<circle cx="7" cy="12" r="3"/><circle cx="14" cy="8" r="3"/><circle cx="14" cy="16" r="3"/>'),
      blocks=[('ul',ozone[:2]),('html','        <div class="eq">O + O₂ ⟶ O₃</div>'),('ul',ozone[2:])]),
 dict(id='deplete',head='تآكل طبقة الأوزون',icon=IC('<path d="M12 3a9 9 0 1 0 0 18"/><path d="M12 3a9 9 0 0 1 0 18" stroke-dasharray="4 4"/>'),
      blocks=[('ul',deplete[:1]),('p',deplete[1]),('ul',deplete[2:]),
              ('h3','الحد من تآكل الأوزون'),('ul',fix_)]),
 dict(id='tropo',head='الأوزون في طبقة التروبوسفير',icon=IC('<path d="M4 16c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2"/>'),
      blocks=[('ul',tropo)]),
]
mapcards=[('UV','طاقة مرتفعة'),
          ('الامتصاص','O₃: 240-310 نانومتر<br>O₂/N₂/O: أقل من 240'),
          ('الاستخدامات','تعقيم وكشف التزوير'),
          ('تكوين الأوزون','O + O₂ ⟶ O₃'),
          ('التآكل','CFCs'),
          ('الأضرار','جلد، مناعة، عين'),
          ('التروبوسفير','ضباب دخاني وضرر للنبات')]
open('lesson-12.html','w',encoding='utf-8').write(page(12,'التفاعلات الكيميائية في الغلاف الجوي','الأشعة فوق البنفسجية والأوزون','الوحدة الثانية',hero,secs,mapcards))
print('written')
