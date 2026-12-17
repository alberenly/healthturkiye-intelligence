#!/usr/bin/env python3
"""
HealthTürkiye Global Intelligence Platform — Automated Live Data Worker
Runs via GitHub Actions every 3 hours (zero-cost serverless backend).
Outputs:
  - data/index_live.json  (World Bank WDI v2 indicators + live USD/TRY/EUR/GBP FX)
  - data/news_live.json   (Turkish official/AA + International RSS/Atom health tourism news)
  - data/alerts_live.json (Active scam advisories + paced GDELT DOC 2.0 5-language surge monitor)
"""

import json
import os
import re
import time
from datetime import datetime, timezone
from urllib.parse import quote_plus

import feedparser
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
HEADERS = {"User-Agent": "HealthTurkiye-Intelligence-Bot/1.0 (+https://healthturkiye.gov.tr)"}

HEALTH_FILTER_RE = re.compile(
    r"(turk|türk|istanbul|ankara|antalya|sağlık|saglik|ushas|uşhaş|healthturkiye|health\s*tourism|"
    r"medical\s*tourism|dental|implant|hair\s*transplant|cosmetic|clinic|hospital|tüska|tuska|jci|"
    r"zahn|schönheits|haartransplantation|medizintourismus|السياحة\s*العلاجية|زراعة\s*الشعر|تركيا|"
    r"медицинский\s*туризм|турци|گردشگری\s*سلامت|ترکیه)",
    re.IGNORECASE,
)


def now_utc() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def load_json(name: str) -> dict:
    with open(os.path.join(DATA_DIR, name), "r", encoding="utf-8") as f:
        return json.load(f)


def save_json(name: str, obj: dict) -> None:
    path = os.path.join(DATA_DIR, name)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)


def fetch_world_bank(pdata: dict) -> dict:
    isos = ";".join(c["iso3"] for c in pdata["countries"])
    inds = pdata["apiConfig"]["worldBankWdi"]["indicators"]
    out = {}
    for key, code in inds.items():
        url = f"https://api.worldbank.org/v2/country/{isos}/indicator/{code}?format=json&mrv=6&per_page=250"
        try:
            r = requests.get(url, headers=HEADERS, timeout=20)
            r.raise_for_status()
            payload = r.json()
            rows = payload[1] if isinstance(payload, list) and len(payload) > 1 and isinstance(payload[1], list) else []
            best = {}
            for row in rows:
                iso = row.get("countryiso3code")
                val = row.get("value")
                if not iso or val is None:
                    continue
                yr = int(row.get("date") or 0)
                if iso not in best or yr > best[iso]["year"]:
                    best[iso] = {"val": float(val), "year": yr}
            for iso, rec in best.items():
                out.setdefault(iso, {})
                out[iso][key] = round(rec["val"], 2)
                out[iso][f"{key}Year"] = rec["year"]
        except Exception as exc:
            print(f"[WARN] World Bank {code} failed: {exc}")
    return out


def fetch_live_fx() -> dict:
    fx_out = {"base": "USD", "rates": {"USD": 1.0, "TRY": None, "EUR": None, "GBP": None}, "updatedAt": None}
    try:
        r = requests.get("https://open.er-api.com/v6/latest/USD", headers=HEADERS, timeout=15)
        r.raise_for_status()
        j = r.json()
        rates = j.get("rates", {})
        for cur in ("TRY", "EUR", "GBP"):
            if cur in rates:
                fx_out["rates"][cur] = round(float(rates[cur]), 4)
        fx_out["updatedAt"] = j.get("time_last_update_utc")
    except Exception as exc:
        print(f"[WARN] FX fetch failed: {exc}")
    return fx_out


def clean_html(text: str) -> str:
    if not text:
        return ""
    stripped = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", stripped).strip()[:240]


