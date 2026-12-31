import re, glob, html

CSS = """
<style id="secnav-fix">
.secnav .row{overflow-x:auto;overflow-y:hidden;scroll-behavior:smooth;scrollbar-width:none;-ms-overflow-style:none;padding-inline:16px;scroll-padding-inline:16px;display:flex;align-items:center;gap:.5rem}
.secnav .row::-webkit-scrollbar{display:none;height:0}
.secnav .row>a{flex:0 0 auto;white-space:nowrap}
.secnav.fade-r .row{-webkit-mask-image:linear-gradient(to left,transparent 0,#000 28px,#000 100%);mask-image:linear-gradient(to left,transparent 0,#000 28px,#000 100%)}
.secnav.fade-l .row{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 100%);mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 100%)}
.secnav.fade-l.fade-r .row{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%)}
section[id],div[id],h2[id]{scroll-margin-top:var(--secnav-offset,104px)}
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

  function barOffset(){
    var h = 0;
    var head = document.querySelector('header');
    if (head){
      var hc = getComputedStyle(head);
      if (hc.position === 'sticky' || hc.position === 'fixed') h += head.getBoundingClientRect().height;
    }
    h += nav.getBoundingClientRect().height;
    return Math.round(h + 12);
  }
  function applyOffset(){
    document.documentElement.style.setProperty('--secnav-offset', barOffset() + 'px');
  }
  applyOffset();
  window.addEventListener('resize', applyOffset);
  window.addEventListener('load', applyOffset);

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
      row.scrollLeft = row.scrollLeft + ((r.left + r.width / 2) - (rr.left + rr.width / 2));
    }
  }

  var secs = chips.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });
  var active = -1;
  function mark(i){
    if (i < 0 || !chips[i]) return;
    if (i === active) return;
    active = i;
    chips.forEach(function(c, k){
      c.classList.toggle('active', k === i);
      c.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
    centre(chips[i]);
  }
  function onScroll(){
    var best = 0, y = barOffset() + 30;
    for (var i = 0; i < secs.length; i++){
      var s = secs[i];
      if (s && s.getBoundingClientRect().top <= y) best = i;
    }
    mark(best);
  }
  window.addEventListener('scroll', onScroll, {passive:true});

  function goTo(id, smooth){
    var t = document.getElementById(id);
    if (!t) return;
    applyOffset();
    var y = t.getBoundingClientRect().top + window.pageYOffset - barOffset();
    if (y < 0) y = 0;
    window.scrollTo({top: y, behavior: smooth ? 'smooth' : 'auto'});
  }
  chips.forEach(function(c, i){
    c.addEventListener('click', function(ev){
      ev.preventDefault();
      var id = c.getAttribute('href').slice(1);
      goTo(id, true);
      try { history.replaceState(history.state, '', location.pathname + location.search + '#' + id); } catch (e) {}
      mark(i);
    });
  });

  function settle(){
    var h = (location.hash || '').slice(1);
    if (h) { goTo(h, false); setTimeout(function(){ goTo(h, false); }, 350); }
  }

  function init(){ row.scrollLeft = 0; fades(); onScroll(); settle(); }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
  setTimeout(function(){ applyOffset(); fades(); onScroll(); }, 400);
  setTimeout(function(){ applyOffset(); }, 1200);
})();
</script>
"""

for path in sorted(glob.glob('lesson-*.html')):
    if path.startswith('lesson-1-b') or path.startswith('lesson.tpl') or path.startswith('_'):
        continue
    src = open(path, encoding='utf-8').read()
    orig = src
    src = re.sub(r'<style id="secnav-fix">.*?</style>\s*', '', src, flags=re.S)
    src = re.sub(r'<script id="secnav-behaviour">.*?</script>\s*', '', src, flags=re.S)
    if 'secnavRow' in src:
        src = src.replace('</body>', CSS + JS + '\n</body>')
    if src != orig:
        open(path, 'w', encoding='utf-8').write(src)

print('done')
for path in sorted(glob.glob('lesson-*.html')):
    src = open(path, encoding='utf-8').read()
    print(path, 'css:', src.count('secnav-fix'), 'js:', src.count('secnav-behaviour'), 'offset-rule:', 'scroll-margin-top' in src)
