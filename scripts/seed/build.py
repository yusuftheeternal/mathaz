"""Builds scripts/seed/questions.csv from the subject generators."""
import csv, sys, collections
import common
import riyaziyyat, fizika, kimya, azdili, ingilis

for m in (riyaziyyat, fizika, kimya, azdili, ingilis):
    m.run()


def pg_array(items):
    return "{" + ",".join('"' + i.replace("\\", "\\\\").replace('"', '\\"') + '"' for i in items) + "}"


bad = 0
for r in common.ROWS:
    if len(r["options"]) != 4 or len(set(r["options"])) != 4 or not 0 <= r["correct"] < 4 or len(r["explanation"]) < 8:
        bad += 1
        print("BAD", r)
assert bad == 0
with open("questions.csv", "w", newline="") as fh:
    w = csv.writer(fh)
    w.writerow(["subject", "topic", "difficulty", "text", "options", "correct", "explanation"])
    for r in common.ROWS:
        w.writerow([r["subject"], r["topic"], r["difficulty"], r["text"], pg_array(r["options"]), r["correct"], r["explanation"]])
c = collections.Counter((r["subject"], r["difficulty"]) for r in common.ROWS)
for k in sorted(c):
    print(k, c[k])
print(collections.Counter(r["subject"] for r in common.ROWS))
