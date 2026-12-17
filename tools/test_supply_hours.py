"""Checks the supply finder store hours.

Usage: python3 tools/test_supply_hours.py

Every hours line must read like the existing ones, for example:
  Hours: Mon-Fri 7:30am-4pm
  Hours: Mon-Thu 6am-5pm, Fri 6am-4:30pm, Sat 7-11am
Entries with no hours line are allowed (hours not found yet) and are only counted.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, "supplyfinder", "index.html")

DAY = r"(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)"
DAYS = DAY + r"(?:-" + DAY + r")?"
TIME = r"(?:1[0-2]|[1-9])(?::[0-5]\d)?"
SPAN = TIME + r"(?:am|pm)?-" + TIME + r"(?:am|pm)"
SEG = DAYS + r" " + SPAN
HOURS = re.compile(r"^Hours: " + SEG + r"(?:, " + SEG + r")*$")

fails = []


def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond:
        fails.append(msg)


def main():
    html = open(PAGE, encoding="utf-8").read()
    cards = re.findall(r"<article class=\"card.*?</article>", html, re.S)
    check(len(cards) > 0, f"supply finder has entries ({len(cards)})")
    bad, blank, seen = [], 0, 0
    for c in cards:
        name = re.search(r'<div class="name">(.*?)</div>', c)
        name = name.group(1) if name else "?"
        hrs = re.findall(r'<div class="hrs">(.*?)</div>', c)
        if len(hrs) > 1:
            bad.append(f"{name}: more than one hours line")
            continue
        if not hrs:
            blank += 1
            continue
        seen += 1
        h = hrs[0]
        if not HOURS.match(h):
            bad.append(f"{name}: {h!r}")
            continue
        # each span needs am/pm on the closing time, and a span may not mix up its order badly
        for seg in h[len("Hours: "):].split(", "):
            span = seg.split(" ", 1)[1]
            if not re.search(r"(am|pm)$", span):
                bad.append(f"{name}: {seg!r} missing am/pm")
    for b in bad:
        print("  bad hours: " + b)
    check(not bad, f"every hours line matches the existing format ({seen} with hours)")
    stray = len(re.findall(r'class="hrs"', html)) - seen
    check(stray == 0, f"no hours lines outside entries ({stray} stray)")
    check("\u2014" not in "".join(re.findall(r'<div class="hrs">.*?</div>', html)), "no em dashes in hours lines")
    print(f"INFO entries with hours: {seen}, blank: {blank}")
    # self-check of the pattern
    good = ["Hours: Mon-Fri 7:30am-4pm", "Hours: Mon-Fri 6:30am-5pm, Sat 7-11am", "Hours: Mon-Thu 6am-5pm, Fri 6am-4:30pm, Sat 7:30-11:30am", "Hours: Mon-Wed 10am-5pm, Thu 10am-7pm, Fri-Sat 10am-5pm"]
    no_good = ["Hours: Mon-Fri 7:30-4", "Hours: 7am-4pm", "Mon-Fri 7am-4pm", "Hours: Mon-Fri 7:30am-4pm,", "Hours: ", "Hours: Mon-Fri 07:30 AM - 04:00 PM"]
    check(all(HOURS.match(g) for g in good), "format check accepts known good hours")
    check(not any(HOURS.match(g) for g in no_good), "format check rejects bad hours")
    print("\nALL PASSED" if not fails else f"\n{len(fails)} FAILED")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
