#!/usr/bin/env python3
"""IAWeb Lab 001. Generate four labelled JPEG test fixtures, never external files.
Run: python reproduce.py. Requires Pillow. Output: ./generated/.
No network, no real people, no generative model and no C2PA signatures.
"""
from pathlib import Path
import csv
import hashlib
import json
import platform
from PIL import Image, __version__ as pillow_version, features

OUT = Path(__file__).resolve().parent / 'generated'
OUT.mkdir(exist_ok=True)
W, H = 128, 96
# A deterministic, artificial colour pattern, not a photograph.
raster = Image.new('RGB', (W, H))
raster.putdata([((x*13+y*3)%256, (x*5+y*17)%256, (x*7+y*11)%256)
                for y in range(H) for x in range(W)])
def make_exif(label):
    exif = Image.Exif()
    exif[270] = 'IAWeb controlled fixture 001 - synthetic pattern, not a photograph'
    exif[305] = label
    return exif

fixtures = [
    ('A', 'baseline.jpg', 90, 'IAWeb Fixture A'),
    ('B', 'no-exif.jpg', 90, None),
    ('C', 'alternate-label.jpg', 90, 'IAWeb Fixture C'),
    ('D', 'quality-55.jpg', 55, 'IAWeb Fixture D'),
]
rows = []
for ident, name, quality, label in fixtures:
    dest = OUT / name
    opts = dict(quality=quality, subsampling=0, optimize=False, progressive=False)
    if label is not None:
        opts['exif'] = make_exif(label)
    raster.save(dest, format='JPEG', **opts)
    raw = dest.read_bytes()
    with Image.open(dest) as loaded:
        exif = loaded.getexif()
        pixels = loaded.convert('RGB').tobytes()
        rows.append(dict(id=ident, filename=name, quality=quality, width=loaded.width,
                         height=loaded.height, bytes=len(raw), exif_present=bool(exif),
                         software=exif.get(305, ''), sha256=hashlib.sha256(raw).hexdigest(),
                         decoded_rgb_sha256=hashlib.sha256(pixels).hexdigest()))
for r in rows:
    r['same_bytes_as_A'] = r['sha256'] == rows[0]['sha256']
    r['same_decoded_rgb_as_A'] = r['decoded_rgb_sha256'] == rows[0]['decoded_rgb_sha256']
assert rows[0]['exif_present'] and not rows[1]['exif_present']
assert rows[0]['software'] != rows[2]['software']
assert all(not r['same_bytes_as_A'] for r in rows[1:])
assert rows[1]['same_decoded_rgb_as_A'] and rows[2]['same_decoded_rgb_as_A']
assert not rows[3]['same_decoded_rgb_as_A']
record = dict(report_id='IAWEB-LAB-001', python=platform.python_version(),
              pillow=pillow_version, jpeg=features.version_codec('jpg'),
              sample='one deterministic RGB pattern, four JPEG encodings', rows=rows)
(OUT / 'results.json').write_text(json.dumps(record, indent=2)+'\n', encoding='utf-8')
with (OUT / 'results.csv').open('w', encoding='utf-8', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=list(rows[0])); writer.writeheader(); writer.writerows(rows)
print(json.dumps(record, indent=2))
