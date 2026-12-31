# -*- coding: utf-8 -*-
import sys, json; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(5); T=json.load(open('/tmp/tables.json'))
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p
hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="خلية وماء">
      <circle cx="110" cy="88" r="60" fill="#eaf7fb" opacity=".2" stroke="#bfe9f5" stroke-width="2"/>
      <circle cx="110" cy="88" r="24" fill="#7dd3fc" opacity=".8"/>
      <circle cx="110" cy="88" r="10" fill="#06283d" opacity=".55"/>
      <g fill="#bfe9f5"><circle cx="68" cy="62" r="7"/><circle cx="152" cy="118" r="8"/><circle cx="150" cy="58" r="6"/></g>
    </svg>'''
def tbl_html(rows):
    head=rows[0]; body=rows[1:]
    h='      <table class="tbl">\n        <thead><tr>'+''.join('<th>%s</th>'%esc(c) for c in head)+'</tr></thead>\n        <tbody>\n'
    for r in body:
        h+='          <tr>'+''.join('<td>%s</td>'%esc(c).replace('\n','<br>') for c in r)+'</tr>\n'
    return h+'        </tbody>\n      </table>'
water_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 190" role="img" aria-label="توزيع الماء في جسم الثدييات">
          <rect x="40" y="40" width="380" height="34" rx="8" fill="#eaf7fb" stroke="#0a6e8f" stroke-width="2"/>
          <rect x="40" y="40" width="266" height="34" rx="8" fill="#0284c7"/>
          <text x="170" y="63" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">داخل الخلايا 47%</text>
          <rect x="306" y="40" width="114" height="34" rx="8" fill="#7dd3fc"/>
          <text x="363" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#06283d" font-family="Cairo,sans-serif">خارج الخلايا 23%</text>
          <text x="230" y="112" text-anchor="middle" font-size="14" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">الماء ≈ 70% من كتلة جسم الثدييات</text>
          <text x="230" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">والباقي 30% مواد أخرى</text>
        </svg>
        <figcaption>نسبة الماء في جسم الكائن الحي</figcaption>
      </figure>'''
cell_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 230" role="img" aria-label="مكونات الخلية حقيقية النواة">
          <rect x="40" y="30" width="380" height="170" rx="26" fill="#eef7f8" stroke="#0a6e8f" stroke-width="3"/>
          <circle cx="230" cy="115" r="34" fill="#bfe9f5" stroke="#0a6e8f" stroke-width="2"/>
          <circle cx="230" cy="115" r="12" fill="#0a6e8f" opacity=".6"/>
          <ellipse cx="120" cy="80" rx="26" ry="14" fill="#f08571" opacity=".85"/>
          <ellipse cx="340" cy="150" rx="26" ry="14" fill="#5fc48a" opacity=".85"/>
          <path d="M90 150 q30 -16 60 0 t60 0" stroke="#0284c7" stroke-width="3" fill="none"/>
          <text x="230" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">النواة</text>
          <text x="120" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">ميتوكوندريا</text>
          <text x="340" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#2e8b57" font-family="Cairo,sans-serif">بلاستيدات</text>
          <text x="120" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7" font-family="Cairo,sans-serif">شبكة إندوبلازمية</text>
          <text x="230" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">غشاء بلازمي + سيتوبلازم</text>
        </svg>
        <figcaption>مكونات الخلية حقيقية النواة</figcaption>
      </figure>'''
enz_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 200" role="img" aria-label="آلية القفل والمفتاح">
          <path d="M90 60 q-26 0 -26 34 q0 34 26 34 h26 v-18 h-14 q-14 0 -14 -16 q0 -16 14 -16 h14 V60z" fill="#0284c7" opacity=".85"/>
          <text x="95" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">الإنزيم</text>
          <path d="M150 94 h40 v-14 h40 v14 h40" fill="none" stroke="#c9533f" stroke-width="8" stroke-linecap="round"/>
          <text x="230" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">مادة التفاعل</text>
          <text x="330" y="100" font-size="13" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">قفل ومفتاح</text>
          <text x="330" y="126" font-size="11" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">الإنزيم يبقى كما هو</text>
        </svg>
        <figcaption>الإنزيم يخفض طاقة التنشيط ويبقى دون تغيير</figcaption>
      </figure>'''
