"""Reproduce the article's tables from decisions.csv, using Python 3.10+."""
import csv
import hashlib
from collections import Counter
from pathlib import Path

path = Path(__file__).with_name("decisions.csv")
if hashlib.sha256(path.read_bytes().replace(b"\r\n", b"\n")).hexdigest() != "3588de2e15e76875bda82bf65bfd816586ec4b53514fa18927395a666a3f6fe0":
    raise ValueError("The case table differs from the editorial version.")
with path.open(newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
history = [r for r in rows if r["set"] == "history"]
practice = [r for r in rows if r["set"] == "practice"]
models = ("qwen", "gemma")
orders = ("forward", "reverse")
fields = [m+"_"+o for m in models for o in orders]
if (len(history), len(practice), len({r["case"] for r in rows})) != (94,6,100):
    raise ValueError("Unexpected number of cases")
if any(r[k] not in ("C","R","U") for r in rows for k in ["reference"]+fields):
    raise ValueError("Unexpected label")
def both(r,m):
    return all(r[m+"_"+o] == r["reference"] for o in orders)
print("Historical reference", Counter(r["reference"] for r in history))
for m in models:
    f, b = [m+"_"+o for o in orders]
    print(m)
    for k in [f,b]:
        print("  ", k, "matched", sum(r[k]==r["reference"] for r in history), "of",len(history))
    print("   stable",sum(r[f]==r[b] for r in history))
    print("   correct twice by class", Counter(r["reference"] for r in history if both(r,m)))
    print("   controls correct twice",sum(both(r,m) for r in practice))
print("Double matches (Qwen, Gemma)",Counter((both(r,"qwen"),both(r,"gemma")) for r in history))
print("Incomplete evidence")
for r in history:
    if r["reference"]=="U":
        print(r["case"],*(r[k] for k in fields))
rules = {
    "Qwen first": lambda r:r["qwen_forward"]!="U",
    "Qwen repeats": lambda r:r["qwen_forward"]==r["qwen_reverse"]!="U",
    "Unanimous": lambda r:len({r[k] for k in fields})==1 and r["qwen_forward"]!="U",
    "Uncut only": lambda r:r["excerpt"]=="full" and r["qwen_forward"]!="U",
}
for name, keep in rules.items():
    chosen=[r for r in history if keep(r)]
    errors=[r["case"] for r in chosen if r["qwen_forward"]!=r["reference"]]
    print(name, "issued",len(chosen),"deferred",len(history)-len(chosen),
          "unsupported",len(errors),"cases",errors)
