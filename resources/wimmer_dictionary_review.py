"""Apply explicitly reviewed dictionary-register corrections; retain an audit trail."""
import gzip
import json
from pathlib import Path

PATH = Path('data/data.jsonl.gz')
GLOSSES = {
 '000628': 'v.t. te-., corromper a alguien. / v.refl., pecar',
 '001067': 'v.bitrans. mote-., honorífico de tlahtlalia, disponer todo para alguien',
 '001407': 'v.bitrans. mote-., honorífico de tlahtolchiya, esperar las palabras, las órdenes de alguien',
 '003384': 'v.i., comer la raíz tolcimatl',
 '003465': 'v.i., tener la cabeza agachada',
 '004044': 'v.t. tla-., dar relieve (a un dibujo)',
 '005438': 'v.i., cosechar tomates, xaltoma-tl',
 '006167': 'v.t. tla-., comer en exceso, devorar, atiborrarse (S.). / v.refl., ser glotón, comer en exceso',
}
COMMENTS = {
 '000628': [('corromper a alguien (K). v.refl., to sin.<br>Peca (z).<br><small><i>Ingl.</i> To sin; k.</small>', 'Corromper a alguien.<br><small>Lo corrompe, lo envicia; Z.</small><br><small><i>Ingl.</i> Corromper a alguien; K.</small><br><br><small><i>*~ v.refl.</i></small><br>Pecar.<br><small>Peca; Z.</small><br><small><i>Ingl.</i> Pecar; K.</small>')],
 '001067': [('honorífico en tlahtlalia, arreglar todo para alguien.', 'honorífico de tlahtlalia, disponer todo para alguien.')],
 '001407': [('honorario. en tlahtolchiya, esperas las palabras, las órdenes de alguien.', 'honorífico de tlahtolchiya, esperar las palabras, las órdenes de alguien.')],
 '003384': [('<br>como la raíz tolcimatl.', '<br>comer la raíz tolcimatl.'), ('<i>Forma:</i> on cua', '<i>Forma:</i> sobre cua')],
 '003465': [('<br>tiene la cabeza agachada.', '<br>tener la cabeza agachada.')],
 '004044': [('<br>para darle relieve (a un dibujo).', '<br>dar relieve (a un dibujo).')],
 '005438': [('<br>cosecho tomates, xaltoma-tl.', '<br>cosechar tomates, xaltoma-tl.')],
 '006167': [('<br>Exceso.', '<br><small><i>*~ v.t. tla-</i></small><br>Comer en exceso, devorar, atiborrarse (S.).<br><small>Glotonear; M.</small><br><br><small><i>*~ v.refl.</i></small><br>Ser glotón, comer en exceso.')],
}

def main():
    original = [line + '\n' for line in gzip.decompress(PATH.read_bytes()).decode('utf8').split('\n') if line]
    output, audit = [], []
    for line in original:
        row = json.loads(line)
        key = row.get('record_id', '').removeprefix('2021-wimmer:')
        if row.get('Fuente') != '2021 Wimmer' or key not in GLOSSES:
            output.append(line)
            continue
        before = {f: row[f] for f in ('Traducción (es)', 'Comentario (es)')}
        row['Traducción (es)'] = GLOSSES[key]
        for old, new in COMMENTS[key]:
            assert row['Comentario (es)'].count(old) == 1, key
            row['Comentario (es)'] = row['Comentario (es)'].replace(old, new)
        audit.append({'record_id': row['record_id'], 'before': before,
                      'after': {f: row[f] for f in before}})
        output.append(json.dumps(row, ensure_ascii=False, separators=(',', ':')) + '\n')
    assert len(audit) == len(GLOSSES)
    Path('resources/wimmer_dictionary_review_changes.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2) + '\n')
    payload = ''.join(output).encode('utf8')
    for old, new in zip(original, output):
        a, b = json.loads(old), json.loads(new)
        for field in ('Traducción (es)', 'Comentario (es)'):
            a.pop(field, None)
            b.pop(field, None)
        assert a == b
    PATH.write_bytes(gzip.compress(payload, mtime=0))
    print(f'Applied {len(audit)} reviewed entries; all other fields verified unchanged.')

if __name__ == '__main__':
    main()