a=items(L,'الماء والخلية الحية:')
b=items(L,'تصنيف الكائنات الحية')
c=items(L,'مكونات الخلية حقيقية النواة')
d=items(L,'التمثيل الغذائي (الأيض)')
e=items(L,'الوظائف الحيوية للماء')
secs=[
 dict(id='cell',head='الماء والخلية الحية',icon=IC('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'),
      blocks=[('def',a[0]),('p',a[1]),('ul',a[2:4]),('ul',a[4:]),('fig',water_fig)]),
 dict(id='class',head='تصنيف الكائنات الحية',icon=IC('<path d="M12 4v6M6 20v-4M18 20v-4M6 16h12M12 10v6"/>'),
      blocks=[('ul',b[0:2]),('ul',b[2:3]),('html',tbl_html(T[3])),('p',b[21]),
              ('html','''      <div class="grid">
        <div class="card" style="--c:var(--sea)"><h3>الفقاريات</h3><p>%s</p></div>
        <div class="card" style="--c:var(--sun)"><h3>اللافقاريات</h3><p>%s</p></div>
      </div>'''%('تمتلك عمود فقري<br>'+'<br>'.join(esc(x) for x in [b[26],b[27],b[28],b[29],b[36]]),
                'لا تمتلك عمود فقري<br>'+'<br>'.join(esc(x) for x in b[30:36])))]),
 dict(id='organelles',head='مكونات الخلية حقيقية النواة',icon=IC('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>'),
      blocks=[('p',c[0]),('h3','أولًا: مكونات مشتركة في الخلية النباتية والحيوانية:'),('ul',c[1:6]),
              ('h3','ثانيًا: مكونات مختلفة في الخلية النباتية والحيوانية:'),('ul',c[6:]),('fig',cell_fig)]),
 dict(id='metab',head='التمثيل الغذائي (الأيض)',icon=IC('<circle cx="7" cy="7" r="2.6"/><circle cx="17" cy="17" r="2.6"/><path d="M9.5 9.5l5 5"/>'),
      blocks=[('def',d[0]),('p',d[1]),
              ('html','''      <div class="grid">
        <div class="card" style="--c:var(--coral)"><h3>أ- عمليات الهدم</h3><p>%s</p><p style="margin-top:6px">%s</p></div>
        <div class="card" style="--c:var(--leaf)"><h3>ب- عمليات البناء</h3><p>%s</p><p style="margin-top:6px">%s</p></div>
      </div>'''%(esc(d[2]),esc(d[3]),esc(d[4]),esc(d[5]))),
              ('ul',d[6:]),('h3','آلية عمل الإنزيمات'),('ul',items_after(L,'آلية عمل الإنزيمات')),('fig',enz_fig)]),
 dict(id='funcs',head='الوظائف الحيوية للماء',icon=IC('<path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3z"/>'),
      blocks=[('ul',e)]),
]
mapcards=[('الخلية','الوحدة التركيبية والوظيفية'),
          ('الماء في الجسم','70% من كتلة الثدييات'),
          ('التصنيف','بدائيات وحقيقيات النواة'),
          ('العضيات','غشاء، سيتوبلازم، نواة،<br>ميتوكوندريا، شبكة'),
          ('النبات عن الحيوان','جدار سليلوز، بلاستيدات،<br>فجوة كبيرة'),
          ('الأيض','هدم وبناء'),
          ('الإنزيمات','تخفض طاقة التنشيط<br>قفل ومفتاح'),
          ('وظائف الماء','إذابة، نقل، إخراج،<br>شكل الخلية، حرارة مستقرة')]
open('lesson-5.html','w',encoding='utf-8').write(page(5,'الأهمية البيولوجية للماء والخلية الحية','الماء داخل الخلية: تركيب ووظيفة','الوحدة الأولى',hero,secs,mapcards))
print('written')
