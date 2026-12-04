"""Apply reviewed exact-field patches while verifying source preservation."""
import gzip
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
path = root / 'data/data.jsonl.gz'
patches = []
for part in range(1, 4):
    patches.extend(json.loads((root / f'resources/wimmer_review_part{part}.json').read_text()))
by_id = {}
for patch in patches:
    assert patch['field'] in ('Traducción (es)', 'Comentario (es)')
    key = (patch['record_id'], patch['field'])
    assert key not in by_id, key
    by_id[key] = patch
applied = set()
output = []
with gzip.open(path, 'rt', encoding='utf8', newline='') as stream:
    for line in stream:
        row = json.loads(line)
        original = row.copy()
        for field in ('Traducción (es)', 'Comentario (es)'):
            key = (row.get('record_id'), field)
            patch = by_id.get(key)
            if patch:
                assert row['Fuente'] == '2021 Wimmer'
                assert row[field] == patch['before'], key
                row[field] = patch['after']
                applied.add(key)
        if row == original:
            output.append(line)
        else:
            assert all(row[k] == v for k, v in original.items() if k not in ('Traducción (es)', 'Comentario (es)'))
            output.append(json.dumps(row, ensure_ascii=False, separators=(',', ':')) + '\n')
assert applied == set(by_id)
temporary = path.with_name('data.wimmer-reviewed.tmp.gz')
temporary.write_bytes(gzip.compress(''.join(output).encode('utf8'), mtime=0))
with gzip.open(temporary, 'rt', encoding='utf8') as stream:
    assert sum(1 for line in stream if json.loads(line)) == len(output)
temporary.replace(path)
print(f'Applied {len(applied)} field corrections in {len({k[0] for k in applied})} entries; source and other fields preserved.')
