import json
import re
from pathlib import Path

import pytest

ROOT = Path(__file__).parents[2]
POLICIES = json.loads((ROOT / "backend/app/seed/policies.json").read_text(encoding="utf-8"))
DOWNLOADS = ROOT / "frontend/public/downloads"


def downloads():
    return [(p["slug"], d["file"]) for p in POLICIES for s in p["sections"] for d in s.get("downloads", [])]


def test_every_policy_section_has_unique_id_title_and_content():
    for p in POLICIES:
        ids = [s["id"] for s in p["sections"]]
        assert len(ids) == len(set(ids)), p["slug"]
        for s in p["sections"]:
            assert s["title"]
            assert s.get("body") or s.get("subs") or s.get("bullets"), (p["slug"], s["id"])


def test_aoda_has_the_documented_subsections():
    aoda = next(p for p in POLICIES if p["slug"] == "aoda")
    by = {s["id"]: s for s in aoda["sections"]}
    assert len(by["customer-service-policy"]["subs"]) == 9
    assert len(by["employment-policy"]["subs"]) == 8
    assert {s["title"] for s in by["meeting-the-requirements"]["subs"]} == {"Training", "Best Practices", "Procurement"}


def test_legal_pages_carry_the_demo_notice():
    for slug in ("privacy", "terms"):
        note = next(p for p in POLICIES if p["slug"] == slug)["note"]
        assert "not legal advice" in note.lower()


def test_corporate_responsibility_has_required_topics_and_two_downloads():
    cr = next(p for p in POLICIES if p["slug"] == "corporate-responsibility")
    required = {"supplier-diversity", "modern-slavery-act", "ethics-compliance", "code-of-conduct"}
    assert required <= {s["id"] for s in cr["sections"]}
    assert len(downloads()) == 2


@pytest.mark.parametrize(("slug", "file"), downloads())
def test_download_exists_and_is_a_structurally_valid_pdf(slug, file):
    assert file.endswith(".pdf")
    data = (DOWNLOADS / file).read_bytes()
    assert data.startswith(b"%PDF-1.4") and data.rstrip().endswith(b"%%EOF")
    start = int(re.search(rb"startxref\n(\d+)\n", data).group(1))
    assert data[start : start + 4] == b"xref"
    n = int(re.search(rb"xref\n0 (\d+)\n", data).group(1))
    offsets = [int(m) for m in re.findall(rb"(\d{10}) 00000 n ", data)]
    assert len(offsets) == n - 1
    for i, off in enumerate(offsets, 1):  # every xref entry points at its own "N 0 obj"
        assert data[off:].startswith(f"{i} 0 obj".encode()), (file, i)
    assert b"onpace" in data and b"Placeholder" in data


def test_generator_output_matches_committed_files(tmp_path):
    import importlib.util

    spec = importlib.util.spec_from_file_location("gen", ROOT / "scripts/generate_placeholder_pdfs.py")
    gen = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(gen)
    for name, make in gen.FILES.items():
        assert make() == (DOWNLOADS / name).read_bytes(), f"{name} is stale: run `make pdfs`"
