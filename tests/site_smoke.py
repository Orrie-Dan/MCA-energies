"""Run with Python and Playwright after a static export. Set BROWSER_CHANNEL to chrome or msedge."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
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
    page = browser.new_page(reduced_motion='reduce', viewport={'width':390, 'height':844})
    page.set_default_timeout(30000)
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    for file in sorted(Path('out', locale).rglob('index.html')):
        path = '/' + file.parent.relative_to('out').as_posix() + '/'
        slug = path[4:]
        print('Checking', path)
        assert page.goto(root + path).ok
        expect(page.locator('h1')).to_have_count(1)
        assert 'noindex' in page.locator('meta[name=robots]').get_attribute('content')
        assert page.locator('html').get_attribute('lang') == locale
        assert not page.locator('main img:not([alt])').count(), path
        if not slug:
            page.locator('.mca-home-loader').wait_for(state='hidden')
            size = page.evaluate("performance.getEntriesByType('resource').reduce((n,e)=>n+e.encodedBodySize,0)")
            print(locale, 'initial mobile resources (KiB)', round(size / 1024))
            assert not page.evaluate(r"performance.getEntriesByType('resource').some(e=>/engine-|model-viewer|\.mp4|industrial\/hall/.test(e.name))")
        ids[path] = set(page.locator('[id]').evaluate_all('els=>els.map(e=>e.id)'))
        for href in page.locator('a[href]').evaluate_all('els=>els.map(a=>a.href)'):
            link = urlsplit(href)
            if href.startswith(root + '/' + locale + '/'):
                destinations.add((link.path, link.fragment))
        for width in (320,375,390,768,1024,1100,1280,1440,1920):
            page.set_viewport_size(dict(width=width,height=844))
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (slug,width)
        page.set_viewport_size(dict(width=390,height=844))
    broken = [(path,anchor) for path,anchor in destinations if path not in ids or (anchor and anchor not in ids[path])]
    assert not broken, broken
    print(locale, len(destinations), 'internal destinations checked')
    page.goto(root + '/' + locale + '/contact/?equipment=dual#enquiry')
    expect(page.locator('select[name=equipment]')).to_have_value('dual')
    page.locator('.brief-panel [type=submit]').click()
    page.locator('.brief-panel [type=submit]').click()
    expect(page.locator('select[name=country]')).to_be_focused()
    page.locator('select[name=country]').select_option(index=1)
    page.locator('.brief-panel [type=submit]').click()
    page.locator('[name=organisation]').fill('Sample only')
    for index,anchor in enumerate(('offices','enquiry')):
        page.locator('#floating-actions a').nth(index).click()
        page.wait_for_url('**#' + anchor)
        expect(page.locator('[name=organisation]')).to_have_value('Sample only')
    toggle = page.locator('.menu-toggle')
    for width in (390,1440):
        page.set_viewport_size(dict(width=width,height=844))
        toggle.click()
        expect(page.locator('#mobile-links')).to_be_visible()
        expect(page.locator('#main-content')).to_have_attribute('inert','')
        page.keyboard.press('Shift+Tab')
        expect(toggle).to_be_focused()
        page.keyboard.press('Tab')
        expect(page.locator('.menu-drawer-top a')).to_be_focused()
        page.keyboard.press('Escape')
        expect(toggle).to_be_focused()
        expect(toggle).to_have_attribute('aria-expanded','false')
    page.close()
    assert not errors, errors

if __name__ == '__main__':
    assert Path('out/en/index.html').is_file()
    with ThreadingHTTPServer(('127.0.0.1',0),Static) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.chromium.launch(channel=os.getenv('BROWSER_CHANNEL','chrome'), args=['--disable-gpu'])
        try:
            for locale in ('en','fr'):
                if Path('out',locale,'index.html').is_file():
                    check(browser,'http://127.0.0.1:'+str(server.server_port),locale)
        finally:
            browser.close()
            server.shutdown()
