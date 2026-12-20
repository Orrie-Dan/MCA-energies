"""Check scroll effects and interaction fallbacks against the local export."""
from site_smoke import Thread, ThreadingHTTPServer, Static, sync_playwright, expect

def exercise(browser, url, mode):
    touch = mode == 'touch'
    reduced = mode == 'reduce'
    page = browser.new_page(viewport={'width':390 if touch else 1440,'height':844},
                            has_touch=touch, reduced_motion='reduce' if reduced else 'no-preference')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url + 'en/')
    page.locator('.mca-home-loader').wait_for(state='hidden')
    expect(page.locator('#site-header')).to_have_css('opacity','0')
    page.mouse.wheel(0,360)
    expect(page.locator('#site-header')).to_have_css('opacity','1')
    page.keyboard.press('Home')
    page.wait_for_function('scrollY === 0')
    expect(page.locator('#site-header')).to_have_css('opacity','0')
    gallery = page.locator('.mca-solutions')
    assert gallery.evaluate("e=>e.classList.contains('is-pinned')") == (not touch and not reduced)
    page.locator('#splide01 button').last.click()
    page.wait_for_function("document.getElementById('splide01-track').scrollLeft > 20")
    opener = page.locator('#splide02 .equipment-open').first
    opener.click()
    controls = page.locator('.engine-tools button')
    expect(controls.nth(0 if reduced else 1)).to_have_attribute('aria-pressed','true')
    controls.last.click()
    page.wait_for_function("""() => {
        const c=document.querySelector('.engine-stage canvas')
        return c.getContext('2d').getImageData(.5*c.width,.63*c.height,1,1).data[3] > 200
    }""")
    page.keyboard.press('Escape')
    expect(opener).to_be_focused()
    page.evaluate('window.scrollTo(0,document.body.scrollHeight)')
    expect(page.locator('#footer [data-ditto-id="style-ul-5"] > div:last-child > ul').last).to_have_css('opacity','1')
    page.locator('[data-home-contact] a').focus()
    page.keyboard.press('Enter')
    page.wait_for_url('**/en/contact/')
    page.close()
    assert not errors, errors
    print(mode, 'passed')

if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),Static) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.chromium.launch(channel='msedge')
        try:
            for mode in ('desktop','touch','reduce'):
                exercise(browser,'http://127.0.0.1:'+str(server.server_port)+'/',mode)
        finally:
            browser.close()
            server.shutdown()
