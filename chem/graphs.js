/* graphs used in the chem practice questions and explanation pages */

/* تحويل الرموز المرفوعة/المنخفضة لـtspan (SVG) أو sup/sub (HTML) وقت العرض */
function chemSvgRich(t) {
  var SUP = {'\u2070':'0','\u00b9':'1','\u00b2':'2','\u00b3':'3','\u2074':'4','\u2075':'5','\u2076':'6','\u2077':'7','\u2078':'8','\u2079':'9','\u207a':'+','\u207b':'\u2212'};
  var SUB = {'\u2080':'0','\u2081':'1','\u2082':'2','\u2083':'3','\u2084':'4','\u2085':'5','\u2086':'6','\u2087':'7','\u2088':'8','\u2089':'9'};
  return String(t == null ? '' : t)
    .replace(/[\u2070\u00b9\u00b2\u00b3\u2074-\u2079\u207a\u207b]+/g, function (m) {
      var d = ''; for (var i = 0; i < m.length; i++) d += SUP[m[i]];
      return '<tspan dy="-6" font-size="70%">' + d + '</tspan><tspan dy="6"></tspan>';
    })
    .replace(/[\u2080-\u2089]+/g, function (m) {
      var d = ''; for (var i = 0; i < m.length; i++) d += SUB[m[i]];
      return '<tspan dy="5" font-size="72%">' + d + '</tspan><tspan dy="-5"></tspan>';
    });
}
function chemHtmlRich(t) {
  var SUP = {'\u2070':'0','\u00b9':'1','\u00b2':'2','\u00b3':'3','\u2074':'4','\u2075':'5','\u2076':'6','\u2077':'7','\u2078':'8','\u2079':'9','\u207a':'+','\u207b':'\u2212'};
  var SUB = {'\u2080':'0','\u2081':'1','\u2082':'2','\u2083':'3','\u2084':'4','\u2085':'5','\u2086':'6','\u2087':'7','\u2088':'8','\u2089':'9'};
  var esc = String(t == null ? '' : t).replace(/[&<>]/g, function (c) { return c === '&' ? '&amp;' : (c === '<' ? '&lt;' : '&gt;'); });
  return esc
    .replace(/[\u2070\u00b9\u00b2\u00b3\u2074-\u2079\u207a\u207b]+/g, function (m) {
      var d = ''; for (var i = 0; i < m.length; i++) d += SUP[m[i]];
      return '<sup>' + d + '</sup>';
    })
    .replace(/[\u2080-\u2089]+/g, function (m) {
      var d = ''; for (var i = 0; i < m.length; i++) d += SUB[m[i]];
      return '<sub>' + d + '</sub>';
    });
}
window.CHEM_GRAPH_DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity="0.5"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0.02"/></linearGradient></defs></svg>';
window.CHEM_GRAPHS = {
  GA: {title: 'منحنى الكتلة الذرية لعناصر السلسلة الانتقالية الأولى', svg: '<svg class="cht" viewBox="0 0 660 310" preserveAspectRatio="xMidYMid meet" role="img" aria-label="منحنى الكتلة الذرية لعناصر السلسلة الانتقالية الأولى"><line x1="50" y1="262.0" x2="640" y2="262.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="266.5" text-anchor="end">44</text><line x1="50" y1="242.2" x2="640" y2="242.2" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="246.7" text-anchor="end">46</text><line x1="50" y1="222.4" x2="640" y2="222.4" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="226.9" text-anchor="end">48</text><line x1="50" y1="202.5" x2="640" y2="202.5" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="207.0" text-anchor="end">50</text><line x1="50" y1="182.7" x2="640" y2="182.7" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="187.2" text-anchor="end">52</text><line x1="50" y1="162.9" x2="640" y2="162.9" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="167.4" text-anchor="end">54</text><line x1="50" y1="143.1" x2="640" y2="143.1" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="147.6" text-anchor="end">56</text><line x1="50" y1="123.3" x2="640" y2="123.3" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="127.8" text-anchor="end">58</text><line x1="50" y1="103.5" x2="640" y2="103.5" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="108.0" text-anchor="end">60</text><line x1="50" y1="83.6" x2="640" y2="83.6" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="88.1" text-anchor="end">62</text><line x1="50" y1="63.8" x2="640" y2="63.8" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="68.3" text-anchor="end">64</text><line x1="50" y1="44.0" x2="640" y2="44.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="48.5" text-anchor="end">66</text><text class="xlab" x="50.0" y="286" text-anchor="middle">Sc</text><text class="xlab" x="123.8" y="286" text-anchor="middle">Ti</text><text class="xlab" x="197.5" y="286" text-anchor="middle">V</text><text class="xlab" x="271.2" y="286" text-anchor="middle">Cr</text><text class="xlab" x="345.0" y="286" text-anchor="middle">Mn</text><text class="xlab" x="418.8" y="286" text-anchor="middle">Fe</text><text class="xlab" x="492.5" y="286" text-anchor="middle">Co</text><text class="xlab mark" x="566.2" y="286" text-anchor="middle">Ni</text><text class="xlab" x="640.0" y="286" text-anchor="middle">Cu</text><polygon points="50.0,262.0 50.0,252.1 123.8,223.4 197.5,192.6 271.2,182.7 345.0,154.0 418.8,144.1 492.5,114.4 566.2,116.3 640.0,68.8 640.0,262.0" fill="url(#g1)" opacity="0.5"/><polyline points="50.0,252.1 123.8,223.4 197.5,192.6 271.2,182.7 345.0,154.0 418.8,144.1 492.5,114.4 566.2,116.3 640.0,68.8" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="50.0" cy="252.1" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="62.0" y="240.1" text-anchor="start">45</text><circle cx="123.8" cy="223.4" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="123.8" y="212.4" text-anchor="middle">47.9</text><circle cx="197.5" cy="192.6" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="197.5" y="181.6" text-anchor="middle">51</text><circle cx="271.2" cy="182.7" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="271.2" y="171.7" text-anchor="middle">52</text><circle cx="345.0" cy="154.0" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="345.0" y="143.0" text-anchor="middle">54.9</text><circle cx="418.8" cy="144.1" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="418.8" y="133.1" text-anchor="middle">55.9</text><circle cx="492.5" cy="114.4" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="492.5" y="103.4" text-anchor="middle">58.9</text><circle cx="566.2" cy="116.3" r="11" fill="none" stroke="#dc2626" stroke-width="2.6"/><circle cx="566.2" cy="116.3" r="5.4" fill="#f59e0b" stroke="#fff" stroke-width="2"/><text class="val mark" x="566.2" y="99.3" text-anchor="middle">58.7</text><circle cx="640.0" cy="68.8" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="640.0" y="57.8" text-anchor="middle">63.5</text><line x1="50" y1="262.0" x2="640" y2="262.0" stroke="var(--line)" stroke-width="1.4"/><text class="unit" x="136" y="18" text-anchor="middle">(u) الكتلة الذرية</text></svg>'},
  GB: {title: 'منحنى نصف القطر الذري لعناصر السلسلة الانتقالية الأولى', svg: '<svg class="cht" viewBox="0 0 660 310" preserveAspectRatio="xMidYMid meet" role="img" aria-label="منحنى نصف القطر الذري لعناصر السلسلة الانتقالية الأولى"><line x1="50" y1="262.0" x2="640" y2="262.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="266.5" text-anchor="end">1.10</text><line x1="50" y1="207.5" x2="640" y2="207.5" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="212.0" text-anchor="end">1.20</text><line x1="50" y1="153.0" x2="640" y2="153.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="157.5" text-anchor="end">1.30</text><line x1="50" y1="98.5" x2="640" y2="98.5" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="103.0" text-anchor="end">1.40</text><line x1="50" y1="44.0" x2="640" y2="44.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="43" y="48.5" text-anchor="end">1.50</text><text class="xlab" x="50.0" y="286" text-anchor="middle">Sc</text><text class="xlab" x="123.8" y="286" text-anchor="middle">Ti</text><text class="xlab" x="197.5" y="286" text-anchor="middle">V</text><text class="xlab mark" x="271.2" y="286" text-anchor="middle">Cr</text><text class="xlab" x="345.0" y="286" text-anchor="middle">Mn</text><text class="xlab" x="418.8" y="286" text-anchor="middle">Fe</text><text class="xlab" x="492.5" y="286" text-anchor="middle">Co</text><text class="xlab" x="566.2" y="286" text-anchor="middle">Ni</text><text class="xlab" x="640.0" y="286" text-anchor="middle">Cu</text><polygon points="50.0,262.0 50.0,76.7 123.8,142.1 197.5,196.6 271.2,223.9 345.0,223.9 418.8,229.3 492.5,229.3 566.2,234.8 640.0,223.9 640.0,262.0" fill="url(#g1)" opacity="0.5"/><polyline points="50.0,76.7 123.8,142.1 197.5,196.6 271.2,223.9 345.0,223.9 418.8,229.3 492.5,229.3 566.2,234.8 640.0,223.9" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="50.0" cy="76.7" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="62.0" y="64.7" text-anchor="start">1.44</text><circle cx="123.8" cy="142.1" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="123.8" y="131.1" text-anchor="middle">1.32</text><circle cx="197.5" cy="196.6" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="197.5" y="185.6" text-anchor="middle">1.22</text><circle cx="271.2" cy="223.9" r="11" fill="none" stroke="#dc2626" stroke-width="2.6"/><circle cx="271.2" cy="223.9" r="5.4" fill="#f59e0b" stroke="#fff" stroke-width="2"/><text class="val mark" x="271.2" y="206.9" text-anchor="middle">1.17</text><circle cx="345.0" cy="223.9" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="345.0" y="212.9" text-anchor="middle">1.17</text><circle cx="418.8" cy="229.3" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="418.8" y="218.3" text-anchor="middle">1.16</text><circle cx="492.5" cy="229.3" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="492.5" y="218.3" text-anchor="middle">1.16</text><circle cx="566.2" cy="234.8" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="566.2" y="223.8" text-anchor="middle">1.15</text><circle cx="640.0" cy="223.9" r="4" fill="#0c4a6e" stroke="#fff" stroke-width="1.6"/><text class="val" x="640.0" y="212.9" text-anchor="middle">1.17</text><path d="M271.2 245.9 Q455.6 267.9 640.0 245.9" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/><text class="val note" x="455.6" y="171.9" text-anchor="middle">يثبت تقريبًا</text><line x1="50" y1="262.0" x2="640" y2="262.0" stroke="var(--line)" stroke-width="1.4"/><text class="unit" x="136" y="18" text-anchor="middle">(Å) نصف القطر الذري</text></svg>'},
  GC: {title: 'منحنى الطاقة لتفاعل قبل وبعد استخدام العامل الحفاز', svg: '<div class="en-wrap"><div class="en-card"><div class="en-chart"><svg class="ench" viewBox="0 0 360 420" role="img" aria-label="منحنى الطاقة لتفاعل قبل وبعد استخدام العامل الحفاز"><style>.en-wrap{--ink:#14213d;--mute:#5b6680;--line:#dfe3ec;--gold:#a67c1e;--a:#c4146c;--b:#0585ad;display:block}.dark .en-wrap{--ink:#f3efe4;--mute:#a7b1c9;--line:#243357;--gold:#e0bd6a;--a:#ff5ca8;--b:#45d0f2}.en-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px}.dark .en-card{background:#0b1220;border-color:#1e293b}.en-chart{max-width:430px;margin:0 auto}.ench{width:100%;height:auto;display:block;font-family:\Cairo\,sans-serif;direction:rtl}.ench text{fill:var(--mute);font-size:11px;font-family:\Cairo\,sans-serif;font-weight:700}.ench .c{fill:none;stroke-width:3;transition:stroke-width .2s}.ench .hit{fill:none;stroke:transparent;stroke-width:20;cursor:pointer;pointer-events:stroke}.ench .en-t{cursor:pointer}.ench .en-t.on .c{stroke-width:7;filter:drop-shadow(0 0 5px currentColor)}.ench .en-mk{fill:none;stroke:var(--gold);stroke-width:2.5;opacity:0;pointer-events:none}.en-mk-top{opacity:0}.ench .hitp{fill:transparent;cursor:pointer}.ench .en-t.on .dot{stroke:#f59e0b;stroke-width:3.4}.en-legend{display:flex;gap:16px;justify-content:center;margin:6px 0 0;font-family:\Cairo\,sans-serif;font-size:12px;font-weight:800;color:var(--mute)}.en-legend b{display:inline-flex;align-items:center;gap:6px;font-weight:800}.en-info{margin:12px 0 0;border-top:3px solid var(--gold);min-height:120px;padding:8px 2px 0}.en-info .en-ti{margin:0;font-family:\Cairo\,sans-serif;font-size:15px;font-weight:900;color:var(--ink)}.en-info .en-v{font-family:\Cairo\,sans-serif;font-size:22px;font-weight:900;color:var(--gold);margin-top:2px}.en-info .en-d{font-family:\Cairo\,sans-serif;font-size:12.5px;font-weight:600;color:var(--mute);line-height:1.8;margin:6px 0 0}.en-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}.en-btn{font-family:\Cairo\,sans-serif;font-weight:700;font-size:12px;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px 6px;cursor:pointer;line-height:1.5}.dark .en-btn{background:#0b1220}.en-btn[aria-pressed="true"]{border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold)}.qfig .en-btns{display:none}@media (max-width:760px){.ench text{font-size:12px}.en-btn{font-size:11.5px}}</style><line x1="36" x2="350" y1="390.0" y2="390.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="394.0" text-anchor="middle">0</text><line x1="36" x2="350" y1="362.0" y2="362.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="366.0" text-anchor="middle">10</text><line x1="36" x2="350" y1="334.0" y2="334.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="338.0" text-anchor="middle">20</text><line x1="36" x2="350" y1="306.0" y2="306.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="310.0" text-anchor="middle">30</text><line x1="36" x2="350" y1="278.0" y2="278.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="282.0" text-anchor="middle">40</text><line x1="36" x2="350" y1="250.0" y2="250.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="254.0" text-anchor="middle">50</text><line x1="36" x2="350" y1="222.0" y2="222.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="226.0" text-anchor="middle">60</text><line x1="36" x2="350" y1="194.0" y2="194.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="198.0" text-anchor="middle">70</text><line x1="36" x2="350" y1="166.0" y2="166.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="170.0" text-anchor="middle">80</text><line x1="36" x2="350" y1="138.0" y2="138.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="142.0" text-anchor="middle">90</text><line x1="36" x2="350" y1="110.0" y2="110.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="114.0" text-anchor="middle">100</text><line x1="36" x2="350" y1="82.0" y2="82.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="86.0" text-anchor="middle">110</text><line x1="36" x2="350" y1="54.0" y2="54.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="58.0" text-anchor="middle">120</text><line x1="36" x2="350" y1="26.0" y2="26.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="30.0" text-anchor="middle">130</text><line x1="36" x2="36" y1="15" y2="390" stroke="var(--ink)" stroke-width="1.6"/><line x1="36" x2="355" y1="390" y2="390" stroke="var(--ink)" stroke-width="1.6"/><text x="195" y="412" text-anchor="middle">اتجاه سير التفاعل من الشمال لليمين</text><line x1="36" x2="350" y1="278.0" y2="278.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="36" x2="350" y1="194.0" y2="194.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="36" x2="350" y1="138.0" y2="138.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="36" x2="350" y1="54.0" y2="54.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="90" x2="320" y1="278.0" y2="278.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5"/><g class="en-t" data-k="x" data-t="مقدار الانخفاض بسبب الحفاز" data-v="120 − 90 = 30" data-d="الحفاز قلل طاقة التنشيط للتفاعلين الطردي والعكسي بنفس المقدار."><path class="c" d="M180 54.0V138.0" stroke="var(--gold)" style="color:var(--gold)"/><path class="hit" d="M180 54.0V138.0"/></g><g class="en-t" data-k="h" data-t="التغير في المحتوى الحراري ΔH" data-v="ΔH = 70 − 40 = +30" data-d="الممتصة − المنطلقة = 80 − 50 = 50 − 20 = +30. الإشارة موجبة يعني التفاعل ماص للحرارة، والحفاز ما بيغيرش ΔH."><path class="c" d="M312 278.0V194.0" stroke="var(--gold)" style="color:var(--gold)"/><path class="hit" d="M312 278.0V194.0"/></g><g class="en-t" data-k="r" data-t="طاقة المتفاعلات" data-v="40" data-d="المحتوى الحراري للمواد المتفاعلة قبل ما التفاعل يبدأ."><path class="c" d="M40 278.0H90" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M40 278.0H90"/></g><g class="en-t" data-k="p" data-t="طاقة النواتج" data-v="70" data-d="المحتوى الحراري للمواد الناتجة بعد انتهاء التفاعل."><path class="c" d="M270 194.0H348" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M270 194.0H348"/></g><g class="en-t" data-k="f" data-t="الطاقة الممتصة بدون حفاز" data-v="120 − 40 = 80" data-d="طاقة تنشيط التفاعل الطردي: الطاقة اللي المتفاعلات لازم تمتصها علشان توصل للقمة."><path class="c" d="M90 278.0C125 278.0 145 54.0 180 54.0" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M90 278.0C125 278.0 145 54.0 180 54.0"/></g><g class="en-t" data-k="b" data-t="الطاقة المنطلقة بدون حفاز" data-v="120 − 70 = 50" data-d="الطاقة المنطلقة من القمة لحد النواتج، وهي طاقة تنشيط التفاعل العكسي."><path class="c" d="M180 54.0C215 54.0 235 194.0 270 194.0" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M180 54.0C215 54.0 235 194.0 270 194.0"/></g><g class="en-t" data-k="cf" data-t="الطاقة الممتصة بالحفاز" data-v="90 − 40 = 50" data-d="طاقة تنشيط التفاعل الطردي في وجود الحفاز."><path class="c" d="M90 278.0C125 278.0 145 138.0 180 138.0" stroke="var(--b)" style="color:var(--b)"/><path class="hit" d="M90 278.0C125 278.0 145 138.0 180 138.0"/></g><g class="en-t" data-k="cb" data-t="الطاقة المنطلقة بالحفاز" data-v="90 − 70 = 20" data-d="طاقة تنشيط التفاعل العكسي في وجود الحفاز."><path class="c" d="M180 138.0C215 138.0 235 194.0 270 194.0" stroke="var(--b)" style="color:var(--b)"/><path class="hit" d="M180 138.0C215 138.0 235 194.0 270 194.0"/></g><g class="en-mk-top" id="enMk"><path class="en-mk" data-mk="x" d="M180.0 138.0V54.0M174.0 138.0h12M174.0 54.0h12M175.0 62.0L180.0 54.0l5 8"/><path class="en-mk" data-mk="h" d="M312.0 278.0V194.0M306.0 278.0h12M306.0 194.0h12M307.0 202.0L312.0 194.0l5 8"/><path class="en-mk" data-mk="r" d="M65.0 390.0V278.0M59.0 390.0h12M59.0 278.0h12M60.0 286.0L65.0 278.0l5 8"/><path class="en-mk" data-mk="p" d="M338.0 390.0V194.0M332.0 390.0h12M332.0 194.0h12M333.0 202.0L338.0 194.0l5 8"/><path class="en-mk" data-mk="f" d="M112.0 278.0V54.0M106.0 278.0h12M106.0 54.0h12M107.0 62.0L112.0 54.0l5 8"/><path class="en-mk" data-mk="b" d="M248.0 194.0V54.0M242.0 194.0h12M242.0 54.0h12M243.0 62.0L248.0 54.0l5 8"/><path class="en-mk" data-mk="cf" d="M135.0 278.0V138.0M129.0 278.0h12M129.0 138.0h12M130.0 146.0L135.0 138.0l5 8"/><path class="en-mk" data-mk="cb" d="M225.0 194.0V138.0M219.0 194.0h12M219.0 138.0h12M220.0 146.0L225.0 138.0l5 8"/></g><text x="105" y="296.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">المتفاعلات</text><text x="300" y="174.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">النواتج</text><text x="332" y="248.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">ΔH</text><text x="180" y="42.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">انخفاض</text></svg><div class="en-legend"><b style="color:var(--a)">━ بدون حفاز</b><b style="color:var(--b)">━ بالحفاز</b></div></div><div class="en-info"><div class="en-ti">اختار جزء من الرسمة</div><div class="en-v"></div><div class="en-d">أو استخدم الأزرار اللي تحت.</div></div><div class="en-btns"><button type="button" class="en-btn" data-k="r" aria-pressed="false">طاقة المتفاعلات</button><button type="button" class="en-btn" data-k="p" aria-pressed="false">طاقة النواتج</button><button type="button" class="en-btn" data-k="f" aria-pressed="false">الطاقة الممتصة بدون حفاز</button><button type="button" class="en-btn" data-k="b" aria-pressed="false">الطاقة المنطلقة بدون حفاز</button><button type="button" class="en-btn" data-k="cf" aria-pressed="false">الطاقة الممتصة بالحفاز</button><button type="button" class="en-btn" data-k="cb" aria-pressed="false">الطاقة المنطلقة بالحفاز</button><button type="button" class="en-btn" data-k="x" aria-pressed="false">مقدار الانخفاض بسبب الحفاز</button><button type="button" class="en-btn" data-k="h" aria-pressed="false">التغير في المحتوى الحراري ΔH</button></div></div></div>'},
  GE: {title: 'عدد إلكترونات 3d المفردة لعناصر السلسلة الانتقالية الأولى', svg: '<div class="en-wrap"><div class="en-card"><div class="en-chart"><style>.en-wrap{--ink:#14213d;--mute:#5b6680;--line:#dfe3ec;--gold:#a67c1e;--a:#c4146c;--b:#0585ad;display:block}.dark .en-wrap{--ink:#f3efe4;--mute:#a7b1c9;--line:#243357;--gold:#e0bd6a;--a:#ff5ca8;--b:#45d0f2}.en-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px}.dark .en-card{background:#0b1220;border-color:#1e293b}.en-chart{max-width:430px;margin:0 auto}.ench{width:100%;height:auto;display:block;font-family:\Cairo\,sans-serif;direction:rtl}.ench text{fill:var(--mute);font-size:11px;font-family:\Cairo\,sans-serif;font-weight:700}.ench .c{fill:none;stroke-width:3;transition:stroke-width .2s}.ench .hit{fill:none;stroke:transparent;stroke-width:20;cursor:pointer;pointer-events:stroke}.ench .en-t{cursor:pointer}.ench .en-t.on .c{stroke-width:7;filter:drop-shadow(0 0 5px currentColor)}.ench .en-mk{fill:none;stroke:var(--gold);stroke-width:2.5;opacity:0;pointer-events:none}.en-mk-top{opacity:0}.ench .hitp{fill:transparent;cursor:pointer}.ench .en-t.on .dot{stroke:#f59e0b;stroke-width:3.4}.en-legend{display:flex;gap:16px;justify-content:center;margin:6px 0 0;font-family:\Cairo\,sans-serif;font-size:12px;font-weight:800;color:var(--mute)}.en-legend b{display:inline-flex;align-items:center;gap:6px;font-weight:800}.en-info{margin:12px 0 0;border-top:3px solid var(--gold);min-height:120px;padding:8px 2px 0}.en-info .en-ti{margin:0;font-family:\Cairo\,sans-serif;font-size:15px;font-weight:900;color:var(--ink)}.en-info .en-v{font-family:\Cairo\,sans-serif;font-size:22px;font-weight:900;color:var(--gold);margin-top:2px}.en-info .en-d{font-family:\Cairo\,sans-serif;font-size:12.5px;font-weight:600;color:var(--mute);line-height:1.8;margin:6px 0 0}.en-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}.en-btn{font-family:\Cairo\,sans-serif;font-weight:700;font-size:12px;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px 6px;cursor:pointer;line-height:1.5}.dark .en-btn{background:#0b1220}.en-btn[aria-pressed="true"]{border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold)}.qfig .en-btns{display:none}@media (max-width:760px){.ench text{font-size:12px}.en-btn{font-size:11.5px}}.en-wrap .hitp{fill:transparent;cursor:pointer}.en-wrap .en-t.on .dot{stroke:#f59e0b;stroke-width:3.4}</style><svg class="cht" viewBox="0 0 660 310" preserveAspectRatio="xMidYMid meet" role="img" aria-label="عدد إلكترونات 3d المفردة لعناصر السلسلة الانتقالية الأولى"><line x1="66" y1="231.6" x2="638" y2="231.6" stroke="var(--line)" stroke-width="1"/><text class="tick" x="58" y="236.1" text-anchor="end">0</text><line x1="66" y1="194.1" x2="638" y2="194.1" stroke="var(--line)" stroke-width="1"/><text class="tick" x="58" y="198.6" text-anchor="end">1</text><line x1="66" y1="156.6" x2="638" y2="156.6" stroke="var(--line)" stroke-width="1"/><text class="tick" x="58" y="161.1" text-anchor="end">2</text><line x1="66" y1="119.0" x2="638" y2="119.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="58" y="123.5" text-anchor="end">3</text><line x1="66" y1="81.5" x2="638" y2="81.5" stroke="var(--line)" stroke-width="1"/><text class="tick" x="58" y="86.0" text-anchor="end">4</text><line x1="66" y1="44.0" x2="638" y2="44.0" stroke="var(--line)" stroke-width="1"/><text class="tick" x="58" y="48.5" text-anchor="end">5</text><text class="xlab" x="66.0" y="282" text-anchor="middle">Sc</text><text class="xlab" x="129.6" y="282" text-anchor="middle">Ti</text><text class="xlab" x="193.1" y="282" text-anchor="middle">V</text><text class="xlab" x="256.7" y="282" text-anchor="middle">Cr</text><text class="xlab" x="320.2" y="282" text-anchor="middle">Mn</text><text class="xlab" x="383.8" y="282" text-anchor="middle">Fe</text><text class="xlab" x="447.3" y="282" text-anchor="middle">Co</text><text class="xlab" x="510.9" y="282" text-anchor="middle">Ni</text><text class="xlab" x="574.4" y="282" text-anchor="middle">Cu</text><text class="xlab" x="638.0" y="282" text-anchor="middle">Zn</text><polygon points="66.0,231.6 66.0,194.1 129.6,156.6 193.1,119.0 256.7,44.0 320.2,44.0 383.8,81.5 447.3,119.0 510.9,156.6 574.4,231.6 638.0,231.6 638.0,231.6" fill="url(#g1)" opacity="0.45"/><polyline points="66.0,194.1 129.6,156.6 193.1,119.0 256.7,44.0 320.2,44.0 383.8,81.5 447.3,119.0 510.9,156.6 574.4,231.6 638.0,231.6" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><g class="en-t" data-k="Sc" data-t="ذرة Sc" data-v="عدد إلكترونات 3d المفردة: 1" data-d="عدد إلكترونات 3d المفردة في ذرة Sc يساوي 1، وتوزيعها 3d¹ 4s²."><circle class="hitp" cx="66.0" cy="194.1" r="17"/><circle class="dot" cx="66.0" cy="194.1" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="66.0" y="182.1" text-anchor="middle">1</text></g><g class="en-t" data-k="Ti" data-t="ذرة Ti" data-v="عدد إلكترونات 3d المفردة: 2" data-d="عدد إلكترونات 3d المفردة في ذرة Ti يساوي 2، وتوزيعها 3d² 4s²."><circle class="hitp" cx="129.6" cy="156.6" r="17"/><circle class="dot" cx="129.6" cy="156.6" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="129.6" y="144.6" text-anchor="middle">2</text></g><g class="en-t" data-k="V" data-t="ذرة V" data-v="عدد إلكترونات 3d المفردة: 3" data-d="عدد إلكترونات 3d المفردة في ذرة V يساوي 3، وتوزيعها 3d³ 4s²."><circle class="hitp" cx="193.1" cy="119.0" r="17"/><circle class="dot" cx="193.1" cy="119.0" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="193.1" y="107.0" text-anchor="middle">3</text></g><g class="en-t" data-k="Cr" data-t="ذرة Cr" data-v="عدد إلكترونات 3d المفردة: 5" data-d="عدد إلكترونات 3d المفردة في ذرة Cr يساوي 5، وتوزيعها 3d⁵ 4s¹."><circle class="hitp" cx="256.7" cy="44.0" r="17"/><circle class="dot" cx="256.7" cy="44.0" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="256.7" y="32.0" text-anchor="middle">5</text></g><g class="en-t" data-k="Mn" data-t="ذرة Mn" data-v="عدد إلكترونات 3d المفردة: 5" data-d="عدد إلكترونات 3d المفردة في ذرة Mn يساوي 5، وتوزيعها 3d⁵ 4s²."><circle class="hitp" cx="320.2" cy="44.0" r="17"/><circle class="dot" cx="320.2" cy="44.0" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="320.2" y="32.0" text-anchor="middle">5</text></g><g class="en-t" data-k="Fe" data-t="ذرة Fe" data-v="عدد إلكترونات 3d المفردة: 4" data-d="عدد إلكترونات 3d المفردة في ذرة Fe يساوي 4، وتوزيعها 3d⁶ 4s²."><circle class="hitp" cx="383.8" cy="81.5" r="17"/><circle class="dot" cx="383.8" cy="81.5" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="383.8" y="69.5" text-anchor="middle">4</text></g><g class="en-t" data-k="Co" data-t="ذرة Co" data-v="عدد إلكترونات 3d المفردة: 3" data-d="عدد إلكترونات 3d المفردة في ذرة Co يساوي 3، وتوزيعها 3d⁷ 4s²."><circle class="hitp" cx="447.3" cy="119.0" r="17"/><circle class="dot" cx="447.3" cy="119.0" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="447.3" y="107.0" text-anchor="middle">3</text></g><g class="en-t" data-k="Ni" data-t="ذرة Ni" data-v="عدد إلكترونات 3d المفردة: 2" data-d="عدد إلكترونات 3d المفردة في ذرة Ni يساوي 2، وتوزيعها 3d⁸ 4s²."><circle class="hitp" cx="510.9" cy="156.6" r="17"/><circle class="dot" cx="510.9" cy="156.6" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="510.9" y="144.6" text-anchor="middle">2</text></g><g class="en-t" data-k="Cu" data-t="ذرة Cu" data-v="عدد إلكترونات 3d المفردة: 0" data-d="عدد إلكترونات 3d المفردة في ذرة Cu يساوي 0، وتوزيعها 3d¹⁰ 4s¹. فكل إلكترونات 3d مزدوجة، والمادة ديامغناطيسية."><circle class="hitp" cx="574.4" cy="231.6" r="17"/><circle class="dot" cx="574.4" cy="231.6" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="574.4" y="219.6" text-anchor="middle">0</text></g><g class="en-t" data-k="Zn" data-t="ذرة Zn" data-v="عدد إلكترونات 3d المفردة: 0" data-d="عدد إلكترونات 3d المفردة في ذرة Zn يساوي 0، وتوزيعها 3d¹⁰ 4s². فكل إلكترونات 3d مزدوجة، والمادة ديامغناطيسية."><circle class="hitp" cx="638.0" cy="231.6" r="17"/><circle class="dot" cx="638.0" cy="231.6" r="5" fill="#0c4a6e" stroke="#fff" stroke-width="2"/><text class="val" x="638.0" y="219.6" text-anchor="middle">0</text></g><line x1="66" y1="256.0" x2="638" y2="256.0" stroke="var(--line)" stroke-width="1.4"/><text class="unit" x="152" y="18" text-anchor="middle" style="font-size:12.5px;direction:rtl;unicode-bidi:isolate">عدد إلكترونات 3d المفردة</text></svg></div><div class="en-info"><div class="en-ti">اختار عنصر من الرسمة</div><div class="en-v"></div><div class="en-d">اضغط على أي نقطة تشوف عدد إلكترونات 3d المفردة عند العنصر ده.</div></div></div></div>'},
  CE1: {title: 'مثال صفيحة الخارصين في محلول كبريتات النحاس', svg: '<div class="en-wrap"><div class="en-card"><div class="en-chart"><style>.cev{width:100%;height:auto;display:block;font-family:Cairo,sans-serif}.cev text{fill:#14213d;font-family:Cairo,sans-serif;font-weight:700}.cev .lbl{fill:#5b6680;font-size:12px;font-weight:800}.cev .ion{font-size:10px;font-weight:800}.cev .en-t{cursor:pointer}.cev .en-t rect.chip{fill:#f1f5f9;stroke:#cbd5e1;stroke-width:1.4}.cev .en-t.on rect.chip{fill:#e0f2fe;stroke:#0369a1;stroke-width:2.2}.cev .en-t text{fill:#475569;font-size:12.5px;font-weight:800}.cev .en-t.on text{fill:#0c4a6e}.cev .en-mk{opacity:0;pointer-events:none;transition:opacity .5s ease}.cev .flow{stroke-dasharray:7 6;animation:cedash 1.1s linear infinite}@keyframes cedash{to{stroke-dashoffset:-26}}.dark .cev text{fill:#e2e8f0}.dark .cev .lbl{fill:#94a3b8}.dark .cev .en-t rect.chip{fill:#0f172a;stroke:#334155}.dark .cev .en-t text{fill:#cbd5e1}.dark .cev .en-t.on rect.chip{fill:#0b2740;stroke:#45d0f2}.dark .cev .en-t.on text{fill:#e0f2fe}</style><svg class="cev" viewBox="22 40 440 332" role="img" aria-label="مثال صفيحة الخارصين في محلول كبريتات النحاس" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc" stop-opacity="0.85"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0.7"/></linearGradient><marker id="eArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#f59e0b"/></marker><marker id="znArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#475569"/></marker></defs><rect x="212" y="72" width="236" height="286" rx="12" fill="none" stroke="#14213d" stroke-width="3.2"/><rect x="216" y="152" width="228" height="202" fill="url(#sol)"/><line x1="216" y1="152" x2="444" y2="152" stroke="#0369a1" stroke-width="2" opacity="0.55"/><rect x="300" y="96" width="52" height="248" rx="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/><text x="326" y="60" text-anchor="middle" class="lbl" style="font-size:13px">صفيحة خارصين</text><line x1="326" y1="66" x2="326" y2="92" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 4"/><text x="112" y="252" text-anchor="middle" direction="rtl" class="lbl" style="font-size:12.5px">محلول كبريتات النحاس</text><line x1="192" y1="248" x2="214" y2="238" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="392" cy="186" r="13.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/><text x="392" y="189" text-anchor="middle" class="ion" direction="ltr" style="fill:#075985">Cu<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="416" cy="236" r="13.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/><text x="416" y="239" text-anchor="middle" class="ion" direction="ltr" style="fill:#075985">Cu<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="386" cy="292" r="13.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/><text x="386" y="295" text-anchor="middle" class="ion" direction="ltr" style="fill:#075985">Cu<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="420" cy="316" r="13.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/><text x="420" y="319" text-anchor="middle" class="ion" direction="ltr" style="fill:#075985">Cu<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="250" cy="200" r="13.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/><text x="250" y="203" text-anchor="middle" class="ion" direction="ltr" style="fill:#075985">Cu<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="238" cy="268" r="13.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/><text x="238" y="271" text-anchor="middle" class="ion" direction="ltr" style="fill:#075985">Cu<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><g class="en-mk" data-mk="s2"><rect x="216" y="152" width="84" height="202" fill="#ffffff" opacity="0.42"/><rect x="352" y="152" width="92" height="202" fill="#ffffff" opacity="0.42"/><circle cx="297" cy="170" r="5.5" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="200" r="5.5" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="297" cy="240" r="5.5" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="270" r="5.5" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="297" cy="310" r="5.5" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="262" cy="232" r="13.5" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/><text x="262" y="235" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="410" cy="272" r="13.5" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/><text x="410" y="275" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><path class="flow" d="M356 200 C 372 196 378 190 384 186" fill="none" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#eArr)"/><path class="flow" d="M356 236 C 372 238 378 236 384 234" fill="none" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#eArr)"/><text x="368" y="172" text-anchor="middle" direction="ltr" style="font-size:11px;fill:#b45309">2e<tspan dy="-6" font-size="70%">−</tspan><tspan dy="6"></tspan></text></g><g class="en-mk" data-mk="s3"><rect x="216" y="152" width="84" height="202" fill="#ffffff" opacity="0.8"/><rect x="352" y="152" width="92" height="202" fill="#ffffff" opacity="0.8"/><rect x="300" y="96" width="9" height="248" fill="#eaf6fd"/><rect x="343" y="96" width="9" height="248" fill="#eaf6fd"/><circle cx="297" cy="150" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="164" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="297" cy="196" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="210" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="297" cy="242" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="256" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="297" cy="288" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="302" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="297" cy="330" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="357" cy="340" r="6" fill="#b45309" stroke="#7c2d12" stroke-width="1"/><circle cx="258" cy="214" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/><text x="258" y="217" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="412" cy="200" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/><text x="412" y="203" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="246" cy="300" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/><text x="246" y="303" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="404" cy="300" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/><text x="404" y="303" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><circle cx="398" cy="340" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/><text x="398" y="343" text-anchor="middle" class="ion" direction="ltr" style="fill:#334155">Zn<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></text><path class="flow" d="M356 170 C 374 166 380 164 384 164" fill="none" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#eArr)"/><path class="flow" d="M356 250 C 374 252 380 254 384 256" fill="none" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#eArr)"/><text x="368" y="142" text-anchor="middle" direction="ltr" style="font-size:11px;fill:#b45309">2e<tspan dy="-6" font-size="70%">−</tspan><tspan dy="6"></tspan></text></g><g class="en-mk" data-mk="s1"></g><g class="en-t" data-k="s1" data-t="المحلول أزرق وصفيحة الخارصين سليمة" data-v="لسه مفيش تغير" data-d="المحلول أزرق اللون، وصفيحة الخارصين مغموسة فيه، وأيونات النحاس ‎Cu²⁺‎ منتشرة في المحلول."></g><g class="en-t" data-k="s2" data-t="النحاس بيترسب والخارصين بيذوب" data-v="التفاعل بدأ" data-d="فلز النحاس بيترسب على سطح الصفيحة، والخارصين بيبدأ يذوب ويطلع في المحلول على هيئة أيونات ‎Zn²⁺‎، ولون المحلول الأزرق بيقل شوية."></g><g class="en-t" data-k="s3" data-t="المحلول بقى عديم اللون" data-v="التفاعل كمل" data-d="لون المحلول الأزرق قل جدًا ويمكن يبقى عديم اللون، وذوبان الخارصين زاد، وطبقة النحاس المترسبة على الصفيحة بقت أكبر."></g></svg></div><div class="en-info"><div class="en-ti">صفيحة الخارصين في محلول كبريتات النحاس</div><div class="en-v">المحلول أزرق</div><div class="en-d">اضغط على أي مرحلة من المراحل اللي تحت تشوف اللي بيحصل في المحلول والصفيحة.</div></div><div class="en-btns"><button type="button" class="en-btn" data-k="s1" aria-pressed="false">قبل</button><button type="button" class="en-btn" data-k="s2" aria-pressed="false">بعد شوية</button><button type="button" class="en-btn" data-k="s3" aria-pressed="false">بعد وقت طويل</button></div></div></div>'},
  GD: {title: 'منحنى الطاقة لتفاعل طارد للحرارة قبل وبعد استخدام العامل الحفاز', svg: '<div class="en-wrap"><div class="en-card"><div class="en-chart"><svg class="ench" viewBox="0 0 360 420" role="img" aria-label="منحنى الطاقة لتفاعل طارد للحرارة قبل وبعد استخدام العامل الحفاز"><style>.en-wrap{--ink:#14213d;--mute:#5b6680;--line:#dfe3ec;--gold:#a67c1e;--a:#c4146c;--b:#0585ad;display:block}.dark .en-wrap{--ink:#f3efe4;--mute:#a7b1c9;--line:#243357;--gold:#e0bd6a;--a:#ff5ca8;--b:#45d0f2}.en-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px}.dark .en-card{background:#0b1220;border-color:#1e293b}.en-chart{max-width:430px;margin:0 auto}.ench{width:100%;height:auto;display:block;font-family:\Cairo\,sans-serif;direction:rtl}.ench text{fill:var(--mute);font-size:11px;font-family:\Cairo\,sans-serif;font-weight:700}.ench .c{fill:none;stroke-width:3;transition:stroke-width .2s}.ench .hit{fill:none;stroke:transparent;stroke-width:20;cursor:pointer;pointer-events:stroke}.ench .en-t{cursor:pointer}.ench .en-t.on .c{stroke-width:7;filter:drop-shadow(0 0 5px currentColor)}.ench .en-mk{fill:none;stroke:var(--gold);stroke-width:2.5;opacity:0;pointer-events:none}.en-mk-top{opacity:0}.ench .hitp{fill:transparent;cursor:pointer}.ench .en-t.on .dot{stroke:#f59e0b;stroke-width:3.4}.en-legend{display:flex;gap:16px;justify-content:center;margin:6px 0 0;font-family:\Cairo\,sans-serif;font-size:12px;font-weight:800;color:var(--mute)}.en-legend b{display:inline-flex;align-items:center;gap:6px;font-weight:800}.en-info{margin:12px 0 0;border-top:3px solid var(--gold);min-height:120px;padding:8px 2px 0}.en-info .en-ti{margin:0;font-family:\Cairo\,sans-serif;font-size:15px;font-weight:900;color:var(--ink)}.en-info .en-v{font-family:\Cairo\,sans-serif;font-size:22px;font-weight:900;color:var(--gold);margin-top:2px}.en-info .en-d{font-family:\Cairo\,sans-serif;font-size:12.5px;font-weight:600;color:var(--mute);line-height:1.8;margin:6px 0 0}.en-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}.en-btn{font-family:\Cairo\,sans-serif;font-weight:700;font-size:12px;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px 6px;cursor:pointer;line-height:1.5}.dark .en-btn{background:#0b1220}.en-btn[aria-pressed="true"]{border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold)}.qfig .en-btns{display:none}@media (max-width:760px){.ench text{font-size:12px}.en-btn{font-size:11.5px}}</style><line x1="36" x2="350" y1="390.0" y2="390.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="394.0" text-anchor="middle">0</text><line x1="36" x2="350" y1="355.0" y2="355.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="359.0" text-anchor="middle">20</text><line x1="36" x2="350" y1="320.0" y2="320.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="324.0" text-anchor="middle">40</text><line x1="36" x2="350" y1="285.0" y2="285.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="289.0" text-anchor="middle">60</text><line x1="36" x2="350" y1="250.0" y2="250.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="254.0" text-anchor="middle">80</text><line x1="36" x2="350" y1="215.0" y2="215.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="219.0" text-anchor="middle">100</text><line x1="36" x2="350" y1="180.0" y2="180.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="184.0" text-anchor="middle">120</text><line x1="36" x2="350" y1="145.0" y2="145.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="149.0" text-anchor="middle">140</text><line x1="36" x2="350" y1="110.0" y2="110.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="114.0" text-anchor="middle">160</text><line x1="36" x2="350" y1="75.0" y2="75.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="79.0" text-anchor="middle">180</text><line x1="36" x2="350" y1="40.0" y2="40.0" stroke="var(--line)" stroke-width="1"/><text x="18" y="44.0" text-anchor="middle">200</text><line x1="36" x2="36" y1="15" y2="390" stroke="var(--ink)" stroke-width="1.6"/><line x1="36" x2="355" y1="390" y2="390" stroke="var(--ink)" stroke-width="1.6"/><text x="195" y="412" text-anchor="middle">اتجاه سير التفاعل من الشمال لليمين</text><line x1="36" x2="350" y1="180.0" y2="180.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="36" x2="350" y1="285.0" y2="285.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="36" x2="350" y1="92.5" y2="92.5" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="36" x2="350" y1="40.0" y2="40.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/><line x1="90" x2="320" y1="180.0" y2="180.0" stroke="var(--mute)" stroke-width="1" stroke-dasharray="3 5"/><g class="en-t" data-k="x" data-t="مقدار الانخفاض بسبب الحفاز" data-v="200 − 170 = 30" data-d="الحفاز قلل طاقة التنشيط للتفاعلين الطردي والعكسي بنفس المقدار."><path class="c" d="M180 40.0V92.5" stroke="var(--gold)" style="color:var(--gold)"/><path class="hit" d="M180 40.0V92.5"/></g><g class="en-t" data-k="h" data-t="التغير في المحتوى الحراري ΔH" data-v="ΔH = 60 − 120 = −60" data-d="الممتصة − المنطلقة = 80 − 140 = 50 − 110 = −60. الإشارة سالبة يعني التفاعل طارد للحرارة، والحفاز ما بيغيرش ΔH."><path class="c" d="M312 180.0V285.0" stroke="var(--gold)" style="color:var(--gold)"/><path class="hit" d="M312 180.0V285.0"/></g><g class="en-t" data-k="r" data-t="طاقة المتفاعلات" data-v="120" data-d="المحتوى الحراري للمواد المتفاعلة قبل ما التفاعل يبدأ."><path class="c" d="M40 180.0H90" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M40 180.0H90"/></g><g class="en-t" data-k="p" data-t="طاقة النواتج" data-v="60" data-d="المحتوى الحراري للمواد الناتجة بعد انتهاء التفاعل."><path class="c" d="M270 285.0H348" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M270 285.0H348"/></g><g class="en-t" data-k="f" data-t="الطاقة الممتصة بدون حفاز" data-v="200 − 120 = 80" data-d="طاقة تنشيط التفاعل الطردي: الطاقة اللي المتفاعلات لازم تمتصها علشان توصل للقمة."><path class="c" d="M90 180.0C125 180.0 145 40.0 180 40.0" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M90 180.0C125 180.0 145 40.0 180 40.0"/></g><g class="en-t" data-k="b" data-t="الطاقة المنطلقة بدون حفاز" data-v="200 − 60 = 140" data-d="الطاقة المنطلقة من القمة لحد النواتج، وهي طاقة تنشيط التفاعل العكسي."><path class="c" d="M180 40.0C215 40.0 235 285.0 270 285.0" stroke="var(--a)" style="color:var(--a)"/><path class="hit" d="M180 40.0C215 40.0 235 285.0 270 285.0"/></g><g class="en-t" data-k="cf" data-t="الطاقة الممتصة بالحفاز" data-v="170 − 120 = 50" data-d="طاقة تنشيط التفاعل الطردي في وجود الحفاز."><path class="c" d="M90 180.0C125 180.0 145 92.5 180 92.5" stroke="var(--b)" style="color:var(--b)"/><path class="hit" d="M90 180.0C125 180.0 145 92.5 180 92.5"/></g><g class="en-t" data-k="cb" data-t="الطاقة المنطلقة بالحفاز" data-v="170 − 60 = 110" data-d="طاقة تنشيط التفاعل العكسي في وجود الحفاز."><path class="c" d="M180 92.5C215 92.5 235 285.0 270 285.0" stroke="var(--b)" style="color:var(--b)"/><path class="hit" d="M180 92.5C215 92.5 235 285.0 270 285.0"/></g><g class="en-mk-top" id="enMk"><path class="en-mk" data-mk="x" d="M180.0 92.5V40.0M174.0 92.5h12M174.0 40.0h12M175.0 48.0L180.0 40.0l5 8"/><path class="en-mk" data-mk="h" d="M312.0 180.0V285.0M306.0 180.0h12M306.0 285.0h12M307.0 293.0L312.0 285.0l5 8"/><path class="en-mk" data-mk="r" d="M65.0 390.0V180.0M59.0 390.0h12M59.0 180.0h12M60.0 188.0L65.0 180.0l5 8"/><path class="en-mk" data-mk="p" d="M338.0 390.0V285.0M332.0 390.0h12M332.0 285.0h12M333.0 293.0L338.0 285.0l5 8"/><path class="en-mk" data-mk="f" d="M112.0 180.0V40.0M106.0 180.0h12M106.0 40.0h12M107.0 48.0L112.0 40.0l5 8"/><path class="en-mk" data-mk="b" d="M248.0 285.0V40.0M242.0 285.0h12M242.0 40.0h12M243.0 48.0L248.0 40.0l5 8"/><path class="en-mk" data-mk="cf" d="M135.0 180.0V92.5M129.0 180.0h12M129.0 92.5h12M130.0 100.5L135.0 92.5l5 8"/><path class="en-mk" data-mk="cb" d="M225.0 285.0V92.5M219.0 285.0h12M219.0 92.5h12M220.0 100.5L225.0 92.5l5 8"/></g><text x="105" y="198.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">المتفاعلات</text><text x="306" y="259.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">النواتج</text><text x="332" y="232.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">ΔH</text><text x="180" y="28.0" text-anchor="middle" style="fill:var(--ink);font-weight:700">انخفاض</text></svg><div class="en-legend"><b style="color:var(--a)">━ بدون حفاز</b><b style="color:var(--b)">━ بالحفاز</b></div></div><div class="en-info"><div class="en-ti">اختار جزء من الرسمة</div><div class="en-v"></div><div class="en-d">أو استخدم الأزرار اللي تحت.</div></div><div class="en-btns"><button type="button" class="en-btn" data-k="r" aria-pressed="false">طاقة المتفاعلات</button><button type="button" class="en-btn" data-k="p" aria-pressed="false">طاقة النواتج</button><button type="button" class="en-btn" data-k="f" aria-pressed="false">الطاقة الممتصة بدون حفاز</button><button type="button" class="en-btn" data-k="b" aria-pressed="false">الطاقة المنطلقة بدون حفاز</button><button type="button" class="en-btn" data-k="cf" aria-pressed="false">الطاقة الممتصة بالحفاز</button><button type="button" class="en-btn" data-k="cb" aria-pressed="false">الطاقة المنطلقة بالحفاز</button><button type="button" class="en-btn" data-k="x" aria-pressed="false">مقدار الانخفاض بسبب الحفاز</button><button type="button" class="en-btn" data-k="h" aria-pressed="false">التغير في المحتوى الحراري ΔH</button></div></div></div>'},
  DG1: {title: 'خلية دانيال', svg: '<svg viewBox="0 0 400 306" role="img" aria-label="خلية دانيال" style="width:100%;height:auto;max-width:420px;display:block;margin:0 auto;direction:rtl"><defs><marker id="dgar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#b8912f"/></marker></defs><style>.dg text{font-family:inherit;font-weight:800;text-anchor:middle;fill:#1d2d50}.dg .sm{font-size:11px}.dg .md{font-size:12.5px}.dg .lg{font-size:13.5px}.dg .ltr{direction:ltr}</style><g class="dg"><rect x="34" y="150" width="126" height="110" fill="#cfe8f7"/><path d="M32 128V246Q32 258 44 258H150Q162 258 162 246V128" fill="none" stroke="#1d2d50" stroke-width="3.5"/><rect x="240" y="150" width="126" height="110" fill="#cfe8f7"/><path d="M238 128V246Q238 258 250 258H356Q368 258 368 246V128" fill="none" stroke="#1d2d50" stroke-width="3.5"/><rect x="86" y="72" width="18" height="150" rx="2" fill="#a9b0b8" stroke="#64748b" stroke-width="1.5"/><rect x="296" y="72" width="18" height="150" rx="2" fill="#b87343" stroke="#64748b" stroke-width="1.5"/><path d="M95 72V36H305V72" fill="none" stroke="#1d2d50" stroke-width="3"/><circle cx="200" cy="36" r="24" fill="#fff" stroke="#1d2d50" stroke-width="3"/><text x="200" y="32" class="md" fill="#b8912f">V</text><text x="200" y="47" class="sm ltr">1.1 V</text><path d="M126 22H176" fill="none" stroke="#b8912f" stroke-width="2.4" marker-end="url(#dgar)"/><text x="150" y="14" class="sm ltr" fill="#b8912f">e<tspan dy="-6" font-size="70%">−</tspan><tspan dy="6"></tspan></text><path d="M97 200V150Q97 132 115 132H285Q303 132 303 150V200" fill="none" stroke="#1d2d50" stroke-width="15"/><path d="M97 200V150Q97 132 115 132H285Q303 132 303 150V200" fill="none" stroke="#f3f0e6" stroke-width="11"/><text x="200" y="120" class="md">قنطرة ملحية</text><text x="60" y="66" class="lg ltr">Zn</text><text x="340" y="66" class="lg ltr">Cu</text><text x="97" y="278" class="md">محلول <tspan class="ltr">ZnSO<tspan dy="5" font-size="72%">4</tspan><tspan dy="-5"></tspan></tspan></text><text x="303" y="278" class="md">محلول <tspan class="ltr">CuSO<tspan dy="5" font-size="72%">4</tspan><tspan dy="-5"></tspan></tspan></text><text x="97" y="296" class="md" fill="#b4433f">أنود (−)</text><text x="303" y="296" class="md" fill="#3d8a5f">كاثود (+)</text></g></svg>'},
  DG2: {title: 'قطب الهيدروجين القياسي', svg: '<svg viewBox="0 0 300 344" role="img" aria-label="قطب الهيدروجين القياسي" style="width:100%;height:auto;max-width:340px;display:block;margin:0 auto;direction:rtl"><defs><marker id="dgar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#b8912f"/></marker></defs><style>.dg text{font-family:inherit;font-weight:800;text-anchor:middle;fill:#1d2d50}.dg .sm{font-size:11px}.dg .md{font-size:12.5px}.dg .lg{font-size:13.5px}.dg .ltr{direction:ltr}</style><g class="dg"><rect x="70" y="196" width="160" height="88" fill="#cfe8f7"/><path d="M68 176V286Q68 296 78 296H222Q232 296 232 286V176" fill="none" stroke="#1d2d50" stroke-width="3.5"/><rect x="138" y="34" width="24" height="150" rx="6" fill="#f8fafc" stroke="#1d2d50" stroke-width="3"/><path d="M150 34V18" fill="none" stroke="#1d2d50" stroke-width="3"/><path d="M150 60V150" fill="none" stroke="#b8912f" stroke-width="2.4" stroke-dasharray="5 4"/><rect x="136" y="150" width="28" height="106" rx="2" fill="#a9b0b8" stroke="#64748b" stroke-width="1.5"/><text x="150" y="205" class="sm">Pt</text><text x="150" y="14" class="md" fill="#b8912f">غاز <tspan class="ltr">H<tspan dy="5" font-size="72%">2</tspan><tspan dy="-5"></tspan></tspan> (1 atm)</text><text x="248" y="70" class="md">أنبوبة زجاجية</text><text x="248" y="120" class="md">صفيحة بلاتين</text><text x="150" y="240" class="md">محلول <tspan class="ltr">HCl</tspan> 1 M</text><text x="150" y="258" class="sm ltr">H<tspan dy="-6" font-size="70%">+</tspan><tspan dy="6"></tspan> , H<tspan dy="5" font-size="72%">2</tspan><tspan dy="-5"></tspan></text><text x="150" y="316" class="lg">قطب الهيدروجين القياسي (SHE)</text><text x="150" y="334" class="md" fill="#0c4a6e">جهده = صفر</text></g></svg>'},
  DG3: {title: 'خلية فلز مجهول مع القطب القياسي', svg: '<svg viewBox="0 0 400 306" role="img" aria-label="خلية فلز مجهول مع القطب القياسي" style="width:100%;height:auto;max-width:420px;display:block;margin:0 auto;direction:rtl"><defs><marker id="dgar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#b8912f"/></marker></defs><style>.dg text{font-family:inherit;font-weight:800;text-anchor:middle;fill:#1d2d50}.dg .sm{font-size:11px}.dg .md{font-size:12.5px}.dg .lg{font-size:13.5px}.dg .ltr{direction:ltr}</style><g class="dg"><rect x="34" y="150" width="126" height="110" fill="#cfe8f7"/><path d="M32 128V246Q32 258 44 258H150Q162 258 162 246V128" fill="none" stroke="#1d2d50" stroke-width="3.5"/><rect x="86" y="72" width="18" height="150" rx="2" fill="#a9b0b8" stroke="#64748b" stroke-width="1.5"/><text x="60" y="66" class="lg ltr">M</text><text x="97" y="278" class="md">محلول <tspan class="ltr">M<tspan dy="-6" font-size="70%">2+</tspan><tspan dy="6"></tspan></tspan></text><text x="97" y="296" class="md" fill="#b4433f">أنود (−)</text><rect x="252" y="150" width="130" height="110" fill="#cfe8f7"/><path d="M250 128V246Q250 258 262 258H372Q384 258 384 246V128" fill="none" stroke="#1d2d50" stroke-width="3.5"/><rect x="309" y="42" width="22" height="132" rx="6" fill="#f8fafc" stroke="#1d2d50" stroke-width="3"/><rect x="306" y="140" width="28" height="86" rx="2" fill="#a9b0b8" stroke="#64748b" stroke-width="1.5"/><text x="320" y="184" class="sm">Pt</text><text x="320" y="30" class="sm" fill="#b8912f">غاز <tspan class="ltr">H<tspan dy="5" font-size="72%">2</tspan><tspan dy="-5"></tspan></tspan> (1 atm)</text><text x="317" y="278" class="md">محلول <tspan class="ltr">HCl</tspan> 1 M</text><text x="317" y="296" class="md" fill="#3d8a5f">كاثود (+)</text><path d="M95 72V36H320V42" fill="none" stroke="#1d2d50" stroke-width="3"/><circle cx="207" cy="36" r="24" fill="#fff" stroke="#1d2d50" stroke-width="3"/><text x="207" y="32" class="md" fill="#b8912f">V</text><text x="207" y="47" class="sm ltr">E_cell</text><path d="M134 22H184" fill="none" stroke="#b8912f" stroke-width="2.4" marker-end="url(#dgar)"/><text x="159" y="14" class="sm ltr" fill="#b8912f">e<tspan dy="-6" font-size="70%">−</tspan><tspan dy="6"></tspan></text><text x="317" y="118" class="md">القطب القياسي</text></g></svg>'}
};
window.chemGraphSvg = function (id) { var g = window.CHEM_GRAPHS[id]; return g ? g.svg : ''; };

