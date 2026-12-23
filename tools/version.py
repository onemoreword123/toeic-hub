#!/usr/bin/env python3
"""Gắn mã phiên bản (theo nội dung file) cho mọi file JS/CSS trong index.html.
Trình duyệt sẽ tải file mới ngay khi file thay đổi, không cần Ctrl+F5.
Chạy trước mỗi lần đẩy code:  python3 tools/version.py"""
import hashlib, json, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
h = lambda p: hashlib.sha1(p.read_bytes()).hexdigest()[:8]
imports = {f"./{p.relative_to(root).as_posix()}": f"./{p.relative_to(root).as_posix()}?v={h(p)}"
           for p in sorted((root / 'js').rglob('*.js'))}
html = (root / 'index.html').read_text()
block = '<script type="importmap">\n' + json.dumps({'imports': imports}, indent=2) + '\n  </script>'
if '<script type="importmap">' in html:
    html = re.sub(r'<script type="importmap">.*?</script>', block, html, flags=re.S)
else:
    html = html.replace('<link rel="stylesheet"', block + '\n  <link rel="stylesheet"', 1)
for c in sorted((root / 'css').glob('*.css')):
    n = c.name.replace('.', r'\.')
    html = re.sub(rf'href="css/{n}(\?v=[^"]*)?"', f'href="css/{c.name}?v={h(c)}"', html)
html = re.sub(r'src="js/app\.js(\?v=[^"]*)?"', f'src="js/app.js?v={h(root / "js/app.js")}"', html)
(root / 'index.html').write_text(html)
print(f'{len(imports)} files versioned')
