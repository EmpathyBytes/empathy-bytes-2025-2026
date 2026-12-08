#!/usr/bin/env python3
"""Check generated Wiki links resolve to managed pages (no third-party libraries)."""
from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]/'wiki-dist'
if not root.exists():
    raise SystemExit('Run scripts/build_wiki.py first')
files={p.stem for p in root.glob('*.md')}
errors=[]
for page in root.glob('*.md'):
    text=page.read_text(encoding='utf8')
    for link in re.findall(r'\]\(([^)]+)\)',text):
        if link.startswith(('http:','https:','mailto:','#','data:')):
            continue
        base=link.split('#',1)[0]
        if not base:continue
        if base.endswith('.md'):base=base[:-3]
        if base not in files:
            errors.append(f'{page.name}: {link}')
if errors:
    raise SystemExit('Broken Wiki links:\n'+'\n'.join(errors))
print(f'Validated local Wiki links across {len(files)} pages.')
