#!/usr/bin/env python3
"""Correct confirmed duplicated ``te`` in Trilingüe Editado forms."""

from __future__ import annotations

import gzip
import json
import os
import tempfile
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parents[1] / "data/data.jsonl.gz"
SOURCE = "153? Trilingüe"
EXPECTED = {
    "153-trilingue:009395": "ninotepotlamía",
    "153-trilingue:009396": "ninotepotlamía",
    "153-trilingue:008751": "ninoteilhuía",
    "153-trilingue:008752": "ninoteilhuía",
    "153-trilingue:008753": "ninoteílhuia",
    "153-trilingue:008851": "ninotémaca",
    "153-trilingue:008854": "ninotemachía",
    "153-trilingue:008856": "ninotemachicáca",
    "153-trilingue:008887": "ninotemalmáça",
    "153-trilingue:009259": "ninotepanitía",
    "153-trilingue:009260": "ninotepanitía",
    "153-trilingue:009359": "ninotepiltzintia",
    "153-trilingue:009360": "ninotepiltzintia",
    "153-trilingue:009361": "ninotepiltzintia",
    "153-trilingue:009557": "ninotequipachoa",
    "153-trilingue:008789": "ninoteixpauia",
    "153-trilingue:008829": "ninotelchíua",
    "153-trilingue:008832": "ninotelchiua",
    "153-trilingue:009004": "ninotencauallámaca",
    "153-trilingue:009024": "ninotenquahutilia",
    "153-trilingue:009555": "ninotequi ozcóa",
    "153-trilingue:010100": "ninoteucluitlate tzontía",
}
CORRECTIONS = {
    "153-trilingue:009395": ("motetepotlamia", "motepotlamia"),
    "153-trilingue:009396": ("motetepotlamia", "motepotlamia"),
    "153-trilingue:008751": ("moteteilhuia", "moteilhuia"),
    "153-trilingue:008752": ("moteteilhuia", "moteilhuia"),
    "153-trilingue:008753": ("moteteilhuia", "moteilhuia"),
    "153-trilingue:008851": ("motetemaca", "motemaca"),
    "153-trilingue:008854": ("motetemachia", "motemachia"),
    "153-trilingue:008856": ("motetemachicaca", "motemachicaca"),
    "153-trilingue:008887": ("motetemalmaca", "motemalmaca"),
    "153-trilingue:009259": ("motetepanitia", "motepanitia"),
    "153-trilingue:009260": ("motetepanitia", "motepanitia"),
    "153-trilingue:009359": ("motetepiltzintia", "motepiltzintia"),
    "153-trilingue:009360": ("motetepiltzintia", "motepiltzintia"),
    "153-trilingue:009361": ("motetepiltzintia", "motepiltzintia"),
    "153-trilingue:009557": ("motetequipachoa", "motequipachoa"),
    "153-trilingue:008789": ("moteteixpahuia", "moteixpahuia"),
    "153-trilingue:008829": ("motetelchihua", "motelchihua"),
    "153-trilingue:008832": ("motetelchihua", "motelchihua"),
    "153-trilingue:009004": ("motetencahuallamaca", "motencahuallamaca"),
    "153-trilingue:009024": ("motetencuauhtilia", "motencuauhtilia"),
    "153-trilingue:009555": ("motetequiozcoa", "motequiozcoa"),
    "153-trilingue:010100": ("moteteuchuitlatetzontia", "moteuchuitlatetzontia"),
}


def main() -> None:
    rows: list[dict] = []
    found: set[str] = set()
    with gzip.open(DATA_PATH, "rt", encoding="utf-8") as handle:
        for line in handle:
            row = json.loads(line)
            record_id = row.get("record_id")
            if record_id in EXPECTED:
                if row.get("Fuente") != SOURCE or row.get("Original") != EXPECTED[record_id]:
                    raise ValueError(f"Unexpected identity for {record_id}")
                old, new = CORRECTIONS[record_id]
                if row.get("Editado") not in {old, new}:
                    raise ValueError(f"Unexpected Editado value for {record_id}: {row.get('Editado')!r}")
                row["Editado"] = new
                found.add(record_id)
            rows.append(row)
    if found != set(EXPECTED):
        raise ValueError(f"Expected both records; found {sorted(found)}")

    temporary = DATA_PATH.with_name(f".{DATA_PATH.name}.tmp")
    try:
        with gzip.open(temporary, "wt", encoding="utf-8", newline="\n") as handle:
            for row in rows:
                handle.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + "\n")
        os.replace(temporary, DATA_PATH)
    finally:
        temporary.unlink(missing_ok=True)
    print(f"Corrected {len(found)} Trilingüe records.")


if __name__ == "__main__":
    main()
