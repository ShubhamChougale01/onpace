#!/usr/bin/env python3
"""Generate the placeholder PDFs linked from Corporate Responsibility (stdlib only, no copied documents).

Run: python3 scripts/generate_placeholder_pdfs.py   (or `make pdfs`)
Text comes from backend/app/seed/policies.json so the downloads never drift from the page copy.
"""

import json
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "frontend" / "public" / "downloads"
POLICIES = json.loads((ROOT / "backend/app/seed/policies.json").read_text(encoding="utf-8"))
NOTE = "Placeholder document for the onpace prototype. Demo content, not legal advice."


def esc(s: str) -> str:
    s = s.replace("’", "'").replace("—", "-").replace("–", "-").replace("“", '"').replace("”", '"')
    s = s.encode("latin-1", "replace").decode("latin-1")
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def build_pdf(title: str, blocks: list[tuple[str, str]]) -> bytes:
    """blocks: (style, text) where style is 'h1' | 'h2' | 'p'. Returns PDF bytes (Letter, Helvetica, auto page breaks)."""
    sizes = {"h1": (20, 26, "F2", 70), "h2": (13, 20, "F2", 90), "p": (11, 15, "F1", 95)}
    pages: list[list[str]] = [[]]
    y = 740
    for style, text in blocks:
        size, lead, font, width = sizes[style]
        for line in textwrap.wrap(text, width) or [""]:
            if y < 70:
                pages.append([])
                y = 740
            pages[-1].append(f"BT /{font} {size} Tf 56 {y} Td ({esc(line)}) Tj ET")
            y -= lead
        y -= 6 if style == "p" else 2
    objs: list[bytes] = []

    def add(b: str) -> int:
        objs.append(b.encode("latin-1"))
        return len(objs)

    add("<< /Type /Catalog /Pages 2 0 R >>")  # 1
    add("")  # 2 placeholder, filled once page ids are known
    add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")  # 3 = F1
    add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")  # 4 = F2
    kids = []
    for lines in pages:
        stream = "\n".join(lines)
        cid = add(f"<< /Length {len(stream.encode('latin-1'))} >>\nstream\n{stream}\nendstream")
        pid = add(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents {cid} 0 R "
            "/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>"
        )
        kids.append(f"{pid} 0 R")
    objs[1] = f"<< /Type /Pages /Kids [{' '.join(kids)}] /Count {len(kids)} >>".encode("latin-1")
    info = add(f"<< /Title ({esc(title)}) /Producer (onpace placeholder generator) >>")
    out = bytearray(b"%PDF-1.4\n")
    offsets = []
    for i, body in enumerate(objs, 1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n".encode() + body + b"\nendobj\n"
    xref = len(out)
    out += f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode()
    for off in offsets:
        out += f"{off:010d} 00000 n \n".encode()
    out += f"trailer\n<< /Size {len(objs) + 1} /Root 1 0 R /Info {info} 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
    return bytes(out)


def section(slug: str, sid: str) -> dict:
    p = next(p for p in POLICIES if p["slug"] == slug)
    return next(s for s in p["sections"] if s["id"] == sid)


def code_of_conduct() -> bytes:
    s = section("corporate-responsibility", "code-of-conduct")
    blocks = [("h1", "onpace Code of Conduct"), ("p", NOTE)]
    blocks += [(k, t) for sub in s["subs"] for k, t in (("h2", sub["title"]), ("p", sub["body"]))]
    return build_pdf("onpace Code of Conduct", blocks)


def modern_slavery_report() -> bytes:
    s = section("corporate-responsibility", "modern-slavery-act")
    blocks = [("h1", "onpace Modern Slavery Act Transparency Report"), ("p", NOTE), ("h2", "Our commitment")]
    blocks += [("p", t) for t in s["body"]]
    blocks += [
        ("h2", "What this document would contain"),
        ("p", "In a live deployment this report would describe our structure and supply chains, our policies, the risks we "
              "assessed, due diligence steps, staff training and how we measure effectiveness."),
    ]
    return build_pdf("onpace Modern Slavery Act Transparency Report", blocks)


FILES = {"onpace-code-of-conduct.pdf": code_of_conduct, "onpace-modern-slavery-report.pdf": modern_slavery_report}

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, make in FILES.items():
        (OUT / name).write_bytes(make())
        print("wrote", OUT / name)
