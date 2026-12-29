"""Shared helpers for the question seed. Run build.py to produce the CSV."""
import random
from fractions import Fraction

ROWS = []
SEEN = set()
R = random.Random(2026)


def fmt(x):
    if isinstance(x, str):
        return x
    if isinstance(x, Fraction):
        if x.denominator == 1:
            return fmt(int(x))
        return f"{'−' if x < 0 else ''}{abs(x.numerator)}/{x.denominator}"
    x = round(float(x), 4)
    s = str(int(x)) if x == int(x) else f"{x:.4f}".rstrip("0").rstrip(".")
    return s.replace("-", "−").replace(".", ",")


def add(subj, topic, diff, text, correct, wrongs, expl):
    correct = str(correct)
    ws = []
    for w in wrongs:
        w = str(w)
        if w != correct and w not in ws:
            ws.append(w)
    if len(ws) < 3 or (subj, text) in SEEN:
        return False
    SEEN.add((subj, text))
    opts = [correct] + ws[:3]
    R.shuffle(opts)
    ROWS.append(dict(subject=subj, topic=topic, difficulty=diff, text=text, options=opts,
                     correct=opts.index(correct), explanation=expl))
    return True


def norm(v):
    return round(v, 4) if isinstance(v, float) else v


def numq(subj, topic, diff, text, c, cands, expl, unit=""):
    c = norm(c)
    ws = []
    for w in list(cands) + [c + 1, c - 1, c + 2, c * 2, c + 10, c + 3]:
        w = norm(w)
        if w != c and w not in ws and (w > 0 or c <= 0):
            ws.append(w)
    return add(subj, topic, diff, text, fmt(c) + unit, [fmt(w) + unit for w in ws], expl)


def gen(count, fn):
    ok = 0
    for _ in range(count * 40):
        if ok >= count:
            break
        if fn():
            ok += 1


def hand(subj, items):
    for topic, diff, text, correct, wrongs, expl in items:
        assert add(subj, topic, diff, text, correct, wrongs, expl), text
