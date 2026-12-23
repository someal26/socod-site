"""Landing page test: python3 tests/e2e.py. No network; checks three languages at three widths."""
import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright,expect
import isolate  # real servers are unreachable from here on
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=''+__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..')+'')); threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f'http://127.0.0.1:{srv.server_address[1]}/'
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (360,390,1440):
        for l in ('en','so','ar'):
            c=b.new_context(viewport={'width':w,'height':844},reduced_motion='reduce'); g=c.new_page(); er=[]; ext=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('request',lambda r:ext.append(r.url) if not r.url.startswith((U,'data:')) else None)
            g.goto(U+l+'/index.html'); assert g.evaluate('document.documentElement.scrollWidth-innerWidth')<=0,(w,l)
            assert g.locator('.open').count()==0; g.click('#d-go'); expect(g.locator('#d-n')).to_have_text('1000'); expect(g.locator('.demo.open')).to_have_count(1); expect(g.locator('#d-b .on')).to_have_count(10)
            (len(sys.argv)>1 and g.screenshot(path=f'{sys.argv[1]}/so-{w}-{l}.png',full_page=True)); g.click('#d-go'); expect(g.locator('#d-n')).to_have_text('0')
            g.click('[data-min="15"]'); expect(g.locator('#g-n')).to_have_text('1500'); assert '1500' in g.inner_text('#g-t'); assert g.locator('a[data-appstore]').count()==2
            for x in ('privacy','terms','support'): assert g.goto(U+l+f'/{x}.html').status==200; assert g.evaluate('document.documentElement.scrollWidth-innerWidth')<=0
            assert not er and not ext,(er,ext); c.close()
    g=b.new_page(); g.goto(U+'en/index.html'); g.click('#d-go'); expect(g.locator('.demo.open')).to_have_count(1,timeout=8000); g.goto(U); 
print('socod site OK')
