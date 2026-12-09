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
    "153-trilingue:008559": "nitetecpiltilía",
    "153-trilingue:008659": "nitéteuia",
    "153-trilingue:008788": "nitetéixpauía",
    "153-trilingue:008790": "niteteixpávia",
    "153-trilingue:008828": "nitetelchioa",
    "153-trilingue:008830": "nitetelchíoa",
    "153-trilingue:008833": "nitetelchiua",
    "153-trilingue:008834": "nitetelchíua",
    "153-trilingue:008835": "nitetelchíoa",
    "153-trilingue:008987": "nitetenanavatília",
    "153-trilingue:009012": "nitetenqualachuia",
    "153-trilingue:009031": "nitetenéoa",
    "153-trilingue:009032": "nitetenéoa",
    "153-trilingue:009072": "nitetennamíqui",
    "153-trilingue:009101": "nitetentepezquixtía",
    "153-trilingue:009102": "nitetentepoztía",
    "153-trilingue:009108": "niteteatlapiquia",
    "153-trilingue:009110": "nitetentóma",
    "153-trilingue:009118": "nitetentzoxima",
    "153-trilingue:009185": "niteteutlatolpololtía",
    "153-trilingue:009246": "nitetepanaviltia",
    "153-trilingue:009365": "nitetepíaia",
    "153-trilingue:009367": "nitetepinía",
    "153-trilingue:009399": "niteteputzitóa",
    "153-trilingue:009424": "nitetepuzcacalouía",
    "153-trilingue:009425": "nitetepazcacalóuia",
    "153-trilingue:009446": "nitetepozuipiltía",
    "153-trilingue:009451": "nitetepozmacuauía",
    "153-trilingue:009458": "nitetepoz maquauhuía",
    "153-trilingue:009459": "nitetepuz maquauhía",
    "153-trilingue:009460": "nitetepozmaquahuixili",
    "153-trilingue:009463": "nitetepoz mecatóma",
    "153-trilingue:009554": "nitetequilíui",
    "153-trilingue:010070": "nitetetzicóa",
    "153-trilingue:010107": "niteteuctitláni",
    "153-trilingue:010115": "niteteuctlatocateneuilía",
    "153-trilingue:010232": "niteteiotía",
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
    "153-trilingue:008559": ("tetetecpiltilia", "tetecpiltilia"),
    "153-trilingue:008659": ("tetetehuia", "tetehuia"),
    "153-trilingue:008788": ("teteteixpahuia", "teteixpahuia"),
    "153-trilingue:008790": ("teteteixpahuia", "teteixpahuia"),
    "153-trilingue:008828": ("tetetelchihua", "tetelchihua"),
    "153-trilingue:008830": ("tetetelchihua", "tetelchihua"),
    "153-trilingue:008833": ("tetetelchihua", "tetelchihua"),
    "153-trilingue:008834": ("tetetelchihua", "tetelchihua"),
    "153-trilingue:008835": ("tetetelchihua", "tetelchihua"),
    "153-trilingue:008987": ("tetetenanahuatilia", "tetenanahuatilia"),
    "153-trilingue:009012": ("tetetencualachuia", "tetencualachuia"),
    "153-trilingue:009031": ("tetetenehua", "tetenehua"),
    "153-trilingue:009032": ("tetetenehua", "tetenehua"),
    "153-trilingue:009072": ("tetetennamiqui", "tetennamiqui"),
    "153-trilingue:009101": ("tetetentepozquixtia", "tetentepozquixtia"),
    "153-trilingue:009102": ("tetetentepoztia", "tetentepoztia"),
    "153-trilingue:009108": ("tetetentlapiquia", "tetentlapiquia"),
    "153-trilingue:009110": ("tetetentoma", "tetentoma"),
    "153-trilingue:009118": ("tetetentzoxima", "tetentzoxima"),
    "153-trilingue:009185": ("teteteotlatolpololtia", "teteotlatolpololtia"),
    "153-trilingue:009246": ("tetetepanahuiltia", "tetepanahuiltia"),
    "153-trilingue:009365": ("tetetepinia", "tetepinia"),
    "153-trilingue:009367": ("tetetepinia", "tetepinia"),
    "153-trilingue:009399": ("tetetepotzitoa", "tetepotzitoa"),
    "153-trilingue:009424": ("tetetepozcacalohuia", "tetepozcacalohuia"),
    "153-trilingue:009425": ("tetetepozcacalohuia", "tetepozcacalohuia"),
    "153-trilingue:009446": ("tetetepozhuipiltia", "tetepozhuipiltia"),
    "153-trilingue:009451": ("tetetepozmacuahuia", "tetepozmacuahuia"),
    "153-trilingue:009458": ("tetetepozmacuauhhuia", "tetepozmacuauhhuia"),
    "153-trilingue:009459": ("tetetepozmacuahuia", "tetepozmacuahuia"),
    "153-trilingue:009460": ("tetetepozmacuauhixili", "tetepozmacuauhixili"),
    "153-trilingue:009463": ("tetetepozmecatoma", "tetepozmecatoma"),
    "153-trilingue:009554": ("tetetequilihui", "tetequilihui"),
    "153-trilingue:010070": ("tetetetzicoa", "tetetzicoa"),
    "153-trilingue:010107": ("teteteuctitlani", "teteuctitlani"),
    "153-trilingue:010115": ("teteteuctlatocatenehuilia", "teteuctlatocatenehuilia"),
    "153-trilingue:010232": ("teteteyotia", "teteyotia"),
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
        raise ValueError(f"Expected all {len(EXPECTED)} target records; found {sorted(found)}")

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
