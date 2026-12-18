"""Cross-section search checks in headless Chrome (phone size).
Run: python3 tools/test_sitesearch.py   (needs: pip install playwright)
Checks that a search on Tech Reference, Fault Codes, Start-up, Serial Decoder and Supply Finder
finds matches in the other sections, that each result is labeled with its section and links
straight to the entry, that the Pricebook is never searched, and that it works offline."""
import argparse, functools, http.server, os, shutil, sys, tempfile, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fails = []

def cf_local(m):
    """Cloudflare Web Analytics refuses its visit report from localhost test ports (CORS);
    the live github.io site is allowed. Ignore only those local-only messages."""
    loc = str(m.location.get("url", ""))
    local = lambda s: "localhost" in s or "127.0.0.1" in s
    if "cloudflareinsights.com" in loc:
        # "Failed to load resource" for the visit report: only ignored when the page itself is local.
        return local(str(m.page.url)) if m.page else False
    return local(loc) and "cloudflareinsights.com" in m.text


def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond:
        fails.append(msg)

def serve():
    tmp = tempfile.mkdtemp()
    os.symlink(ROOT, os.path.join(tmp, "Accutemp-tech-reference"))
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=tmp))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv

def hits(pg, scope):
    return pg.eval_on_selector_all(scope + " a.xs-hit", "els => els.map(e => ({badge: e.querySelector('.xs-badge').textContent, title: e.querySelector('.xs-title').textContent, href: e.getAttribute('href'), section: e.closest('.xs-group').dataset.section}))")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default=shutil.which("google-chrome") or shutil.which("chromium"))
    a = ap.parse_args()
    srv = serve()
    base = f"http://localhost:{srv.server_port}/Accutemp-tech-reference/"
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=a.chrome, args=["--no-sandbox"])
        ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2, is_mobile=True, has_touch=True)
        errors, pricebook = [], []
        def watch(pg):
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.on("console", lambda m: errors.append(m.text + " " + str(m.location.get("url", ""))) if m.type == "error" and "favicon" not in str(m.location.get("url", "")) and not cf_local(m) else None)
            pg.on("request", lambda r: pricebook.append(r.url) if "/estimator/" in r.url else None)
        pg = ctx.new_page(); watch(pg)

        # Tech Reference: card results stay, other sections listed underneath
        pg.goto(base); pg.wait_for_selector("details.cd")
        for q in ["yask", "Yaskawa"]:
            pg.fill("#q", q); pg.wait_for_selector("#main > .xs-results", timeout=10000); pg.wait_for_timeout(200)
            local = pg.inner_text("#main .reshead")
            hs = hits(pg, "#main > .xs-results")
            print(f"  Tech Reference {q!r}: {local} | other sections: {[(h['badge'], h['title']) for h in hs]}")
            check(local.startswith("2 results"), f"Tech Reference {q!r}: local card results unchanged ({local})")
            check(any(h["section"] == "fault" and "Yaskawa Z1000 fault codes" in h["title"] for h in hs), f"Tech Reference {q!r}: shows Yaskawa Z1000 fault codes from Fault Codes")
            check(all(h["badge"] for h in hs), f"Tech Reference {q!r}: every cross-section result has a section badge")
        check(pg.evaluate("document.documentElement.scrollWidth") <= 375, "Tech Reference results fit 375px")
        pg.click("#main > .xs-results a.xs-hit[href*='faultcodes/?list=yaskawa-z1000']")
        pg.wait_for_selector("#family"); pg.wait_for_timeout(300)
        check(pg.input_value("#family") == "yaskawa-z1000", "clicking the Fault Codes result opens the Yaskawa Z1000 list")

        # Fault Codes and Start-up: new Search all sections box
        for path, name in [("faultcodes/", "Fault Codes"), ("startup/", "Start-up"), ("serial/", "Serial Decoder")]:
            pg.goto(base + path); pg.wait_for_selector("#xs-q")
            for q in ["yask", "Yaskawa"]:
                pg.fill("#xs-q", q); pg.wait_for_selector("#xs-out .xs-results", timeout=10000); pg.wait_for_timeout(200)
                hs = hits(pg, "#xs-out")
                print(f"  {name} {q!r}: {[(h['badge'], h['title']) for h in hs]}")
                check(any(h["section"] == "ref" and h["title"].startswith("Yaskawa VFD start-up") for h in hs), f"{name} {q!r}: shows 'Yaskawa VFD start-up' from Tech Reference")
                check(any(h["section"] == "fault" and "Yaskawa Z1000 fault codes" in h["title"] for h in hs), f"{name} {q!r}: shows Yaskawa Z1000 fault codes from Fault Codes")
            check(pg.evaluate("document.documentElement.scrollWidth") <= 375, f"{name} results fit 375px")
            small = pg.evaluate("[...document.querySelectorAll('#xs-q, a.xs-hit')].filter(e => e.getBoundingClientRect().height < 44).length")
            check(small == 0, f"{name}: search box and results are at least 44px tall")

        # click a Tech Reference result from Fault Codes
        pg.goto(base + "faultcodes/?all=yaskawa"); pg.wait_for_selector("#xs-out a.xs-hit")
        check(pg.input_value("#xs-q") == "yaskawa", "faultcodes/?all=yaskawa opens with the search filled in")
        pg.click("#xs-out a.xs-hit[href$='#mot-34']")
        pg.wait_for_selector("#mot-34"); pg.wait_for_timeout(300)
        check(pg.evaluate("document.getElementById('mot-34').open"), "clicking the Tech Reference result opens the Yaskawa VFD card")

        # rheem across sections
        pg.goto(base + "startup/?all=rheem"); pg.wait_for_selector("#xs-out .xs-results"); pg.wait_for_timeout(200)
        secs = sorted(set(h["section"] for h in hits(pg, "#xs-out")))
        print("  Start-up 'rheem' sections:", secs)
        check(secs == ["fault", "ref", "serial", "startup"], f"Start-up 'rheem' finds Tech Reference, Fault Codes, Start-up and Serial Decoder ({secs})")
        pg.click("#xs-out a.xs-hit[href*='startup/?list=rheem-r962v']")
        pg.wait_for_selector("#family"); pg.wait_for_timeout(300)
        check(pg.input_value("#family") == "rheem-r962v", "clicking the Start-up result opens the Rheem R962V checklist")

        # individual fault code result opens that code
        pg.goto(base + "startup/?all=overvoltage"); pg.wait_for_selector("#xs-out .xs-results"); pg.wait_for_timeout(200)
        code = [h for h in hits(pg, "#xs-out") if "code=ov&" in h["href"] and "yaskawa" in h["href"]]
        check(bool(code), "'overvoltage' finds the Yaskawa ov code")
        if code:
            pg.click("#xs-out a.xs-hit[href*='yaskawa-z1000&code=ov&']")
            pg.wait_for_selector("#sout .res"); pg.wait_for_timeout(300)
            check("Overvoltage" in pg.inner_text("#sout") and pg.input_value("#family") == "yaskawa-z1000", "clicking a code result opens that code on Fault Codes")

        # serial decoder deep link
        pg.goto(base + "serial/?all=rheem"); pg.wait_for_selector("#xs-out .xs-results"); pg.wait_for_timeout(200)
        pg.click("#xs-out a.xs-hit[href*='serial/?brand=rheem']")
        pg.wait_for_selector("#brand"); pg.wait_for_timeout(300)
        check(pg.input_value("#brand") == "rheem", "clicking the Serial Decoder result preselects the brand")

        # Supply Finder: its own search box also searches other sections
        pg.goto(base + "supplyfinder/"); pg.wait_for_selector("#q")
        check(pg.locator("#xs-q").count() == 0, "Supply Finder keeps its single search box")
        pg.fill("#q", "rheem"); pg.wait_for_selector("#xs-out .xs-results", timeout=10000); pg.wait_for_timeout(200)
        secs = sorted(set(h["section"] for h in hits(pg, "#xs-out")))
        check("ref" in secs and "startup" in secs and "supply" not in secs, f"Supply Finder 'rheem' lists matches from other sections ({secs})")
        pg.goto(base + "faultcodes/?all=ferguson"); pg.wait_for_selector("#xs-out .xs-results"); pg.wait_for_timeout(200)
        sup = [h for h in hits(pg, "#xs-out") if h["section"] == "supply"]
        check(bool(sup), f"Fault Codes 'ferguson' finds Supply Finder locations ({len(sup)})")
        if sup:
            pg.click("#xs-out .xs-group[data-section=supply] a.xs-hit >> nth=0")
            pg.wait_for_selector("#q"); pg.wait_for_timeout(500)
            shown = pg.eval_on_selector_all(".card", "els => els.filter(e => e.offsetParent !== null).map(e => e.querySelector('.name').textContent)")
            check("Ferguson" in pg.input_value("#q") and pg.input_value("#q") in shown, f"clicking a Supply Finder result filters to that supply house ({pg.input_value('#q')}, shown: {shown})")

        # clearing the search removes cross-section results
        pg.goto(base); pg.wait_for_selector("details.cd")
        pg.fill("#q", "yask"); pg.wait_for_selector("#main > .xs-results")
        pg.click("#clearq"); pg.wait_for_timeout(500)
        check(pg.locator("#main > .xs-results").count() == 0 and pg.locator("details.cd").count() > 0, "clearing the Tech Reference search removes the other-section results")

        # Pricebook is never loaded or searched
        ep = ctx.new_page(); watch(ep)
        ep.goto(base + "estimator/"); ep.wait_for_timeout(800)
        check(ep.locator("#xs-q").count() == 0 and ep.locator(".xs-results").count() == 0, "Pricebook page has no cross-section search")
        pg.goto(base + "faultcodes/?all=yaskawa"); pg.wait_for_selector("#xs-out .xs-results")
        check(not [u for u in pricebook if "sitesearch" in u], "cross-section search never requests Pricebook files")
        src = open(os.path.join(ROOT, "sitesearch.js")).read()
        check("estimator" in src and "pricebook" not in src.lower().replace("pricebook is internal only", ""), "sitesearch.js does not reference Pricebook data")

        # offline
        pg.goto(base); pg.wait_for_timeout(500)
        pg.evaluate("navigator.serviceWorker.ready.then(() => true)"); pg.wait_for_timeout(3000)
        keys = pg.evaluate("caches.keys()")
        check("accutemp-ref-v34" in keys, f"reference service worker cache is v33 ({keys})")
        ctx.set_offline(True)
        pg.goto(base + "faultcodes/"); pg.wait_for_selector("#xs-q", timeout=8000)
        pg.fill("#xs-q", "yaskawa"); pg.wait_for_selector("#xs-out .xs-results", timeout=10000); pg.wait_for_timeout(300)
        hs = hits(pg, "#xs-out")
        check(any(h["section"] == "ref" and "Yaskawa" in h["title"] for h in hs), "offline: Fault Codes search still finds Tech Reference Yaskawa card")
        pg.goto(base); pg.wait_for_selector("details.cd", timeout=8000)
        pg.fill("#q", "ferguson"); pg.wait_for_selector("#main > .xs-results", timeout=10000); pg.wait_for_timeout(300)
        check(any(h["section"] == "supply" for h in hits(pg, "#main > .xs-results")), "offline: Tech Reference search still finds Supply Finder locations")
        ctx.set_offline(False)

        check(not errors, f"no page or console errors {errors[:3]}")
        b.close()
    print("\nALL PASSED" if not fails else f"\n{len(fails)} FAILED")
    sys.exit(1 if fails else 0)

if __name__ == "__main__":
    main()
