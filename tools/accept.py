#!/usr/bin/env python3
"""incoming/ mein jo bhi folder ya zip dalo, khud accept ho jata hai.
Zip/folder ke naam se hi Toolkit mein usi naam ka button lag jata hai,
koi coding nahi karni parti. Andar ki black/red design page bhi khud
ban jati hai. Sirf repo owner push kar sakta hai. Hacking naam reject."""
import html, json, os, re, shutil, zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
INCOMING = os.path.join(ROOT, "incoming")
DOCS = os.path.join(ROOT, "docs", "features")
FEATURES = os.path.join(ROOT, "features.json")
PAGES = "https://imranjaniii302-ui.github.io/digifix-toolkit/features"
BLOCK = ["hack", "spy", "bruter", "sms attack", "crack", "mod apk", "phish", "rat tool"]

def slug(name):
    s = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    return s or "feature"

def pretty(name):
    base = re.sub(r"\.zip$", "", name, flags=re.I)
    base = re.sub(r"[-_]+", " ", base).strip()
    return base.upper() or "FEATURE"

def load():
    try:
        with open(FEATURES) as f: return json.load(f)
    except Exception:
        return []

def blocked(text):
    low = text.lower()
    return any(b in low for b in BLOCK)

def safe_extract(zpath, dest):
    with zipfile.ZipFile(zpath) as z:
        for info in z.infolist():
            target = os.path.abspath(os.path.join(dest, info.filename))
            if not target.startswith(os.path.abspath(dest)):
                continue
            if info.is_dir():
                os.makedirs(target, exist_ok=True)
            else:
                os.makedirs(os.path.dirname(target), exist_ok=True)
                with z.open(info) as src, open(target, "wb") as out:
                    shutil.copyfileobj(src, out)

def find_root(dest):
    # zip ke andar ek hi folder ho to wahi asal root hai
    entries = [e for e in os.listdir(dest) if not e.startswith(".")]
    if len(entries) == 1 and os.path.isdir(os.path.join(dest, entries[0])):
        inner = os.path.join(dest, entries[0])
        if os.path.exists(os.path.join(inner, "index.html")):
            return inner
    return dest

def make_page(dest, title):
    """index.html na ho to black/red design page khud banao."""
    if os.path.exists(os.path.join(dest, "index.html")):
        return
    files = []
    for base, _d, names in os.walk(dest):
        for n in sorted(names):
            if n == "feature.json": continue
            rel = os.path.relpath(os.path.join(base, n), dest)
            files.append(rel)
    links = "".join(
        f'<a class="btn" href="{html.escape(f)}">{html.escape(os.path.basename(f))}</a>'
        for f in files) or '<p class="sub">Coming soon</p>'
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><style>
body{{margin:0;background:#050508;color:#fff;font-family:Arial,sans-serif;text-align:center}}
h1{{color:#ff232d;font-size:38px;margin:44px 16px 6px;letter-spacing:1px}}
.sub{{color:#ddd;margin:0 16px 26px}}
.ring{{width:150px;height:150px;border:8px solid #ff232d;border-radius:50%;
margin:26px auto;display:flex;align-items:center;justify-content:center;
font-size:84px;font-weight:bold;color:#ff232d}}
.btn{{display:block;max-width:520px;margin:14px auto;padding:18px;background:#c8121c;
color:#fff;text-decoration:none;font-weight:bold;font-size:19px;border-radius:14px}}
footer{{color:#888;padding:30px}}</style></head><body>
<div class="ring">D</div><h1>{html.escape(title)}</h1>
<p class="sub">digifix studio</p>{links}<footer>digifix Toolkit</footer>
</body></html>"""
    with open(os.path.join(dest, "index.html"), "w") as f:
        f.write(page)

def main():
    features = load()
    by_name = {f["name"].upper(): f for f in features}
    changed = False
    if not os.path.isdir(INCOMING):
        print("no incoming"); return
    os.makedirs(DOCS, exist_ok=True)
    for entry in sorted(os.listdir(INCOMING)):
        if entry.startswith(".") or entry.lower() == "readme.md":
            continue
        p = os.path.join(INCOMING, entry)
        title = pretty(entry)
        if blocked(title):
            print("rejected:", title); continue
        # delete wala feature.json
        raw = None
        dest = os.path.join(DOCS, slug(title))
        tmp = dest + "-tmp"
        if os.path.isdir(tmp): shutil.rmtree(tmp)
        os.makedirs(tmp)
        try:
            if os.path.isdir(p):
                shutil.copytree(p, tmp, dirs_exist_ok=True)
            elif entry.lower().endswith(".zip"):
                safe_extract(p, tmp)
            else:
                shutil.copy(p, tmp)
        except Exception as e:
            print("skip", entry, e); shutil.rmtree(tmp, ignore_errors=True); continue
        root = find_root(tmp)
        fj = os.path.join(root, "feature.json")
        if os.path.exists(fj):
            try:
                with open(fj) as f: raw = json.load(f)
            except Exception:
                raw = None
        if isinstance(raw, dict) and raw.get("delete"):
            name = str(raw["delete"]).strip().upper()
            if name in by_name:
                del by_name[name]; changed = True; print("deleted:", name)
            shutil.rmtree(tmp, ignore_errors=True); continue
        # naam zip/folder se, feature.json ho to us ka naam/link pehle
        url = f"{PAGES}/{slug(title)}/"
        desc = "digifix studio"
        if isinstance(raw, dict):
            if raw.get("name"): title = str(raw["name"]).strip().upper()
            if raw.get("desc"): desc = str(raw["desc"]).strip()
            if str(raw.get("url", "")).startswith("https://"): url = raw["url"]
        if blocked(title + " " + desc + " " + url):
            print("rejected:", title); shutil.rmtree(tmp, ignore_errors=True); continue
        if os.path.isdir(dest): shutil.rmtree(dest)
        shutil.move(root, dest)
        if os.path.isdir(tmp): shutil.rmtree(tmp, ignore_errors=True)
        make_page(dest, title)
        bg = (len(by_name) % 40) + 1
        if title in by_name: bg = by_name[title].get("bg", bg)
        by_name[title] = {"name": title, "desc": desc, "url": url, "bg": bg}
        changed = True
        print("accepted:", title, "->", url)
    if changed:
        with open(FEATURES, "w") as f:
            json.dump(list(by_name.values()), f, indent=2, ensure_ascii=False)
            f.write("\n")
        print("features.json updated:", len(by_name))
    else:
        print("no change")

if __name__ == "__main__":
    main()
