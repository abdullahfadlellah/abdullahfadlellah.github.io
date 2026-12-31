# -*- coding: utf-8 -*-
import sys; sys.path.insert(0,'/tmp/site/lessons')
from mk import *
L=load(3)
IC=lambda p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">%s</svg>'%p

hero='''<svg class="globe" viewBox="0 0 220 170" role="img" aria-label="كثافة الماء">
      <rect x="40" y="30" width="140" height="110" rx="18" fill="#eaf7fb" opacity=".18"/>
      <path d="M60 120 q30 -22 60 0 t60 0" stroke="#bfe9f5" stroke-width="4" fill="none"/>
      <path d="M60 100 q30 -22 60 0 t60 0" stroke="#7dd3fc" stroke-width="4" fill="none"/>
      <circle cx="110" cy="70" r="20" fill="#bfe9f5"/>
      <text x="110" y="78" text-anchor="middle" font-size="17" font-weight="800" fill="#06283d" font-family="Cairo,sans-serif">4°C</text>
    </svg>'''

dens_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 260" role="img" aria-label="علاقة كثافة الماء بدرجة الحرارة">
          <line x1="60" y1="210" x2="450" y2="210" stroke="#0a6e8f" stroke-width="2"/>
          <line x1="60" y1="210" x2="60" y2="30" stroke="#0a6e8f" stroke-width="2"/>
          <path d="M70 120 C120 70 150 52 190 50 C235 48 270 70 310 110 C350 150 400 178 445 190" fill="none" stroke="#0284c7" stroke-width="4"/>
          <circle cx="190" cy="50" r="7" fill="#e8a21a"/>
          <text x="190" y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#b97c0a" font-family="Cairo,sans-serif">4°C</text>
          <text x="196" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#0a6e8f" font-family="Cairo,sans-serif">أعلى كثافة</text>
          <text x="30" y="120" font-size="13" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif" transform="rotate(-90 30 120)">الكثافة</text>
          <text x="255" y="238" text-anchor="middle" font-size="13" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">درجة الحرارة</text>
          <text x="95" y="200" font-size="12" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">أقل من 4°C</text>
          <text x="380" y="205" font-size="12" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">أكبر من 4°C</text>
        </svg>
        <figcaption>كثافة الماء تبلغ أقصاها عند 4°C، وتقل قبلها وبعدها</figcaption>
      </figure>'''

hyd_fig='''      <figure class="fig">
        <svg viewBox="0 0 420 230" role="img" aria-label="الهيدروميتر">
          <rect x="40" y="60" width="180" height="150" rx="12" fill="#eaf7fb" stroke="#0a6e8f" stroke-width="3"/>
          <rect x="40" y="60" width="180" height="70" fill="#d5f0ef"/>
          <rect x="118" y="20" width="24" height="120" rx="10" fill="#fff" stroke="#0a6e8f" stroke-width="3"/>
          <circle cx="130" cy="128" r="16" fill="#fff" stroke="#0a6e8f" stroke-width="3"/>
          <circle cx="130" cy="152" r="9" fill="#f08571"/>
          <g stroke="#0a6e8f" stroke-width="2">
            <line x1="142" y1="34" x2="152" y2="34"/><line x1="142" y1="50" x2="152" y2="50"/>
            <line x1="142" y1="66" x2="152" y2="66"/><line x1="142" y1="82" x2="152" y2="82"/>
          </g>
          <text x="176" y="40" font-size="12" font-weight="700" fill="#0a6e8f" font-family="Cairo,sans-serif">تدريج</text>
          <text x="290" y="100" font-size="13" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">الهيدروميتر</text>
          <text x="290" y="126" font-size="12" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">يقيس الكثافة</text>
          <text x="290" y="148" font-size="12" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">والكثافة النسبية</text>
          <text x="290" y="170" font-size="12" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">للسوائل</text>
        </svg>
        <figcaption>الهيدروميتر يعمل بقانون الطفو</figcaption>
      </figure>'''

cur_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 220" role="img" aria-label="التيارات المحيطية">
          <rect x="20" y="30" width="440" height="160" rx="20" fill="#eaf7fb" stroke="#0a6e8f" stroke-width="2"/>
          <path d="M60 70 q80 26 150 0 t180 12" fill="none" stroke="#c9533f" stroke-width="5" marker-end="url(#a1)"/>
          <path d="M400 170 q-90 -22 -170 0 t-170 -14" fill="none" stroke="#0284c7" stroke-width="5" marker-end="url(#a2)"/>
          <defs>
            <marker id="a1" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#c9533f"/></marker>
            <marker id="a2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#0284c7"/></marker>
          </defs>
          <text x="120" y="52" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">حرارة وملح</text>
          <text x="300" y="200" font-size="12" font-weight="800" fill="#0284c7" font-family="Cairo,sans-serif">عناصر غذائية من الأعماق</text>
        </svg>
        <figcaption>الاختلاف في الكثافة أحد أسباب التيارات المحيطية</figcaption>
      </figure>'''

