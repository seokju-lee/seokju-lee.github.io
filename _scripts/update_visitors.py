#!/usr/bin/env python3
"""Download public Flag Counter statistics into _data/visitors.json.

Runs before `jekyll build` (see .github/workflows/jekyll.yml). A provider
outage never fails the build: the data already on the live site is reused.
"""

import html
import json
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_data" / "visitors.json"

COUNTRY = re.compile(
    r"/flags/(?P<code>[a-z]{2})\.png'.*?"
    r"L\.marker\(\[(?P<lat>-?[\d.]+),\s*(?P<lon>-?[\d.]+)\]"
    r".*?<b>(?P<name>[^<]+)</b>.*?Visitors:\s*(?P<visitors>[\d,]+)"
    r".*?Last new visitor:\s*(?P<last>[^<]+)<",
    re.DOTALL,
)
DAY = re.compile(r"(Today|[A-Z][a-z]+ \d{1,2}, \d{4})\s+([\d,]+)\s+([\d,]+)(?=\s|$)")


def config(key):
    text = (ROOT / "_config.yml").read_text(encoding="utf-8")
    match = re.search(rf"^{key}:[ \t]*([^\s#]+)", text, re.MULTILINE)
    return match.group(1).strip("\"'") if match else ""


def fetch(url, attempts=3):
    for attempt in range(1, attempts + 1):
        try:
            request = Request(url, headers={"User-Agent": "Mozilla/5.0 (visitor-stats)"})
            with urlopen(request, timeout=30) as response:
                return response.read().decode("utf-8", errors="replace")
        except OSError:
            if attempt == attempts:
                raise
            time.sleep(3 * attempt)


def number(text):
    return int(text.replace(",", ""))


def parse_countries(source):
    countries = [
        {
            "code": m["code"].upper(),
            "name": html.unescape(m["name"]).strip(),
            "lat": float(m["lat"]),
            "lon": float(m["lon"]),
            "visitors": number(m["visitors"]),
            "last": html.unescape(m["last"]).strip(),
        }
        for m in COUNTRY.finditer(source)
    ]
    return sorted(countries, key=lambda c: (-c["visitors"], c["name"]))


def parse_days(source):
    """Return {date: visitors} for one page of the history table."""
    text = html.unescape(re.sub(r"<[^>]*>", " ", source)).replace("\xa0", " ")
    days, has_today = {}, None
    for label, visitors, _views in DAY.findall(text):
        if label == "Today":
            has_today = number(visitors)
        else:
            days[datetime.strptime(label, "%B %d, %Y").date()] = number(visitors)
    if has_today is not None:
        today = max(days) + timedelta(days=1) if days else datetime.now(timezone.utc).date()
        days[today] = has_today
    return days


def collect(server, code):
    base = f"https://{server}.flagcounter.com"
    countries = parse_countries(fetch(f"{base}/gmap/{code}/"))
    if not countries:
        raise ValueError("no countries found on the Flag Counter map page")
    total = sum(c["visitors"] for c in countries)
    for country in countries:
        country["share"] = round(100 * country["visitors"] / total, 1)

    history = {}
    try:
        for page in (1, 2, 3):
            history.update(parse_days(fetch(f"{base}/more30/{code}/{page}")))
    except (OSError, ValueError) as error:
        print(f"::warning::Visitor history unavailable: {error}")
        history = {}
    days = [{"date": d.isoformat(), "visitors": history[d]} for d in sorted(history)][-30:]

    return {
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "total": total,
        "last7": sum(d["visitors"] for d in days[-7:]),
        "last30": sum(d["visitors"] for d in days),
        "peak": max((d["visitors"] for d in days), default=0),
        "countries": countries,
        "days": days,
    }


def main():
    code = config("flagcounter_code")
    if not code:
        print("flagcounter_code is not set in _config.yml; skipping visitor data.")
        return
    try:
        data = collect(config("flagcounter_server") or "s01", code)
    except (OSError, ValueError) as error:
        print(f"::warning::Flag Counter update failed: {error}")
        try:
            data = json.loads(fetch(config("url") + "/assets/data/visitors.json", attempts=1))
            if not data or not data.get("countries"):
                raise ValueError("no earlier data")
            print("Reusing the data from the live site.")
        except (OSError, ValueError, AttributeError) as fallback_error:
            print(f"::warning::No earlier visitor data to reuse: {fallback_error}")
            return
    OUTPUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{data['total']} visitors from {len(data['countries'])} countries.")


if __name__ == "__main__":
    sys.exit(main())