window.chemAnim = function (host) {
  var svgs = host.querySelectorAll('.dn-svg[data-anim]'), i;
  for (i = 0; i < svgs.length; i++) { init(svgs[i]); }
  function init(svg) {
    if (svg.getAttribute('data-done') === '1') return;
    svg.setAttribute('data-done', '1');
    var info = svg.parentNode.querySelector('.dn-info');
    if (info) info.textContent = 'المس أي جزء في الرسمة يوضّح اسمه';
    var kind = svg.getAttribute('data-anim');
    var NS = 'http://www.w3.org/2000/svg';
    var C = {navy:'#1d2d50', gold:'#b8912f', ox:'#b4433f', red:'#3d8a5f', sol:'#cfe8f7', metal:'#a9b0b8', copper:'#b87343', blue:'#0369a1', line:'#64748b'};
    function el(tag, attr, parent, txt) {
      var e = document.createElementNS(NS, tag), k;
      for (k in attr) { if (attr.hasOwnProperty(k)) e.setAttribute(k, attr[k]); }
      if (txt !== undefined) { if (/[\u2070\u00b9\u00b2\u00b3\u2074-\u2079\u207a\u207b\u2080-\u2089]/.test(txt)) e.innerHTML = chemSvgRich(txt); else e.textContent = txt; }
      (parent || svg).appendChild(e); return e;
    }
    function label(x, y, t, fill, p, size) {
      var e = el('text', {x:x, y:y, fill:(fill || C.navy)}, p, t);
      if (size) e.setAttribute('style', 'font-size:' + size + 'px');
      return e;
    }
    function showTip(name, ev) {
      var wrap = svg.parentNode;
      var tip = wrap.querySelector('.anim-tip');
      if (!tip) { tip = document.createElement('div'); tip.className = 'anim-tip'; wrap.appendChild(tip); }
      tip.innerHTML = chemHtmlRich(name);
      var r = wrap.getBoundingClientRect();
      var x = (ev && ev.clientX) ? ev.clientX - r.left : r.width / 2;
      var y = (ev && ev.clientY) ? ev.clientY - r.top : 34;
      x = Math.max(70, Math.min(x, r.width - 70));
      tip.style.left = x + 'px';
      tip.style.top = Math.max(8, y - 10) + 'px';
      tip.classList.add('show');
      if (tip._t) clearTimeout(tip._t);
      tip._t = setTimeout(function () { tip.classList.remove('show'); }, 2400);
    }
    function part(name) {
      var g = el('g', {'class':'part'});
      g.onclick = g.onfocus = function (ev) {
        var all = svg.querySelectorAll('.part'), j;
        for (j = 0; j < all.length; j++) all[j].classList.remove('on');
        g.classList.add('on'); showTip(name, ev);
      };
      return g;
    }
    function marker(id, fill) {
      var defs = svg.querySelector('defs') || el('defs', {});
      var m = el('marker', {id:id, viewBox:'0 0 10 10', refX:'8', refY:'5', markerWidth:'5', markerHeight:'5', orient:'auto-start-reverse'}, defs);
      el('path', {d:'M0 0 L10 5 L0 10 z', fill:fill}, m);
    }

    /* ================= زرار التشغيل: حركة واحدة وتقف ================= */
    function run(step, dur) {
      var wrap = svg.parentNode;
      var btn = wrap.querySelector('.anim-play');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'anim-play';
        wrap.insertBefore(btn, svg);
      }
      var running = false, t0 = 0;
      function frame(ms) {
        if (!document.body.contains(svg)) { running = false; return; }
        if (!t0) t0 = ms;
        var p = Math.min(1, (ms - t0) / dur);
        step(p);
        if (p < 1) { requestAnimationFrame(frame); }
        else { running = false; btn.textContent = 'أعد من الأول'; btn.setAttribute('data-again', '1'); }
      }
      btn.onclick = function () {
        if (running) return;
        step(0);
        running = true; t0 = 0;
        btn.textContent = 'شغّل'; btn.removeAttribute('data-again');
        requestAnimationFrame(frame);
      };
      step(0);
      btn.textContent = 'شغّل'; btn.removeAttribute('data-again');
    }

    /* ================= ١) انتقال الإلكترونات ================= */
    if (kind === 'transfer') {
      marker('ax', C.gold);
      label(210, 34, 'انتقال الإلكترونات من مادة لمادة', C.line, null, '12.5px');
      var a = part('المادة اللي بتفقد الإلكترونين — بتتأكسد');
      el('circle', {cx:95, cy:120, r:44, fill:'#f8fafc', stroke:C.ox, 'stroke-width':3.4}, a);
      label(95, 128, 'Zn', C.navy, a, '20px');
      var b = part('المادة اللي بتاخد الإلكترونين — بتتختزل');
      el('circle', {cx:325, cy:120, r:44, fill:'#e0f2fe', stroke:C.blue, 'stroke-width':3.4}, b);
      var cul = label(325, 128, 'Cu²⁺', C.blue, b, '19px'); cul.setAttribute('direction', 'ltr');
      var a0 = label(95, 190, 'الشحنة: 0', C.ox, null, '13px');
      var a2 = label(95, 190, 'الشحنة: \u200e+2\u200e', C.ox, null, '13px');
      var b0 = label(325, 190, 'الشحنة: \u200e+2\u200e', C.red, null, '13px');
      var b2 = label(325, 190, 'الشحنة: 0', C.red, null, '13px');
      label(95, 224, 'بتفقد إلكترونين ← أكسدة', C.ox, null, '12.5px');
      label(325, 224, 'بتاخد الإلكترونين ← اختزال', C.red, null, '12.5px');
      var track = el('path', {d:'M141 100 Q210 62 279 100', fill:'none', stroke:'#e2e8f0', 'stroke-width':2});
      var ar = part('اتجاه انتقال الإلكترونات');
      el('path', {d:'M141 100 Q210 62 279 100', fill:'none', stroke:C.gold, 'stroke-width':2.6, 'marker-end':'url(#ax)'}, ar);
      var elx = [], j;
      for (j = 0; j < 2; j++) {
        var g = el('g', {'pointer-events':'none'});
        el('circle', {r:10, fill:C.gold}, g);
        el('text', {y:3.5, fill:'#fff', style:'font-size:9px', 'text-anchor':'middle', direction:'ltr'}, g, 'e⁻');
        elx.push({g:g, off:j * 0.16, len:track.getTotalLength()});
      }
      var L = track.getTotalLength();
      run(function (p) {
        var on = p >= 0.84 ? '1' : '0';
        a2.setAttribute('opacity', on); b2.setAttribute('opacity', on);
        a0.setAttribute('opacity', on === '1' ? '0' : '1');
        b0.setAttribute('opacity', on === '1' ? '0' : '1');
        for (var q = 0; q < elx.length; q++) {
          var st = elx[q].off, en = 0.66 + elx[q].off;
          var f = Math.max(0, Math.min(1, (p - st) / (en - st)));
          var pos = track.getPointAtLength(f * L);
          elx[q].g.setAttribute('transform', 'translate(' + pos.x + ' ' + pos.y + ')');
          elx[q].g.setAttribute('opacity', (p < st || p > en) ? '0' : '1');
        }
      }, 4200);
      return;
    }

    /* ================= ٢) صفوف الشحنة ================= */
    if (kind === 'arrows') {
      var rows = [['0','+','أكسدة',C.ox,'من 0 إلى + : الشحنة زادت — أكسدة'],
                  ['+','0','اختزال',C.red,'من + إلى 0 : الشحنة قلت — اختزال'],
                  ['−','0','أكسدة',C.ox,'من − إلى 0 : الشحنة زادت — أكسدة'],
                  ['−','+','أكسدة',C.ox,'من − إلى + : الشحنة زادت — أكسدة'],
                  ['0','−','اختزال',C.red,'من 0 إلى − : الشحنة قلت — اختزال']];
      marker('arx', C.ox); marker('arb', C.red);
      var items = [], y, i2;
      for (i2 = 0; i2 < rows.length; i2++) {
        y = 42 + i2 * 56;
        var r = rows[i2];
        var gp = part(r[4]);
        label(388, y + 5, r[0], C.navy, gp, '16px');
        label(152, y + 5, r[1], C.navy, gp, '16px');
        var pth = el('path', {d:'M352 ' + (y - 6) + ' L188 ' + (y - 6), fill:'none', stroke:r[3], 'stroke-width':3.2, 'marker-end':'url(#' + (r[3] === C.ox ? 'arx' : 'arb') + ')'}, gp);
        var len = pth.getTotalLength();
        pth.setAttribute('stroke-dasharray', len); pth.setAttribute('stroke-dashoffset', len);
        var tag = el('g', {opacity:'0'}, gp);
        el('rect', {x:24, y:y - 20, width:112, height:30, rx:10, fill:r[3], opacity:'0.13'}, tag);
        label(80, y + 1, r[2], r[3], tag, '13px');
        items.push({pth:pth, tag:tag, len:len});
      }
      run(function (p) {
        for (var i3 = 0; i3 < items.length; i3++) {
          var s0 = i3 * 0.145, e0 = s0 + 0.13;
          var q = Math.max(0, Math.min(1, (p - s0) / (e0 - s0)));
          items[i3].pth.setAttribute('stroke-dashoffset', (items[i3].len * (1 - q)).toFixed(1));
          items[i3].tag.setAttribute('opacity', q >= 1 ? '1' : '0');
        }
      }, 6200);
      return;
    }

    /* ================= ٣) صفيحة الخارصين ================= */
    if (kind === 'zinc') {
      var bk = part('كأس به محلول كبريتات النحاس الأزرق');
      el('rect', {x:80, y:130, width:240, height:250, rx:12, fill:'none', stroke:C.navy, 'stroke-width':4}, bk);
      el('rect', {x:84, y:175, width:232, height:201, fill:'#f7fbff'}, bk);
      var blue = el('rect', {x:84, y:175, width:232, height:201, fill:'#38bdf8', opacity:'0.9', 'pointer-events':'none'});
      var plateG = part('صفيحة الخارصين — بتدوب في المحلول');
      var plate = el('rect', {x:180, y:96, width:32, height:274, rx:3, fill:C.metal, stroke:C.line, 'stroke-width':2}, plateG);
      var depG = part('النحاس المترسب على الصفيحة');
      var dep1 = el('rect', {x:176, y:370, width:5, height:0, fill:C.copper}, depG);
      var dep2 = el('rect', {x:212, y:370, width:5, height:0, fill:C.copper}, depG);
      label(196, 86, 'صفيحة خارصين', C.navy, null, '13px');
      label(200, 404, 'محلول كبريتات النحاس', C.line, null, '12.5px');
      /* مفتاح الألوان: الخارصين رمادي فضي والنحاس بني */
      var lg = part('مفتاح الألوان: الخارصين رمادي فضي، والنحاس بني');
      el('circle', {cx:374, cy:24, r:7, fill:'#a9b0b8'}, lg);
      var lz = label(360, 28, 'Zn<sup>2+</sup>', C.navy, lg, '11.5px'); lz.setAttribute('text-anchor', 'end'); lz.setAttribute('direction', 'ltr');
      el('circle', {cx:374, cy:46, r:7, fill:C.copper}, lg);
      var lc = label(360, 50, 'Cu<sup>2+</sup>', C.navy, lg, '11.5px'); lc.setAttribute('text-anchor', 'end'); lc.setAttribute('direction', 'ltr');
      var ionG = part('أيونات في المحلول');
      var mvs = [];
      function ion(path, text, fill, n, sp, r, tc, cu) {
        var pth = el('path', {d:path, fill:'none', stroke:'none'}, ionG);
        var len = pth.getTotalLength(), i4;
        for (i4 = 0; i4 < n; i4++) {
          var g = el('g', {'pointer-events':'none'}, ionG);
          el('circle', {r:r, fill:fill}, g);
          el('text', {y:3.2, fill:(tc || '#fff'), style:'font-size:8px', 'text-anchor':'middle', direction:'ltr'}, g, text);
          mvs.push({g:g, path:pth, len:len, off:i4 / n, sp:sp, cu:!!cu});
        }
      }
      ion('M168 250 Q120 236 96 262', 'Zn²⁺', '#a9b0b8', 3, 0.22, 10, '#1d2d50');
      ion('M224 300 Q268 286 296 312', 'Zn²⁺', '#a9b0b8', 3, 0.22, 10, '#1d2d50');
      ion('M300 200 Q250 190 226 214', 'Cu²⁺', C.copper, 3, 0.22, 10, '#fff', 1);
      ion('M96 330 Q150 322 176 336', 'Cu²⁺', C.copper, 2, 0.18, 10, '#fff', 1);
      run(function (p) {
        var k = p;
        blue.setAttribute('opacity', (0.9 - 0.86 * k).toFixed(2));
        var pw = 32 - 22 * k, px = 196 - pw / 2;
        plate.setAttribute('width', pw.toFixed(1));
        plate.setAttribute('x', px.toFixed(1));
        var depW = 5 + 4 * k;
        dep1.setAttribute('width', depW.toFixed(1));
        dep2.setAttribute('width', depW.toFixed(1));
        dep1.setAttribute('height', (196 * k).toFixed(1)); dep1.setAttribute('y', (370 - 196 * k).toFixed(1));
        dep2.setAttribute('height', (196 * k).toFixed(1)); dep2.setAttribute('y', (370 - 196 * k).toFixed(1));
        dep1.setAttribute('x', (px - depW + 1).toFixed(1));
        dep2.setAttribute('x', (px + pw - 1).toFixed(1));
        for (var q = 0; q < mvs.length; q++) {
          var m = mvs[q], f = (m.off + p * 1.1) % 1, pt = m.path.getPointAtLength(f * m.len);
          m.g.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
          var op = Math.min(1, f * 8, (1 - f) * 8);
          if (m.cu) op = op * (1 - 0.88 * k);
          m.g.setAttribute('opacity', op.toFixed(2));
        }
      }, 9000);
      return;
    }
  }
};

