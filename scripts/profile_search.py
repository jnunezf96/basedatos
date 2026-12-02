#!/usr/bin/env python3
"""Profile the existing SQLite FTS5 search stages without changing production code."""

import json
import sqlite3
import statistics
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from resources import search_service

DB_PATH = ROOT / "data" / "search.sqlite"
QUERIES = (
    ("exact_editado", "calli", "exact"),
    ("prefix_editado", "tlazo", "contains"),
    ("translation", "agua", "contains"),
)


def profile_query(label: str, value: str, mode: str, repeats: int = 5) -> None:
    filters = search_service.compile_filter_items([
        {"field": "Editado" if label != "translation" else "Traducción",
         "mode": mode, "scope": "word", "value": value, "logic": "AND"}
    ], False, False)
    sql, args, _ = search_service.candidate_sql(filters, [], "both")
    stages = {key: [] for key in ("fts_exec", "fetchall", "json_loads", "verify", "full_api", "dumps")}
    candidate_count = 0
    verified_count = 0
    for _ in range(repeats):
        with sqlite3.connect(DB_PATH) as connection:
            connection.row_factory = sqlite3.Row
            start = time.perf_counter()
            cursor = connection.execute(sql, args)
            after_exec = time.perf_counter()
            rows = cursor.fetchall()
            after_fetch = time.perf_counter()
        decoded = [json.loads(row["row_json"]) for row in rows]
        after_json = time.perf_counter()
        verified = [row for row in decoded if search_service.row_matches_filters(row, filters, "both")]
        after_verify = time.perf_counter()
        response_start = time.perf_counter()
        response = search_service.search_database(
            DB_PATH, filters=[{"field": "Editado" if label != "translation" else "Traducción",
                               "mode": mode, "scope": "word", "value": value, "logic": "AND"}],
            fuentes=[], layer="both", offset=0, page_size=50,
        )
        after_api = time.perf_counter()
        json.dumps(response, ensure_ascii=False)
        after_dump = time.perf_counter()
        stages["fts_exec"].append((after_exec - start) * 1000)
        stages["fetchall"].append((after_fetch - after_exec) * 1000)
        stages["json_loads"].append((after_json - after_fetch) * 1000)
        stages["verify"].append((after_verify - after_json) * 1000)
        stages["full_api"].append((after_api - response_start) * 1000)
        stages["dumps"].append((after_dump - after_api) * 1000)
        candidate_count = len(rows)
        verified_count = len(verified)
    medians = {key: statistics.median(values) for key, values in stages.items()}
    print(
        f"[{label}] candidates={candidate_count:>5} verified={verified_count:>5} | "
        + " | ".join(f"{key}={medians[key]:>6.1f}ms" for key in stages)
    )


if __name__ == "__main__":
    if not DB_PATH.exists():
        raise SystemExit(f"Missing {DB_PATH}; build the SQLite search database first.")
    print("Median timings over 5 runs (first run may include SQLite cache warmup):")
    for query in QUERIES:
        profile_query(*query)
