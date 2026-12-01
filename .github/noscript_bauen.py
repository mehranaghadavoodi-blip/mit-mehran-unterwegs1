"""Baut die Reiseliste im <noscript>-Block von index.html neu aus reisen.json.

Diese Liste sehen Google und Browser ohne JavaScript.
Aufruf nach jeder Änderung an reisen.json:  python3 .github/noscript_bauen.py
"""
import html
import json
import re
import urllib.parse
from pathlib import Path

root = Path(__file__).resolve().parent.parent
page = (root / "index.html").read_text(encoding="utf-8")
trips = json.loads((root / "reisen.json").read_text(encoding="utf-8"))

# Deutsche Ländernamen aus der Seite selbst (erster Eintrag vor dem |)
names = dict(re.findall(r"\b([A-Z]{2}):\{nm:'([^|']*)", page))

parts = ['<noscript><div style="padding:16px"><h2>Reisen</h2>']
for country in trips:
    cc = country["cc"]
    parts.append(f"<h3>{html.escape(names.get(cc, cc))}</h3><ul>")
    for t in country.get("trips", []):
        title = t.get("t", "")
        url = t.get("u") or (
            "https://youtube.com/@mitmehranunterwegs/search?query="
            + urllib.parse.quote_plus(title)
        )
        parts.append(
            f'<li><a href="{html.escape(url)}">{html.escape(title)}</a> '
            f'{html.escape(t.get("d", ""))}</li>'
        )
    parts.append("</ul>")
parts.append("</div></noscript>")
block = "".join(parts)

new_page, count = re.subn(r"<noscript>.*?</noscript>", lambda m: block, page, count=1, flags=re.S)
if count != 1:
    raise SystemExit("Kein <noscript>-Block gefunden – nichts geändert.")
(root / "index.html").write_text(new_page, encoding="utf-8")
print(f"noscript-Liste neu gebaut: {len(trips)} Länder.")
