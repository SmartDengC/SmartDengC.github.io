"""Build a bilingual offline snapshot from successfully published VuePress feeds."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SITES = ['https://' + code + '.dio.qzz.io' for code in 'ksi']
MODEL = 'translate-zh_en-1_9'
SHA = '62e7af5a3a48b530e47b7b3e5c78c2de79073ecd815750d2bf3ab35b4a67da2d'


def fetch(url):
    return subprocess.check_output(['curl', '--fail', '--silent', '--show-error', '--retry', '2',
                                    '--max-time', '30', '--max-filesize', '1048576', url])


def translate(texts):
    import ctranslate2
    import sentencepiece
    package = Path.home() / '.cache' / 'dengcong' / (MODEL + '.argosmodel')
    if not package.exists() or hashlib.sha256(package.read_bytes()).hexdigest() != SHA:
        package.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(['curl', '-fsSL', '--retry', '2', '--max-time', '1200',
                        'https://argos-net.com/v1/' + package.name, '-o', str(package)], check=True)
    if hashlib.sha256(package.read_bytes()).hexdigest() != SHA:
        raise ValueError('Unexpected translation model checksum')
    with tempfile.TemporaryDirectory() as temp, zipfile.ZipFile(package) as archive:
        archive.extractall(temp)
        base = Path(temp) / MODEL
        sp = sentencepiece.SentencePieceProcessor(model_file=str(base / 'sentencepiece.model'))
        engine = ctranslate2.Translator(str(base / 'model'), device='cpu')
        tokens = [sp.encode(t, out_type=str) for t in texts]
        results = engine.translate_batch(tokens, beam_size=4)
        # The target vocabulary differs from the Chinese tokenizer's vocabulary.
        return [''.join(r.hypotheses[0]).replace('▁', ' ').strip() for r in results]


def collect(site, raw):
    items = json.loads(raw)
    if not isinstance(items, list):
        raise ValueError('Expected a list')
    rows = []
    seen = set()
    for item in items:
        path = item['path']
        if (not re.fullmatch(r'/(?:[a-zA-Z0-9_-]+/)+', path) or path in seen
                or not re.fullmatch(r'[0-9]{4}', item['year']) or type(item['order']) is not int
                or not all(isinstance(item[k], str) and 0 < len(item[k].strip()) <= 400
                           for k in ('title', 'note'))):
            raise ValueError('Invalid selection')
        seen.add(path)
        rows.append(dict(year=item['year'], order=item['order'], title=item['title'],
                         note=item['note'], url=site + path))
    return rows


def sync(old, download=fetch, translator=translate):
    rows, failed = [], []
    for site in SITES:
        try:
            rows.extend(collect(site, download(site + '/homepage.json')))
        except (ValueError, TypeError, KeyError, subprocess.CalledProcessError) as exc:
            print(f'{site}: keeping last snapshot ({exc})', file=sys.stderr)
            failed.append(site)
            rows.extend(a.copy() for a in old if a['url'].startswith(site + '/'))
    if len(failed) == len(SITES):
        raise RuntimeError('No published feed available')
    fields = [('title','enTitle'), ('note','enNote')]
    cache = {a[src]:a[dst] for a in old for src,dst in fields}
    missing = list(dict.fromkeys(a[src] for a in rows for src,_ in fields if a[src] not in cache))
    if missing:
        output = translator(missing)
        if len(output) != len(missing) or not all(output):
            raise ValueError('Translation incomplete')
        cache.update(zip(missing,output))
    for row in rows:
        for src,dst in fields:
            row[dst] = cache[row[src]]
    return sorted(rows, key=lambda row: (row['order'], row['url']))


if __name__ == '__main__':
    target = ROOT / 'selected.json'
    current = json.loads(target.read_text())
    updated = sync(current)
    if updated != current:
        target.write_text(json.dumps(updated, ensure_ascii=False, indent=2) + '\n')
    subprocess.run(['node','scripts/build.mjs'], cwd=ROOT, check=True)
