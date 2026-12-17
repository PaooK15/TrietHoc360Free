import json
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent.parent
q_source = (root / "data" / "questions.js").read_text(encoding="utf-8")

# Extract CHAPTERS, EXAM_MATRIX, QUESTIONS arrays/objects via regex + json parsing?
# Since questions.js is clean JS (double-quoted keys/strings except a few unquoted object keys),
# let's parse it cleanly or convert JS object keys to JSON for strict validation.
def js_obj_to_json(src: str) -> str:
    # Strip line comments
    src = re.sub(r"(?m)^\s*//.*$", "", src)
    # Quote unquoted identifier keys only at start of indented property lines
    return re.sub(r"(?m)^(\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:", r'\1"\2":', src)

def extract_const(name: str):
    m = re.search(rf"const\s+{name}\s*=\s*(\{{[\s\S]*?\n  \}}|\[[\s\S]*?\n  \]);", q_source)
    assert m, f"Could not extract {name}"
    return json.loads(js_obj_to_json(m.group(1)))

CHAPTERS = extract_const("CHAPTERS")
EXAM_MATRIX = extract_const("EXAM_MATRIX")
QUESTIONS = extract_const("QUESTIONS")

assert len(CHAPTERS) == 2, f"Expected 2 chapters, got {len(CHAPTERS)}"
assert len(QUESTIONS) == 60, f"Expected 60 questions, got {len(QUESTIONS)}"

ch_map = {c["id"]: c for c in CHAPTERS}
valid_levels = {"Nhận biết", "Thông hiểu", "Vận dụng"}
seen_ids = set()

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
    assert isinstance(q["explain"], str) and len(q["explain"].strip()) > 15, f"Missing explain on {qid}"

assert EXAM_MATRIX["total"] == 50, "EXAM_MATRIX total must be 50"
matrix_sum = 0
for row in EXAM_MATRIX["rows"]:
    matrix_sum += row["total"]
    assert row["nb"] + row["th"] + row["vd"] == row["total"], f"Row mismatch ch {row['chapter']}"
    nb_cnt = sum(1 for q in QUESTIONS if q["chapter"] == row["chapter"] and q["level"] == "Nhận biết")
    th_cnt = sum(1 for q in QUESTIONS if q["chapter"] == row["chapter"] and q["level"] == "Thông hiểu")
    vd_cnt = sum(1 for q in QUESTIONS if q["chapter"] == row["chapter"] and q["level"] == "Vận dụng")
    assert nb_cnt >= row["nb"], f"Ch {row['chapter']} NB insufficient: {nb_cnt} < {row['nb']}"
    assert th_cnt >= row["th"], f"Ch {row['chapter']} TH insufficient: {th_cnt} < {row['th']}"
    assert vd_cnt >= row["vd"], f"Ch {row['chapter']} VD insufficient: {vd_cnt} < {row['vd']}"

assert matrix_sum == 50, f"Matrix sum must be 50, got {matrix_sum}"

forbidden = ["mã học viên", "nạp tiền", "mua mã", "mở khóa trọn bộ", "50k", "60k"]
for rel in ["index.html", "style.css", "app.js", "data/questions.js"]:
    txt = (root / rel).read_text(encoding="utf-8").lower()
    for term in forbidden:
        assert term not in txt, f"Forbidden term '{term}' found in {rel}"

print("ALL VALIDATION CHECKS PASSED: 60 questions, 50-question exam matrix verified, 0 paywall strings.")
