"""Check page and section transitions. Usage: python transitions_smoke.py <export dir> [screenshot dir]"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

class Static(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

ROOT = sys.argv[1] if len(sys.argv) > 1 else 'out'
SHOTS = Path(sys.argv[2]) if len(sys.argv) > 2 else None
failures = []
def ok(name, value, detail=''):
    print('PASS' if value else 'FAIL', name, detail)
    if not value: failures.append(name)

SPY = """window.__vt=[];const s=document.startViewTransition;
if(s)document.startViewTransition=function(cb){const t=s.call(document,cb);const r={t0:performance.now()};window.__vt.push(r);
 t.ready.then(()=>{r.ready=performance.now()-r.t0;r.anims=document.getAnimations().filter(a=>(a.effect.pseudoElement||'').includes('(root)')).map(a=>a.animationName)},e=>r.err=String(e));
 t.finished.then(()=>r.done=performance.now()-r.t0);return t}"""

def opened(browser, url, errors, **kw):
    kw.setdefault('viewport', {'width':1440,'height':900})
    page = browser.new_page(**kw)
    page.set_default_timeout(10000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.add_init_script(SPY)
    page.goto(url)
    page.wait_for_load_state('networkidle')
    page.evaluate('window.__doc = 1')
    return page
alive = lambda p: p.evaluate('window.__doc === 1')
settled = lambda p: p.wait_for_function("!('routing' in document.documentElement.dataset) && !document.documentElement.dataset.menu")

def desktop(browser, url):
    errors = []
    page = opened(browser, url + 'en/', errors)
    page.wait_for_timeout(1700)  # idle prefetch
    for label, slug in (('Solutions','solutions/'),('About us','about/'),('Equipment','equipment/'),('Contact us','contact/'),('Home','')):
        page.locator('.menu-toggle').click()
        page.locator('.menu-drawer-links a', has_text=label).click()
        page.wait_for_url('**/en/' + slug)
        settled(page)
        vt = page.evaluate('window.__vt.at(-1)')
        ok('menu -> ' + label, alive(page) and vt.get('anims') and not vt.get('err'), str(vt))
        ok('  at top, focused, current, unlocked', page.evaluate("""() => scrollY===0 && document.activeElement.id==='main-content'
          && document.querySelectorAll('.menu-drawer-links [aria-current]').length===1
          && document.querySelector('.menu-drawer-links [aria-current]').pathname===location.pathname
          && !document.getElementById('main-content').inert && !document.documentElement.dataset.menu"""))
    ok('home: loader hidden, h1 visible', page.evaluate("getComputedStyle(document.querySelector('.mca-home-loader')).display==='none' && getComputedStyle(document.querySelector('#content h1')).clipPath==='none'"))

    # cross-page fragment, then Back across native fragment entries
    page.evaluate("document.querySelector('footer a[href$=\"solutions/#delivery\"]').click()")
    page.wait_for_url('**/solutions/#delivery'); settled(page); page.wait_for_timeout(700)
    ok('cross-page #delivery lands', 0 <= page.locator('#delivery').bounding_box()['y'] <= 260, str(page.locator('#delivery').bounding_box()['y']))
    page.evaluate("scrollTo(0,0)")
    page.locator('.index a').nth(3).click(); page.wait_for_timeout(900)
    h = page.evaluate('location.hash'); box = page.locator(h).bounding_box()['y']
    ok('same-page fragment lands', 60 <= box <= 160, h + ' ' + str(box))
    y = page.evaluate('scrollY')
    page.evaluate("document.querySelector('.menu-drawer-cta').click()")
    page.wait_for_url('**/en/contact/'); settled(page)
    page.go_back(); page.wait_for_url('**/solutions/' + h)
    expect(page.locator('h1')).to_have_text('Power solutions'); page.wait_for_timeout(600)
    ok('Back onto fragment entry renders page', alive(page) and abs(page.evaluate('scrollY') - y) < 130, f"{y} -> {page.evaluate('scrollY')}")
    page.go_forward(); expect(page.locator('h1')).to_have_text('Discuss a project')
    ok('Forward', alive(page))

    # deep link with a query, product preselected
    page.goto(url + 'en/equipment/#dual'); page.wait_for_load_state('networkidle'); page.evaluate('window.__doc=1'); page.wait_for_timeout(2200)
    page.locator('#dual a.primary').click(); page.wait_for_url('**equipment=dual**'); settled(page)
    expect(page.locator('select[name=equipment]')).to_have_value('dual')
    ok('enquiry preselected; floating links keep it', alive(page) and page.evaluate("document.querySelector('#floating-actions a').search") == '?equipment=dual')
    page.go_back(); page.wait_for_timeout(2200)
    ok('Back reopens equipment row', page.locator('#dual').get_attribute('data-state') == 'open')
    # modified click must stay native
    with page.context.expect_page() as tab: page.locator('.eq-page > a').first.click(modifiers=['Control'])
    tab.value.close(); ok('ctrl-click opens a tab', '/equipment/' in page.url)
    if page.locator('.locale a').count():
        page.locator('.menu-toggle').click(); page.locator('.menu-drawer .locale a').click()
        page.wait_for_url('**/fr/equipment/**')
        ok('language switch sets lang', page.evaluate('document.documentElement.lang') == 'fr')
    ok('no console/page errors (desktop)', not errors, str(errors[:4])); page.close()

def sections(browser, url, slug, **kw):
    errors = []; name = (slug or 'home') + (' mobile' if kw else '')
    page = opened(browser, url + 'en/' + slug, errors, **kw)
    ok(name + ': starts', page.locator('[data-flow=rest]').count() >= 1 and page.locator('[data-flow=wait]').count() >= 1,
       page.evaluate("[...document.querySelectorAll('[data-flow]')].map(e=>e.dataset.flow).join()"))
    # The hero and first band stay flush on phones. Sample the following pair.
    if not slug and kw:
        ok('mobile hero stays flush', page.evaluate("""() =>
          [...document.querySelectorAll('#content > div')].slice(0,2).every(el =>
            getComputedStyle(el).transitionDuration==='0s' && getComputedStyle(el).opacity==='1')"""))
    # Scroll until the incoming section crosses the line, then sample its motion.
    res = page.evaluate("""async () => {
      const s=[...document.querySelectorAll('[data-flow]')], i=s.findIndex((e,j)=>e.dataset.flow==='wait' && (innerWidth>1024 || !e.closest('#content') || j>=3)), n=s[i], p=s[i-1];
      scrollTo(0, n.getBoundingClientRect().top+scrollY-innerHeight*.8);
      const out=[], t0=performance.now();
      while(performance.now()-t0<900){await new Promise(requestAnimationFrame);const c=getComputedStyle(n),q=getComputedStyle(p);
        out.push([Math.round(performance.now()-t0),+(+c.opacity).toFixed(2),c.transform==='none'?0:Math.round(new DOMMatrix(c.transform).m42),q.scale])}
      const a=n.getBoundingClientRect(), b=p.getBoundingClientRect();
      return {first:out[2], mid:out.find(o=>o[0]>330), last:out.at(-1), overlap:Math.round(b.bottom-a.top), frames:out.length}}""")
    ok(name + ': enter + recede', res['mid'][1] < 1 and res['last'][1] == 1 and res['last'][2] == 0 and res['last'][3] == '0.975', str(res))
    page.evaluate('scrollTo(0,0)'); page.wait_for_timeout(800)
    ok(name + ': reverses', page.locator('[data-flow]').first.evaluate("e=>getComputedStyle(e).scale") in ('none','1') or page.locator('[data-flow]').first.get_attribute('data-flow-past') is not None)
    page.evaluate('scrollTo(0,document.documentElement.scrollHeight)'); page.wait_for_timeout(1000)
    ok(name + ': all revealed at end', page.locator('[data-flow=wait]').count() == 0)
    ok(name + ': no sideways overflow', page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
    ok(name + ': no errors', not errors, str(errors[:4]))
    if SHOTS and not slug:
        page.evaluate('scrollTo(0,0)'); page.wait_for_timeout(700)
        for k, sel in (('products','#splide02'),('contact','[data-home-contact]')):
            page.evaluate("s=>{const e=document.querySelector(s).closest('#content > div');scrollTo(0,e.getBoundingClientRect().top+scrollY-innerHeight*.55)}", sel)
            page.wait_for_timeout(1100); page.screenshot(path=str(SHOTS / f"flow-{k}{'-m' if kw else ''}.png"))
    page.close()

def reduced(browser, url):
    errors = []; page = opened(browser, url + 'en/', errors, reduced_motion='reduce')
    ok('reduced: sections untouched', page.locator('[data-flow]').count() == 0)
    page.evaluate("document.querySelector('.menu-drawer-cta').click()"); page.wait_for_url('**/en/contact/')
    expect(page.locator('h1')).to_have_text('Discuss a project')
    ok('reduced: routed without motion', alive(page) and page.evaluate('window.__vt.length') == 0 and not errors, str(errors[:3])); page.close()

def shot(browser, url):
    if not SHOTS: return
    page = opened(browser, url + 'en/', []); page.wait_for_timeout(1700)
    page.locator('.menu-toggle').click(); page.wait_for_timeout(900)
    page.evaluate("""()=>{const s=document.startViewTransition;document.startViewTransition=function(cb){const t=s.call(document,cb);
      t.ready.then(()=>{for(const a of document.getAnimations())if((a.effect.pseudoElement||'').startsWith('::view-transition')){a.pause();a.currentTime=230}window.__held=1});return t}}""")
    page.locator('.menu-drawer-links a', has_text='Solutions').click()
    page.wait_for_function('window.__held===1'); page.screenshot(path=str(SHOTS / 'page-mid.png')); page.close()

with ThreadingHTTPServer(('127.0.0.1',0), partial(Static, directory=ROOT)) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    browser = pw.chromium.launch(channel='msedge')
    runs = [(desktop, ()), (reduced, ()), (shot, ())] + [(sections, (s,)) for s in ('','solutions/','about/','contact/')]
    for fn, args in runs:
        try: fn(browser, url, *args)
        except Exception as e: ok(fn.__name__ + str(args), False, repr(e)[:400])
    try: sections(browser, url, '', viewport={'width':390,'height':844}, has_touch=True)
    except Exception as e: ok('mobile', False, repr(e)[:400])
    browser.close(); server.shutdown()
print('FAILED: ' + ', '.join(failures) if failures else 'ALL PASSED'); sys.exit(bool(failures))
