"""Checks for the topic request box: bottom box on the 5 field pages (not the Pricebook),
and the 1-tap "Request this topic" prompt when a search finds nothing. Never sends to the Worker."""
import functools, http.server, os, shutil, sys, tempfile, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = sys.argv[1] if len(sys.argv) > 1 else None
fails = []

def check(cond, msg):
    print(("PASS  " if cond else "FAIL  ") + msg)
    if not cond: fails.append(msg)

def serve():
    tmp = tempfile.mkdtemp()
    shutil.copytree(ROOT, os.path.join(tmp, "Accutemp-tech-reference"), ignore=shutil.ignore_patterns(".git"))
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=tmp))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv

def cf_local(m):
    s = str(m.location.get("url", "")) + m.text
    return "cloudflareinsights" in s

def run(b, base, vp, shot):
    ctx = b.new_context(viewport={"width": vp[0], "height": vp[1]})
    pg = ctx.new_page()
    errors, worker = [], []
    pg.on("console", lambda m: errors.append(m.text) if m.type == "error" and not cf_local(m) else None)
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("request", lambda r: worker.append(r.url) if "workers.dev" in r.url else None)
    tag = f"{vp[0]}px"
    for path in ["", "faultcodes/", "startup/", "serial/", "supplyfinder/"]:
        pg.goto(base + path); pg.wait_for_timeout(700)
        s = pg.locator(".rb-box summary")
        check(s.count() == 1 and s.inner_text().strip() == "Missing something? Request a topic", f"{tag}: bottom request box on /{path}")
        check(not pg.locator(".rb-box details").evaluate("d => d.open"), f"{tag}: bottom box starts collapsed on /{path}")
    pg.goto(base + "estimator/"); pg.wait_for_timeout(700)
    check(pg.locator(".rb-box, .rb-inline").count() == 0 and not pg.evaluate("[...document.scripts].some(s => s.src.includes('reqbox'))"), f"{tag}: Pricebook has no request box")

    pg.goto(base); pg.wait_for_selector("details.cd")
    pg.fill("#q", "zzzznotfound"); pg.wait_for_selector(".rb-inline", timeout=10000)
    t = pg.locator(".rb-inline").inner_text()
    check("Not in the reference yet. Want us to add it?" in t and "Request this topic" in t, f"{tag}: Tech Reference zero-result search shows 1-tap request")
    if shot:
        pg.locator(".rb-inline").scroll_into_view_if_needed(); pg.wait_for_timeout(300)
        pg.screenshot(path=shot)
    pg.fill("#q", "yaskawa"); pg.wait_for_timeout(2500)
    check(pg.locator(".rb-inline").count() == 0, f"{tag}: prompt goes away when a search has results")
    pg.fill("#q", "zzzznotfound"); pg.wait_for_selector(".rb-inline", timeout=10000)
    pg.click(".rb-inline .rb-send"); pg.wait_for_timeout(800)
    check(pg.locator(".rb-inline .rb-status").inner_text().strip() == "Sent. Thanks, we will look into adding it.", f"{tag}: 1-tap request button confirms")

    pg.goto(base + "faultcodes/"); pg.wait_for_selector("#xs-q")
    pg.fill("#xs-q", "zzzznotfound"); pg.wait_for_selector("#xs-out .rb-inline", timeout=10000)
    check(True, f"{tag}: Fault Codes search-all zero results shows request prompt")
    pg.goto(base + "supplyfinder/"); pg.wait_for_timeout(700)
    pg.fill("#q", "zzzznotfound"); pg.wait_for_selector("#xs-out .rb-inline", timeout=10000)
    check(True, f"{tag}: Supply Finder zero results shows request prompt")
    pg.goto(base + "serial/?all=zzzznotfound"); pg.wait_for_selector("#xs-out .rb-inline", timeout=10000)
    check(True, f"{tag}: Serial Decoder search-all zero results shows request prompt")

    pg.goto(base); pg.wait_for_selector("details.cd")
    pg.locator(".rb-box summary").scroll_into_view_if_needed()
    pg.click(".rb-box summary")
    check(pg.locator(".rb-box input").get_attribute("placeholder") == "Unit model, fault code, or topic to add...", f"{tag}: bottom box opens with topic input")
    ctx.set_offline(True)
    pg.fill(".rb-box input", "York NC180 fault codes")
    pg.click(".rb-box button[type=submit]"); pg.wait_for_timeout(800)
    check(pg.locator(".rb-box .rb-status").inner_text().strip() == "You are offline right now. Try again when you have signal.", f"{tag}: offline submit shows friendly offline note")
    pg.goto(base); pg.wait_for_selector("details.cd", timeout=10000)
    pg.fill("#q", "zzzznotfound"); pg.wait_for_selector(".rb-inline", timeout=10000)
    check(True, f"{tag}: offline: zero-result prompt still shows")
    ctx.set_offline(False)

    pg.wait_for_timeout(2500)
    check(not worker, f"{tag}: no requests sent to the Worker from local tests {worker[:2]}")
    check(not errors, f"{tag}: no page or console errors {errors[:3]}")
    ctx.close()

def main():
    srv = serve()
    base = f"http://localhost:{srv.server_port}/Accutemp-tech-reference/"
    if SHOTS: os.makedirs(SHOTS, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox"])
        run(b, base, (390, 844), os.path.join(SHOTS, "reqbox-phone.png") if SHOTS else None)
        run(b, base, (1280, 800), os.path.join(SHOTS, "reqbox-desktop.png") if SHOTS else None)
        b.close()
    print("\nALL PASSED" if not fails else f"\n{len(fails)} FAILED")
    sys.exit(1 if fails else 0)

if __name__ == "__main__":
    main()
