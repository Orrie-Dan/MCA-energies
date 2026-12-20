"""Run with Python and Playwright after a static export. Uses local Edge only."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

class Static(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory='out', **kwargs)

    def log_message(self, *args):
        pass

def check(browser, root, locale):
    errors, destinations, ids = [], set(), {}
    page = browser.new_page(viewport={'width':390, 'height':844})
    page.set_default_timeout(12000)
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    for slug in ('', 'about/', 'solutions/', 'equipment/', 'contact/'):
        path = '/' + locale + '/' + slug
        assert page.goto(root + path).ok
        expect(page.locator('h1')).to_have_count(1)
        assert 'noindex' in page.locator('meta[name=robots]').get_attribute('content')
        if not slug:
            page.locator('.mca-home-loader').wait_for(state='hidden')
            size = page.evaluate("performance.getEntriesByType('resource').reduce((n,e)=>n+e.encodedBodySize,0)")
            print(locale, 'initial mobile resources (KiB)', round(size / 1024))
            assert not page.evaluate("performance.getEntriesByType('resource').some(e=>e.name.includes('engine-'))")
        ids[path] = set(page.locator('[id]').evaluate_all('els=>els.map(e=>e.id)'))
        for href in page.locator('a[href]').evaluate_all('els=>els.map(a=>a.href)'):
            link = urlsplit(href)
            if href.startswith(root + '/' + locale + '/'):
                destinations.add((link.path, link.fragment))
        for width in (320,375,390,768,1024,1100,1280,1440,1920):
            page.set_viewport_size(dict(width=width,height=844))
            page.wait_for_timeout(270)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (slug,width)
        page.set_viewport_size(dict(width=390,height=844))
    broken = [(path,anchor) for path,anchor in destinations if path not in ids or (anchor and anchor not in ids[path])]
    assert not broken, broken
    print(locale, len(destinations), 'internal destinations checked')
    page.wait_for_timeout(500)
    page.locator('[name="organisation"]').fill('Sample only')
    page.locator('select[name=equipment]').select_option('dual')
    for index,anchor in enumerate(('offices','enquiry')):
        page.locator('#floating-actions a').nth(index).click()
        page.wait_for_url('**#' + anchor)
        expect(page.locator('[name="organisation"]')).to_have_value('Sample only')
        expect(page.locator('select[name=equipment]')).to_have_value('dual')
        assert page.locator('#'+anchor).bounding_box()['y'] >= 60
    toggle = page.locator('[aria-controls=mobile-links]')
    toggle.click()
    expect(page.locator('#mobile-links')).to_be_visible()
    page.keyboard.press('Escape')
    expect(toggle).to_be_focused()
    page.set_viewport_size(dict(width=1440,height=900))
    page.locator('[data-ditto-id=style-search]').click()
    expect(page.locator('#header-main-search-form input').first).to_be_focused()
    page.keyboard.press('Escape')
    expect(page.locator('[data-ditto-id=style-search]')).to_have_attribute('aria-expanded','false')
    page.close()
    assert not errors, errors

if __name__ == '__main__':
    assert Path('out/en/index.html').is_file()
    with ThreadingHTTPServer(('127.0.0.1',0),Static) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.chromium.launch(channel='msedge')
        try:
            for locale in ('en','fr'):
                if Path('out',locale,'index.html').is_file():
                    check(browser,'http://127.0.0.1:'+str(server.server_port),locale)
        finally:
            browser.close()
            server.shutdown()