def fetch_rss_news(pdata: dict, existing_news: dict) -> dict:
    items = []
    seen_urls = set()

    # 1. Turkish official & sector news lane
    tr_feeds = pdata.get("turkishNewsFeeds", [])
    for feed in tr_feeds:
        try:
            r = requests.get(feed["url"], headers=HEADERS, timeout=15)
            parsed = feedparser.parse(r.content)
            for entry in parsed.entries[:8]:
                title = (entry.get("title") or "").strip()
                link = (entry.get("link") or "").strip()
                if not title or not link or link in seen_urls:
                    continue
                if "google.com" not in feed["url"] and not HEALTH_FILTER_RE.search(title):
                    continue
                seen_urls.add(link)
                pub = entry.get("published") or entry.get("updated") or now_utc()[:10]
                items.append({
                    "title": title,
                    "source": feed["name"],
                    "url": link,
                    "published": pub[:25],
                    "lang": feed.get("lang", "TR"),
                    "lane": "turkiye",
                    "summary": clean_html(entry.get("summary") or entry.get("description") or "")
                })
        except Exception as exc:
            print(f"[WARN] TR RSS {feed['name']} failed: {exc}")

    # 2. International 5-language RSS feeds from verified report directory
    for lang_obj in pdata["reputationRadar"]["languages"]:
        lcode = lang_obj["code"]
        lang_hits = 0
        for feed in lang_obj["rssFeeds"]:
            if lang_hits >= 6:
                break
            if feed.get("type") == "RSS Hub":
                continue
            try:
                r = requests.get(feed["url"], headers=HEADERS, timeout=15)
                parsed = feedparser.parse(r.content)
                for entry in parsed.entries[:15]:
                    title = (entry.get("title") or "").strip()
                    link = (entry.get("link") or "").strip()
                    summary = clean_html(entry.get("summary") or entry.get("description") or "")
                    if not title or not link or link in seen_urls:
                        continue
                    # Require relevance match for general news feeds
                    is_scoped = "news.google.com" in feed["url"] or "gov.uk/foreign-travel-advice" in feed["url"]
                    if not is_scoped and not HEALTH_FILTER_RE.search(title + " " + summary):
                        continue
                    seen_urls.add(link)
                    pub = entry.get("published") or entry.get("updated") or now_utc()[:10]
                    items.append({
                        "title": title,
                        "source": feed["name"],
                        "url": link,
                        "published": pub[:25],
                        "lang": lcode,
                        "lane": "international",
                        "summary": summary
                    })
                    lang_hits += 1
                    if lang_hits >= 6:
                        break
            except Exception as exc:
                print(f"[WARN] Intl RSS {feed['name']} failed: {exc}")

    # Keep starter verified milestones if live RSS returned very few relevant matches
    if len(items) < 4:
        for fallback_item in existing_news.get("items", []):
            if fallback_item["url"] not in seen_urls:
                items.append(fallback_item)
                seen_urls.add(fallback_item["url"])

    return {
        "generatedAt": now_utc(),
        "liveSynced": True,
        "note": "Automatically refreshed via GitHub Actions (Turkish official/AA + International RSS feeds).",
        "items": items[:40]
    }


def fetch_gdelt_surges(pdata: dict, existing_alerts: dict) -> dict:
    surges = {}
    endpoint = pdata["apiConfig"]["gdeltDoc2"]["endpoint"]
    for idx, lang_obj in enumerate(pdata["reputationRadar"]["languages"]):
        code = lang_obj["code"]
        if idx > 0:
            time.sleep(5.5)  # Respect GDELT DOC 2.0 ~1 req / 5s limit
        query = lang_obj["gdeltQuery"]
        url = f"{endpoint}?query={quote_plus(query)}&mode=ArtList&maxrecords=15&format=json&sort=DateDesc"
        try:
            r = requests.get(url, headers=HEADERS, timeout=18)
            if r.status_code == 200:
                j = r.json()
                arts = j.get("articles") or []
                status = "elevated" if len(arts) >= 8 else ("active" if len(arts) >= 3 else "calm")
                surges[code] = {
                    "articleCount": len(arts),
                    "status": status,
                    "latestArticles": [
                        {
                            "title": a.get("title", ""),
                            "url": a.get("url", ""),
                            "domain": a.get("domain", ""),
                            "seendate": a.get("seendate", ""),
                            "sourcecountry": a.get("sourcecountry", "")
                        }
                        for a in arts[:8]
                    ]
                }
            else:
                print(f"[WARN] GDELT {code} HTTP {r.status_code}")
                surges[code] = existing_alerts.get("surgeMetricsByLang", {}).get(code, {"articleCount": 0, "status": "throttled", "latestArticles": []})
        except Exception as exc:
            print(f"[WARN] GDELT {code} failed: {exc}")
            surges[code] = existing_alerts.get("surgeMetricsByLang", {}).get(code, {"articleCount": 0, "status": "offline", "latestArticles": []})

    return {
        "generatedAt": now_utc(),
        "liveSynced": True,
        "activeAlerts": existing_alerts.get("activeAlerts", []),
        "surgeMetricsByLang": surges
    }


def main():
    pdata = load_json("platform_data.json")
    existing_news = load_json("news_live.json")
    existing_alerts = load_json("alerts_live.json")

    wb = fetch_world_bank(pdata)
    fx = fetch_live_fx()
    index_payload = {
        "generatedAt": now_utc(),
        "source": "Live GitHub Actions Sync (World Bank WDI v2 + open.er-api.com)",
        "liveSynced": bool(wb),
        "fx": fx,
        "indicatorsByIso3": wb
    }
    save_json("index_live.json", index_payload)
    print(f"[OK] index_live.json written ({len(wb)} countries, TRY={fx['rates'].get('TRY')})")

    news_payload = fetch_rss_news(pdata, existing_news)
    save_json("news_live.json", news_payload)
    print(f"[OK] news_live.json written ({len(news_payload['items'])} items)")

    alerts_payload = fetch_gdelt_surges(pdata, existing_alerts)
    save_json("alerts_live.json", alerts_payload)
    print("[OK] alerts_live.json written")


if __name__ == "__main__":
    main()