ice_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 210" role="img" aria-label="الجليد يطفو فوق الماء">
          <rect x="30" y="80" width="400" height="110" rx="10" fill="#d5f0ef" stroke="#0a6e8f" stroke-width="2"/>
          <path d="M60 100 L140 100 L170 78 L250 78 L280 100 L400 100 L400 130 L60 130 Z" fill="#fff" stroke="#0284c7" stroke-width="3"/>
          <text x="230" y="120" text-anchor="middle" font-size="13" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">جليد أقل كثافة</text>
          <text x="230" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">الماء تحت الجليد لا يتجمد</text>
          <text x="230" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#4d6a7a" font-family="Cairo,sans-serif">0°C</text>
        </svg>
        <figcaption>طبقة الجليد العازلة تحفظ الحياة تحت السطح</figcaption>
      </figure>'''

sea_fig='''      <figure class="fig">
        <svg viewBox="0 0 480 220" role="img" aria-label="نسيم البحر">
          <rect x="20" y="140" width="210" height="70" fill="#d5f0ef"/>
          <text x="125" y="182" text-anchor="middle" font-size="14" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">البحر</text>
          <rect x="250" y="140" width="210" height="70" fill="#f6e6c8"/>
          <text x="355" y="182" text-anchor="middle" font-size="14" font-weight="800" fill="#b97c0a" font-family="Cairo,sans-serif">اليابس</text>
          <path d="M120 120 L360 120" stroke="#0284c7" stroke-width="5" marker-end="url(#s1)"/>
          <defs><marker id="s1" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#0284c7"/></marker></defs>
          <path d="M355 110 q-10 -60 0 -80" stroke="#c9533f" stroke-width="4" fill="none" marker-end="url(#s2)"/>
          <defs><marker id="s2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#c9533f"/></marker></defs>
          <text x="240" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7" font-family="Cairo,sans-serif">نسيم البحر</text>
          <text x="392" y="60" font-size="12" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">هواء دافئ يصعد</text>
        </svg>
        <figcaption>نسيم البحر نهارًا: من الماء البارد إلى اليابس الساخن</figcaption>
      </figure>'''

evap_fig='''      <figure class="fig">
        <svg viewBox="0 0 460 200" role="img" aria-label="تبخر الماء وسحب الحرارة">
          <rect x="60" y="120" width="340" height="60" rx="12" fill="#d5f0ef" stroke="#0a6e8f" stroke-width="2"/>
          <text x="230" y="156" text-anchor="middle" font-size="13" font-weight="800" fill="#0a6e8f" font-family="Cairo,sans-serif">ماء سائل</text>
          <g stroke="#0284c7" stroke-width="4" marker-end="url(#e1)">
            <path d="M150 110 L150 46"/><path d="M230 110 L230 34"/><path d="M310 110 L310 46"/>
          </g>
          <defs><marker id="e1" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#0284c7"/></marker></defs>
          <text x="230" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#c9533f" font-family="Cairo,sans-serif">الحرارة تخرج مع البخار</text>
        </svg>
        <figcaption>التبخر يبرد الجسم الذي يفقد الماء</figcaption>
      </figure>'''

secs=[
 dict(id='dens',head='كثافة الماء',icon=IC('<path d="M4 18h16"/><path d="M8 18V9M12 18V5M16 18v-6"/>'),
      blocks=[('ul',items(L,'كثافة الماء')[:-1]),('def','الكثافة النسبية لمادة: النسبة بين كثافة مادة معينة وكثافة الماء النقي عند 4°C'),('fig',dens_fig)]),
 dict(id='hyd',head='الهيدروميتر',icon=IC('<path d="M12 3v10"/><circle cx="12" cy="17" r="4"/><path d="M15 5h2M15 8h2M15 11h2"/>'),
      blocks=[('ul',items(L,'الهيدروميتر')),('fig',hyd_fig)]),
 dict(id='ocean',head='كثافة المياه في المحيطات',icon=IC('<path d="M2 8c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2"/><path d="M2 15c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2"/>'),
      blocks=[('ul',items(L,'كثافة المياه في المحيطات','أهمية التيارات المحيطية')),
              ('h3','أهمية التيارات المحيطية'),
              ('ul',items_after(L,'أهمية التيارات المحيطية')),
              ('fig',cur_fig)]),
 dict(id='polar',head='كثافة المياه في المناطق القطبية',icon=IC('<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>'),
      blocks=[('ul',items(L,'كثافة المياه في المناطق القطبية')),('fig',ice_fig)]),
 dict(id='heat',head='كمية الحرارة ودرجة الحرارة',icon=IC('<path d="M14 14V5a2 2 0 1 0-4 0v9a4 4 0 1 0 4 0z"/>'),
      blocks=[('ul',items(L,'كمية الحرارة ودرجة الحرارة'))]),
 dict(id='shc',head='الحرارة النوعية',icon=IC('<path d="M12 3c3 4 5 6.6 5 9a5 5 0 0 1-10 0c0-2.4 2-5 5-9z"/>'),
      blocks=[('ul',items(L,'الحرارة النوعية'))]),
 dict(id='calc',head='حساب كمية الحرارة',icon=IC('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h3M8 16h3M14 12h2M14 16h2"/>'),
      blocks=[('ul',items(L,'حساب كمية الحرارة')[:3]),('html','        <div class="eq">Q<sub>th</sub> = m × c × ∆t</div>'),('ul',items(L,'حساب كمية الحرارة')[3:])]),
 dict(id='breeze',head='نسيم البحر',icon=IC('<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 13h15a3 3 0 1 1-3 3"/><path d="M3 18h7"/>'),
      blocks=[('ul',items(L,'نسيم البحر')),('fig',sea_fig)]),
 dict(id='latent',head='الحرارة الكامنة للتصعيد',icon=IC('<path d="M7 18a4 4 0 0 1 .4-8A5.5 5.5 0 0 1 18 10.6 3.7 3.7 0 0 1 17.5 18z"/><path d="M10 21l1.5-3M14 21l1.5-3"/>'),
      blocks=[('ul',items(L,'الحرارة الكامنة للتصعيد')),('fig',evap_fig)]),
 dict(id='life',head='تأثير الحرارة على الكائنات البحرية',icon=IC('<path d="M12 21v-7"/><path d="M12 14C12 9 8 7 4 7c0 4 3 7 8 7z"/><path d="M12 12c0-4 3-6 8-6 0 4-3 6-8 6z"/>'),
      blocks=[('ul',items(L,'تأثير الحرارة على الكائنات البحرية'))]),
]
# جدول الدم البارد/الدافئ
tbl='''      <table class="tbl">
        <thead><tr><th>الكائنات ذات الدم البارد</th><th>الكائنات ذات الدم الدافئ</th></tr></thead>
        <tbody>
          <tr><td>كائنات لا تستطيع الحفاظ على درجة حرارة أجسامها ثابتة، وتعتمد في تنظيمها على مصادر خارجية مثل: ضوء الشمس والبيئات الدافئة.</td>
              <td>كائنات تستطيع الحفاظ على درجة حرارة أجسامها ثابتة من خلال عمليات الأيض، بغض النظر عن درجة حرارة البيئة المحيطة.</td></tr>
          <tr><td>معظم الفقاريات كالأسماك والبرمائيات والزواحف.<br>كل اللافقاريات كمفصليات الأرجل والرخويات.</td>
              <td>الطيور.<br>الثدييات.</td></tr>
        </tbody>
      </table>'''
secs.append(dict(id='blood',head='ذوات الدم البارد وذوات الدم الدافئ',icon=IC('<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>'),blocks=[('html',tbl)]))

mapcards=[('الكثافة','أقصاها عند 4°C = 1 g/cm³<br>تقل قبلها وبعدها'),
          ('الهيدروميتر','يقيس الكثافة والنسبية<br>قانون الطفو'),
          ('المحيطات','الضغط والملوحة والحرارة<br>تيارات رأسية وأفقية'),
          ('القطب','الجليد يطفو<br>طبقة عازلة'),
          ('الحرارة','كمية الحرارة J<br>درجة الحرارة °C وK'),
          ('الحرارة النوعية','للماء 4180 J/kg.K<br>تسخن وتبرد ببطء'),
          ('Q = m c ∆t','حساب كمية الحرارة'),
          ('نسيم البحر','نهارًا من البحر لليابس'),
          ('التبخر','يسحب الحرارة معه')]

lead=clean(L[0])
open('lesson-3.html','w',encoding='utf-8').write(page(3,'الخواص الفيزيائية للماء','سلوك الماء الذي يميزه عن غيره','الوحدة الأولى',hero,secs,mapcards,lead=lead))
print('written')
