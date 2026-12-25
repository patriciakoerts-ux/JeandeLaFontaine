"""Download de echte foto's uit fotos.json van Wikimedia Commons en schrijf de bronvermelding naar img/foto/bronnen.json.
Gebruik (vanuit de projectmap):  python tools/haal_fotos.py
Nodig: internettoegang tot commons.wikimedia.org en upload.wikimedia.org."""
import json, os, sys, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "JeandeLaFontaine-onderwijsapp/1.0 (educatief project)"}
def api(**p):
    p.update(format="json")
    with urllib.request.urlopen(urllib.request.Request(API + "?" + urllib.parse.urlencode(p), headers=UA), timeout=60) as r: return json.load(r)
def zoek(q):
    r = api(action="query", list="search", srsearch=q + " filetype:bitmap", srnamespace=6, srlimit=5)
    hits = r.get("query", {}).get("search", [])
    return hits[0]["title"][5:] if hits else None
def info(name, width):
    r = api(action="query", titles="File:" + name, prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=width)
    page = next(iter(r["query"]["pages"].values()))
    ii = page["imageinfo"][0]; m = ii.get("extmetadata", {})
    g = lambda k: (m.get(k, {}) or {}).get("value", "")
    return ii.get("thumburl") or ii["url"], {"bestand": name, "pagina": ii.get("descriptionurl"), "maker": g("Artist"), "licentie": g("LicenseShortName")}
def main():
    cfg = json.load(open(os.path.join(ROOT, "tools", "fotos.json"), encoding="utf-8"))
    bronnen = {}
    for groep, width in (("fotos", 1600), ("illustraties", 1200), ("panoramas_360", 4096)):
        for f in cfg.get(groep, []):
            name = f.get("file") or zoek(f["zoek"])
            if not name: print("GEEN TREFFER:", f); continue
            try:
                url, meta = info(name, width)
                dest = os.path.join(ROOT, f["doel"]); os.makedirs(os.path.dirname(dest), exist_ok=True)
                with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r, open(dest, "wb") as o: o.write(r.read())
                bronnen[f["doel"]] = meta; print("OK ", f["doel"], "<-", name)
            except Exception as e: print("FOUT", f["doel"], name, e)
    json.dump(bronnen, open(os.path.join(ROOT, "img", "foto", "bronnen.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if __name__ == "__main__": main()
