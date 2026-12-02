#!/usr/bin/env python3
"""Measure Study sampler shrinkage and log2 frequency-band coverage."""

import gzip
import json
import math
import statistics
import sys
import argparse
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from resources.search_service import sample_study_items

DATA_PATH = ROOT / "data" / "data.jsonl.gz"


def load_lemmas(path: Path) -> list[dict]:
    if path.read_bytes()[:40].startswith(b"version https://git-lfs.github.com/spec"):
        raise RuntimeError(
            f"{path} is an unresolved Git LFS pointer; use --data with a hydrated .gz file"
        )
    rows = []
    with gzip.open(path, "rt", encoding="utf-8") as handle:
        for index, line in enumerate(handle):
            if not line.strip():
                continue
            row = json.loads(line)
            lemma_id = row.get("lemma") or row.get("Editado") or row.get("id") or row.get("record_id") or str(index)
            rows.append(str(lemma_id))
    frequencies = Counter(rows)
    return [{"id": lemma_id, "freq": frequency} for lemma_id, frequency in frequencies.items()]


def log2_band(frequency: int) -> int:
    return math.floor(math.log2(max(1, frequency)))


def run_benchmark(items: list[dict], *, k_values=(20, 50), alphas=(0.0, 0.5),
                  sessions=200, base_seed=42) -> None:
    bands = Counter(log2_band(item["freq"]) for item in items)
    all_bands = sorted(bands)
    print(f"Loaded {len(items):,} entries across {len(all_bands)} log2 frequency bands.\n")
    header = (
        f"{'Alpha':<6} | {'k':<3} | {'Mean Unique':<11} | {'Min Unique':<10} | "
        f"{'Sessions Coverage':<19} | {'Bands Hit/Sess':<16} | {'Band 0 Share':<13}"
    )
    print(header)
    print("-" * len(header))

    for k in k_values:
        for alpha in alphas:
            unique_counts = []
            bands_hit = []
            global_seen = set()
            total_cards = 0
            band0_cards = 0
            for session in range(sessions):
                draws = sample_study_items(items, k, seed=base_seed + session,
                                           alpha=alpha, smoothing=5.0)
                seen = {}
                for card in draws:
                    seen.setdefault(card["id"], card)
                deduped = list(seen.values())
                unique_counts.append(len(deduped))
                global_seen.update(seen)
                session_bands = [log2_band(card["freq"]) for card in deduped]
                bands_hit.append(len(set(session_bands)))
                total_cards += len(deduped)
                band0_cards += sum(band == 0 for band in session_bands)
            coverage = len(global_seen) / max(1, len(items)) * 100
            print(
                f"{alpha:<6.1f} | {k:<3} | {statistics.mean(unique_counts):<11.2f} | "
                f"{min(unique_counts):<10} | {len(global_seen):>7,} ({coverage:>5.1f}%) | "
                f"{statistics.mean(bands_hit):>5.2f} / {len(all_bands):<7} | "
                f"{band0_cards / max(1, total_cards) * 100:>10.1f}%"
            )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", type=Path, default=DATA_PATH)
    parser.add_argument("--sessions", type=int, default=200)
    args = parser.parse_args()
    try:
        run_benchmark(load_lemmas(args.data), sessions=max(1, args.sessions))
    except RuntimeError as error:
        parser.error(str(error))