window.chemDaniel = function (host) {
  var svgs = host.querySelectorAll('.dn-svg'), n;
  for (n = 0; n < svgs.length; n++) { one(svgs[n]); }
  function one(s) {
  var wrap = s.parentNode;
  var mode = (wrap.getAttribute('data-bridge') || 'bridge');
  var info = wrap.querySelector('.dn-info'); if (!info) return;
  if (s.getAttribute('data-done') === '1') return;
  s.setAttribute('data-done', '1');
  var showRoles = !(wrap && wrap.getAttribute('data-roles') === '0');
  var NS = 'http://www.w3.org/2000/svg';
  var CFG = {
    colors: {navy:'#1d2d50',sol:'#cfe8f7',gold:'#b8912f',metal:'#a9b0b8',ox:'#b4433f',red:'#3d8a5f',copper:'#b87343'},
    speed: {electron:35, ion:18, cycle:24},
    showRoles: showRoles,
    text: {
      title:'خلية دانيال', volt:'1.10 V', zn:'خارصين Zn', cu:'نحاس Cu',
      znSol:'محلول \u200eZnSO\u2084\u200e', cuSol:'محلول \u200eCuSO\u2084\u200e', bridge:'قنطرة ملحية \u200eK\u2082SO\u2084\u200e',
      anode:'الأنود (−): أكسدة', cathode:'الكاثود (+): اختزال',
      eq1:'Zn → Zn²⁺ + 2e⁻', eq2:'Cu²⁺ + 2e⁻ → Cu',
      legend:['إلكترون','كاتيون \u200eK\u207a\u200e','أنيون \u200eSO\u2084\u00b2\u207b\u200e'],
      hint:'المس أي جزء في الرسمة يوضّح اسمه'
    },
    names: {zn:'لوح من الخارصين', cu:'لوح من النحاس', volt:'فولتميتر: يقيس فرق الجهد',
      wire:'سلك معدني خارجي', bridge:'أنبوبة على شكل حرف U بها محلول إلكتروليتي',
      left:'كأس به محلول كبريتات الخارصين', right:'كأس به محلول كبريتات النحاس II'}
  };
  var C = CFG.colors, T = CFG.text;
  info.textContent = T.hint;
  function el(tag, attr, parent, txt) {
    var e = document.createElementNS(NS, tag), k;
    for (k in attr) { if (attr.hasOwnProperty(k)) e.setAttribute(k, attr[k]); }
    if (txt !== undefined) { if (/[\u2070\u00b9\u00b2\u00b3\u2074-\u2079\u207a\u207b\u2080-\u2089]/.test(txt)) e.innerHTML = chemSvgRich(txt); else e.textContent = txt; }
    (parent || s).appendChild(e); return e;
  }
  function label(x, y, t, fill, p) { return el('text', {x:x, y:y, fill:(fill || C.navy)}, p, t); }
  function showTip(name, ev) {
    var tip = wrap.querySelector('.anim-tip');
    if (!tip) { tip = document.createElement('div'); tip.className = 'anim-tip'; wrap.appendChild(tip); }
    tip.innerHTML = chemHtmlRich(name);
    var r = wrap.getBoundingClientRect();
    var x = (ev && ev.clientX) ? ev.clientX - r.left : r.width / 2;
    var y = (ev && ev.clientY) ? ev.clientY - r.top : 34;
    x = Math.max(70, Math.min(x, r.width - 70));
    tip.style.left = x + 'px';
    tip.style.top = Math.max(8, y - 10) + 'px';
    tip.classList.add('show');
    if (tip._t) clearTimeout(tip._t);
    tip._t = setTimeout(function () { tip.classList.remove('show'); }, 2400);
  }
  function run(step, dur) {
    var btn = wrap.querySelector('.anim-play');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'anim-play';
      wrap.insertBefore(btn, wrap.firstChild);
    }
    var running = false, t0 = 0;
    function frame(ms) {
      if (!document.body.contains(s)) { running = false; return; }
      if (!t0) t0 = ms;
      var p = Math.min(1, (ms - t0) / dur);
      step(p);
      if (p < 1) { requestAnimationFrame(frame); }
      else { running = false; btn.textContent = 'أعد من الأول'; btn.setAttribute('data-again', '1'); }
    }
    btn.onclick = function () {
      if (running) return;
      step(0);
      running = true; t0 = 0;
      btn.textContent = 'شغّل'; btn.removeAttribute('data-again');
      requestAnimationFrame(frame);
    };
    step(0);
    btn.textContent = 'شغّل'; btn.removeAttribute('data-again');
  }
  function part(key) {
    var g = el('g', {'class':'part', tabindex:'0'});
    g.onclick = g.onfocus = function (ev) {
      var all = wrap.querySelectorAll('.part'), i;
      for (i = 0; i < all.length; i++) all[i].classList.remove('on');
      g.classList.add('on'); showTip(CFG.names[key], ev);
    };
    return g;
  }
  if (mode === 'bridge') {
    [['left',30],['right',230]].forEach(function (pair) {
      var k = pair[0], x = pair[1], g = part(k);
      el('rect', {x:x+2, y:225, width:136, height:153, fill:C.sol}, g);
      el('path', {d:'M'+x+' 195V368Q'+x+' 380 '+(x+12)+' 380H'+(x+128)+'Q'+(x+140)+' 380 '+(x+140)+' 368V195', fill:'none', stroke:C.navy, 'stroke-width':4}, g);
    });
  } else {
    el('rect', {x:32, y:225, width:166, height:153, fill:'#f8fcff'}, part('left'));
    el('rect', {x:202, y:225, width:166, height:153, fill:C.sol}, part('right'));
    el('path', {d:'M30 195V368Q30 380 42 380H358Q370 380 370 368V195', fill:'none', stroke:C.navy, 'stroke-width':4}, part('كأس واحد به المحلولين، مقسوم بحاجز مسامي'));
  }
  function plate(key, x, fill) {
    var g = part(key);
    return el('rect', {x:x-13, y:130, width:26, height:220, rx:3, fill:fill, stroke:C.navy, 'stroke-width':2}, g);
  }
  var zn = plate('zn', 70, C.metal);
  var deposit = el('rect', {y:228, height:122, rx:5, fill:C.copper, 'pointer-events':'none'});
  var cu = plate('cu', 330, C.copper); s.appendChild(deposit);
  if (mode === 'bridge') {
    var bg = part('bridge');
    var U = 'M140 320V188Q140 162 168 162H232Q260 162 260 188V320';
    el('path', {d:U, fill:'none', stroke:C.navy, 'stroke-width':32}, bg);
    el('path', {d:U, fill:'none', stroke:'#f3f0e6', 'stroke-width':27}, bg);
    [140,260].forEach(function (x) { el('rect', {x:x-14, y:312, width:28, height:11, rx:5, fill:'#ddd6c3', stroke:C.navy}, bg); });
  } else {
    var bg = part('حاجز به مسام دقيقة تسمح بمرور الأيونات');
    el('rect', {x:192, y:205, width:16, height:174, fill:'#e9e2cf', stroke:C.navy, 'stroke-width':2}, bg);
    var dyy;
    for (dyy = 214; dyy < 375; dyy += 11) { el('circle', {cx:(dyy % 2 ? 197 : 203), cy:dyy, r:2.2, fill:C.navy}, bg); }
  }
  var wire = el('path', {d:'M70 130V55H330V130', fill:'none', stroke:C.navy, 'stroke-width':3}, part('wire'));
  var v = part('volt');
  el('circle', {cx:200, cy:55, r:33, fill:'#fff', stroke:C.navy, 'stroke-width':4}, v);
  label(200, 49, 'V', C.gold, v); label(200, 70, T.volt, C.navy, v).setAttribute('direction', 'ltr');
  el('path', {d:'M100 38H145M137 32L147 38L137 44', fill:'none', stroke:C.gold, 'stroke-width':3});
  label(122, 27, 'e⁻', C.gold);
  label(36, 118, T.zn); label(364, 118, T.cu);
  if (mode === 'bridge') {
    label(200, 124, T.bridge);
  } else {
    label(200, 186, 'حاجز مسامي');
    var mdefs = s.querySelector('defs') || el('defs', {});
    [['bC', C.gold], ['bA', '#267f99']].forEach(function (mk) {
      var m = el('marker', {id:mk[0], viewBox:'0 0 10 10', refX:'8', refY:'5', markerWidth:'5', markerHeight:'5', orient:'auto-start-reverse'}, mdefs);
      el('path', {d:'M0 0 L10 5 L0 10 z', fill:mk[1]}, m);
    });

  }
  label(100, 400, T.znSol); label(300, 400, T.cuSol);
  if (CFG.showRoles) {
    label(100, 422, T.anode, C.ox); label(300, 422, T.cathode, C.red);
    label(100, 443, T.eq1, C.ox).setAttribute('direction', 'ltr');
    label(300, 443, T.eq2, C.red).setAttribute('direction', 'ltr');
  }
  var lgText = (mode === 'bridge') ? T.legend : ['إلكترون', 'كاتيون \u200eZn²⁺\u200e', 'أنيون \u200eSO₄²⁻\u200e'];
  var lgRows = (mode === 'bridge') ? [[C.gold,330],['#7a4fa3',220],['#267f99',100]] : [[C.gold,330],['#7a4fa3',220],['#267f99',100]];
  lgRows.forEach(function (row, i) {
    el('circle', {cx:row[1]+45, cy:478, r:6, fill:row[0]});
    label(row[1]-5, 483, lgText[i]);
  });
  function guide(d) { return el('path', {d:d, fill:'none', stroke:'none'}); }
  var movers = [];
  function flow(path, n, speed, fill, text, r) {
    for (var i = 0; i < n; i++) {
      var g = el('g', {'pointer-events':'none'});
      el('circle', {r:r, fill:fill}, g);
      el('text', {y:3, fill:'#fff', direction:'ltr', style:'font-size:8px'}, g, text);
      movers.push({g:g, path:path, speed:speed, off:i/n, len:path.getTotalLength()});
    }
  }
  flow(wire, 7, CFG.speed.electron, C.gold, 'e⁻', 8);
  if (mode === 'bridge') {
    flow(guide('M134 318V188Q134 156 168 156H232Q266 156 266 188V318'), 5, CFG.speed.ion, '#7a4fa3', 'K⁺', 6.5);
    flow(guide('M254 318V188Q254 168 232 168H168Q146 168 146 188V318'), 4, CFG.speed.ion, '#267f99', '2−', 6.5);
  } else {
    flow(guide('M130 320H270'), 3, CFG.speed.ion, '#7a4fa3', '\u200eZn²⁺\u200e', 11);
    flow(guide('M270 352H130'), 3, CFG.speed.ion, '#267f99', '\u200e²⁻\u200e', 9);
  }
  flow(guide('M83 260Q105 250 122 285'), 2, 8, C.ox, 'Zn²⁺', 11);
  flow(guide('M278 300Q300 265 317 270'), 2, 8, C.red, 'Cu²⁺', 11);
  function step(p) {
    var t = p * 14;
    movers.forEach(function (m) {
      var f = (m.off + t * m.speed / m.len) % 1, pt = m.path.getPointAtLength(f * m.len);
      m.g.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
      m.g.setAttribute('opacity', Math.min(1, f * 10, (1 - f) * 10));
    });
    var k = p;
    zn.setAttribute('width', 26 - 8 * k); zn.setAttribute('x', 57 + 4 * k);
    deposit.setAttribute('x', 317 - 7 * k); deposit.setAttribute('width', 26 + 14 * k);
  }
  run(step, 14000);
  }
};

/* رسمة الأكسدة والاختزال التفاعلية (مثال الحديد مع كبريتات النحاس) */
window.chemRx = function (key, node) {
  var box = node.closest ? node.closest('.rx-fig') : null;
  if (!box) return;
  var parts = box.querySelectorAll('.rx-part');
  for (var i = 0; i < parts.length; i++) { parts[i].classList.remove('on'); }
  var g = node.closest('.rx-part'); if (g) g.classList.add('on');
  var t = box.querySelector('.rx-info');
  var src = box.querySelector('.rx-data [data-k="' + key + '"]');
  if (t && src) { t.textContent = src.getAttribute('data-v'); }
};
