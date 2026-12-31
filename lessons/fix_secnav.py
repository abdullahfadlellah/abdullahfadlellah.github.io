import re, glob, html

CSS = """
<style id="secnav-fix">
.secnav{position:relative}
.secnav .row{overflow-x:auto;overflow-y:hidden;scroll-behavior:smooth;scrollbar-width:none;-ms-overflow-style:none;padding-inline:16px;scroll-padding-inline:16px;display:flex;align-items:center;gap:.5rem}
.secnav .row::-webkit-scrollbar{display:none;height:0}
.secnav .row>a{flex:0 0 auto;white-space:nowrap}
.secnav.fade-r .row{-webkit-mask-image:linear-gradient(to left,transparent 0,#000 28px,#000 100%);mask-image:linear-gradient(to left,transparent 0,#000 28px,#000 100%)}
.secnav.fade-l .row{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 100%);mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 100%)}
.secnav.fade-l.fade-r .row{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%)}
</style>
"""

JS = """
<script id="secnav-behaviour">
(function(){
  var nav = document.querySelector('.secnav');
  if (!nav) return;
  var row = nav.querySelector('.row');
  if (!row) return;
  var chips = [].slice.call(row.querySelectorAll('a[href^="#"]'));
  if (!chips.length) return;

  function fades(){
    var max = row.scrollWidth - row.clientWidth;
    var pos = Math.abs(row.scrollLeft);
    nav.classList.toggle('fade-r', max > 2 && pos > 4);
    nav.classList.toggle('fade-l', max > 2 && pos < max - 4);
  }
  row.addEventListener('scroll', fades, {passive:true});
  window.addEventListener('resize', fades);

  function centre(chip){
    if (!chip) return;
    var r = chip.getBoundingClientRect(), rr = row.getBoundingClientRect();
    if (r.left < rr.left + 8 || r.right > rr.right - 8){
      var delta = (r.left + r.width/2) - (rr.left + rr.width/2);
      row.scrollLeft = row.scrollLeft + delta;
    }
  }

  var secs = chips.map(function(a){
    var id = a.getAttribute('href').slice(1);
    return document.getElementById(id);
  });
  var active = -1;
  function mark(i){
    if (i === active || i < 0 || !chips[i]) return;
    active = i;
    chips.forEach(function(c, k){ c.classList.toggle('active', k === i); c.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    centre(chips[i]);
  }
  function onScroll(){
    var best = 0, y = 140;
    for (var i = 0; i < secs.length; i++){
      var s = secs[i];
      if (s && s.getBoundingClientRect().top <= y) best = i;
    }
    mark(best);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  chips.forEach(function(c, i){ c.addEventListener('click', function(){ setTimeout(function(){ centre(chips[i]); }, 60); }); });

  function init(){ row.scrollLeft = 0; fades(); onScroll(); }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
  setTimeout(function(){ fades(); onScroll(); }, 400);
})();
</script>
"""

def plain(fragment):
    fragment = re.sub(r'<span class="ico">.*?</span>', '', fragment, flags=re.S)
    fragment = re.sub(r'<[^>]+>', '', fragment)
    return html.unescape(fragment).strip()

changed = []
for path in sorted(glob.glob('lesson-*.html')):
    if path.startswith('lesson-1-b') or path.startswith('lesson.tpl') or path.startswith('_'):
        continue
    src = open(path, encoding='utf-8').read()
    orig = src
    m = re.search(r'(<div class="row" id="secnavRow">)(.*?)(</div>)', src, flags=re.S)
    if not m:
        continue
    block = m.group(2)
    # map section id -> its first h2 text
    titles = {}
    for sm in re.finditer(r'<section id="([^"]+)"', src):
        tail = src[sm.end():]
        hm = re.search(r'<h2[^>]*>(.*?)</h2>', tail, flags=re.S)
        if hm:
            titles[sm.group(1)] = plain(hm.group(1))
    def fix_anchor(am):
        aid, label = am.group(1), am.group(2)
        t = titles.get(aid)
        if not t:
            return am.group(0)
        if t.startswith(label) and len(label) < len(t):
            nxt = t[len(label)]
            if not nxt.isspace():          # cut mid-word -> restore full title
                return '<a href="#%s">%s</a>' % (aid, t)
        return am.group(0)
    newblock = re.sub(r'<a href="#([^"]+)">(.*?)</a>', fix_anchor, block, flags=re.S)
    src = src[:m.start(2)] + newblock + src[m.end(2):]
    # inject css/js once
    if 'secnav-fix' not in src:
        src = src.replace('</body>', CSS + JS + '\n</body>')
    if src != orig:
        open(path, 'w', encoding='utf-8').write(src)
        changed.append(path)

print('changed:', len(changed), changed)

# report any remaining mid-word cut
for path in sorted(glob.glob('lesson-*.html')):
    src = open(path, encoding='utf-8').read()
    m = re.search(r'<div class="row" id="secnavRow">(.*?)</div>', src, flags=re.S)
    if not m:
        continue
    titles = {}
    for sm in re.finditer(r'<section id="([^"]+)"', src):
        hm = re.search(r'<h2[^>]*>(.*?)</h2>', src[sm.end():], flags=re.S)
        if hm:
            titles[sm.group(1)] = plain(hm.group(1))
    bad = []
    for aid, label in re.findall(r'<a href="#([^"]+)">(.*?)</a>', m.group(1), flags=re.S):
        t = titles.get(aid, '')
        if t.startswith(label) and len(label) < len(t) and not t[len(label)].isspace():
            bad.append(label)
    print(path, 'chips:', len(titles), 'mid-word cuts:', bad)
