#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني صفحة درس من نص الملزمة المستخرج (lessons_txt/lNN.txt) على شكل الدرس الأول.

الاستخدام:
  python3 build-lesson.py 3 "الخواص الفيزيائية للماء" /tmp/lessons_txt/l03.txt "الوحدة الأولى" "لماذا الماء شاذ؟" > lesson-3.html

بيطلع صفحة كاملة (الهيدر/الفوتر/السكربتات من lesson-1.html) + أقسام وكروت من النص،
وبعد كده تتحسن يدويًا (رسومات، جداول، معادلات).
"""
import sys, re, html, os

BASE = os.path.dirname(os.path.abspath(__file__))
SHELL = os.path.join(BASE, 'lesson-1.html')


def esc(t):
    return html.escape(t, quote=False)


def is_heading(line):
    return line.startswith('[20] ') or line.startswith('[ad] ')


def clean(line):
    return re.sub(r'^\[[0-9a-z]+\]\s*', '', line).strip()


def build(num, title, textfile, unit, sub):
    lines = [l for l in open(textfile, encoding='utf-8').read().split('\n')]
    sections = []          # {'head':str,'blocks':[('h3'|'li', txt)]}
    cur = {'head': 'مقدمة', 'blocks': []}
    for raw in lines:
        if not raw.strip():
            continue
        if raw.startswith('[20] '):
            sections.append(cur)
            cur = {'head': clean(raw), 'blocks': []}
        elif raw.startswith('[ad] '):
            cur['blocks'].append(('h3', clean(raw)))
        else:
            txt = clean(raw)
            if txt:
                cur['blocks'].append(('li', txt))
    sections.append(cur)
    sections = [s for s in sections if s['blocks']]

    def anchor(i):
        return 's%d' % (i + 1)

    nav = '\n'.join('      <a href="#%s">%s</a>' % (anchor(i), esc(s['head'])) for i, s in enumerate(sections))

    body = []
    for i, sec in enumerate(sections):
        body.append('    <section id="%s">' % anchor(i))
        body.append('      <h2><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/></svg></span>%s</h2>' % esc(sec['head']))
        open_card = False
        in_ul = False
        for kind, txt in sec['blocks']:
            if kind == 'h3':
                if in_ul:
                    body.append('        </ul>')
                    in_ul = False
                if open_card:
                    body.append('      </div>')
                    open_card = False
                body.append('      <h3>%s</h3>' % esc(txt))
            else:
                if not open_card:
                    body.append('      <div class="card">')
                    open_card = True
                if not in_ul:
                    body.append('        <ul>')
                    in_ul = True
                body.append('          <li>%s</li>' % esc(txt))
        if in_ul:
            body.append('        </ul>')
        if open_card:
            body.append('      </div>')
        body.append('    </section>')
        body.append('')

    src = open(SHELL, encoding='utf-8').read()
    i_art = src.index('<article class="lesson" id="lesson">')
    head = src[:i_art]
    i_tail = src.index('\n  </div>\n</article>')
    tail = src[i_tail:]
    head = head.replace('<title>الغلاف المائي — الدرس الأول | منصة مستر عبد الله فضل الله</title>',
                        '<title>%s — الدرس %s | منصة مستر عبد الله فضل الله</title>' % (title, num))
    head = head.replace('<link rel="stylesheet" href="../fonts.css">',
                        '<link rel="stylesheet" href="../fonts.css">')

    hero = '''
  <div class="hero">
    <a class="back" href="../index.html"><i class="fa-solid fa-arrow-right"></i> رجوع للمنصة</a>
    <span class="eyebrow">%s · الدرس (%s)</span>
    <h1>%s</h1>
    <p class="sub">%s</p>
    <div class="wavewrap" aria-hidden="true">
      <svg viewBox="0 0 800 70" preserveAspectRatio="none"><path class="wave" fill="var(--bg)" d="M0 35Q100 0 200 35T400 35T600 35T800 35T1000 35T1200 35V70H0Z"/></svg>
    </div>
  </div>

  <nav class="secnav" aria-label="أقسام الدرس">
    <div class="row" id="secnavRow">
%s
    </div>
    <div class="bar"><i id="progress"></i></div>
  </nav>

  <div class="lwrap">
''' % (esc(unit), num, esc(title), esc(sub), nav)

    print(head + '<article class="lesson" id="lesson">\n' + hero + '\n'.join(body) + tail)


if __name__ == '__main__':
    build(*sys.argv[1:6])
