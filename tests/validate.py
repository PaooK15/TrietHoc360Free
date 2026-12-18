from collections import Counter
import json
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent.parent
q_source = (root / "data" / "questions.js").read_text(encoding="utf-8")


def js_obj_to_json(src: str) -> str:
    src = re.sub(r"(?m)^\s*//.*$", "", src)
    return re.sub(r"(?m)^(\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:", r'\1"\2":', src)


def extract_const(name: str):
    m = re.search(rf"const\s+{name}\s*=\s*(\{{[\s\S]*?\n  \}}|\[[\s\S]*?\n  \]);", q_source)
    assert m, f"Could not extract {name}"
    return json.loads(js_obj_to_json(m.group(1)))


CLOS = extract_const("CLOS")
CHAPTERS = extract_const("CHAPTERS")
EXAM_MATRIX = extract_const("EXAM_MATRIX")
QUESTIONS = extract_const("QUESTIONS")

expected_clos = ["CLO1", "CLO2", "CLO3", "CLO5"]
assert [c["id"] for c in CLOS] == expected_clos, f"Unexpected CLOS: {CLOS}"

assert len(CHAPTERS) == 3, f"Expected 3 chapters, got {len(CHAPTERS)}"
all_topics = [t for ch in CHAPTERS for t in ch["topics"]]
assert len(all_topics) == 10, f"Expected 10 topics (1.1-3.5), got {len(all_topics)}"
assert len(QUESTIONS) == 150, f"Expected 150 questions, got {len(QUESTIONS)}"

ch_map = {c["id"]: c for c in CHAPTERS}
valid_levels = set(expected_clos)
seen_ids = set()
answer_dist = Counter()

for q in QUESTIONS:
    qid = q["id"]
    assert isinstance(qid, str) and qid, "Invalid id"
    assert qid not in seen_ids, f"Duplicate id: {qid}"
    seen_ids.add(qid)

    ch = ch_map.get(q["chapter"])
    assert ch is not None, f"Unknown chapter on {qid}"
    assert q["topic"] in ch["topics"], f"Invalid topic '{q['topic']}' on {qid}"
    assert q["level"] in valid_levels, f"Invalid level '{q['level']}' on {qid}"
    assert isinstance(q["question"], str) and len(q["question"].strip()) > 10, f"Empty question on {qid}"

    opts = q["options"]
    assert isinstance(opts, list) and len(opts) == 4, f"Must have 4 options on {qid}"
    trimmed = {str(o).strip() for o in opts}
    assert len(trimmed) == 4 and "" not in trimmed, f"Options must be 4 distinct non-empty strings on {qid}"

    ans = q["answer"]
    assert isinstance(ans, int) and 0 <= ans <= 3, f"Invalid answer index on {qid}"
    answer_dist[ans] += 1
    assert isinstance(q["explain"], str) and len(q["explain"].strip()) > 15, f"Missing explain on {qid}"

for idx in range(4):
    assert answer_dist[idx] >= 20, f"Answer distribution skewed for index {idx}: {answer_dist}"

# Verify every topic has >= 10 questions and covers all 4 CLOs
for topic in all_topics:
    t_qs = [q for q in QUESTIONS if q["topic"] == topic]
    assert len(t_qs) >= 10, f"Topic '{topic}' has too few questions: {len(t_qs)}"
    t_clos = {q["level"] for q in t_qs}
    assert t_clos == valid_levels, f"Topic '{topic}' missing CLOs: {valid_levels - t_clos}"

# Verify GE4091 matrix specs and 3x bank coverage per cell
expected_rows = {
    1: (4, 3, 2, 1, 10),
    2: (8, 6, 4, 2, 20),
    3: (8, 6, 4, 2, 20),
}
assert EXAM_MATRIX["total"] == 50, "EXAM_MATRIX total must be 50"
assert EXAM_MATRIX["durationMinutes"] == 60, "EXAM_MATRIX durationMinutes must be 60"
assert len(EXAM_MATRIX["rows"]) == 3, "EXAM_MATRIX must have 3 rows"

matrix_sum = 0
for row in EXAM_MATRIX["rows"]:
    ch_id = row["chapter"]
    exp = expected_rows[ch_id]
    actual = (row["clo1"], row["clo2"], row["clo3"], row["clo5"], row["total"])
    assert actual == exp, f"Matrix row mismatch for ch {ch_id}: got {actual}, expected {exp}"
    assert row["clo1"] + row["clo2"] + row["clo3"] + row["clo5"] == row["total"]
    matrix_sum += row["total"]

    for clo_key, clo_id in [("clo1", "CLO1"), ("clo2", "CLO2"), ("clo3", "CLO3"), ("clo5", "CLO5")]:
        cnt = sum(1 for q in QUESTIONS if q["chapter"] == ch_id and q["level"] == clo_id)
        need = row[clo_key]
        assert cnt >= need * 3, f"Ch {ch_id} {clo_id} below 3x matrix: {cnt} < {need * 3}"

assert matrix_sum == 50, f"Matrix sum must be 50, got {matrix_sum}"

forbidden = ["mã học viên", "nạp tiền", "mua mã", "mở khóa trọn bộ", "50k", "60k", "40% nb", "2 chương"]
for rel in ["index.html", "style.css", "app.js", "data/questions.js"]:
    txt = (root / rel).read_text(encoding="utf-8").lower()
    for term in forbidden:
        assert term not in txt, f"Forbidden/stale term '{term}' found in {rel}"

print(
    "ALL VALIDATION CHECKS PASSED: 150 questions across 3 chapters & 10 topics, "
    f"GE4091 50-question matrix verified (3x coverage), answer distribution={dict(sorted(answer_dist.items()))}."
)
