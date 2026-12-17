#!/usr/bin/env python3
"""Render the reviewed docs/ Markdown sources into a flat GitHub Wiki working tree.

Run: python3 scripts/build_wiki.py [--output wiki-dist]
No third-party dependencies. No network or GitHub permissions needed.
"""
from __future__ import annotations
import argparse
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs'
SECTION = {'onboarding': 'Onboarding', 'documentation': 'Documentation',
           'archive': 'Archive', 'notebooks': 'Notebooks'}

# Keep onboarding in the order a new contributor should follow it.
ONBOARDING_ORDER = ['general', 'frontend', 'backend', 'github-workflow',
                    'first-contribution', 'training']


def slug(path: Path) -> str:
    relative = path.relative_to(SOURCE)
    if relative == Path('README.md'):
        return 'Home'
    section = relative.parts[0]
    if len(relative.parts) != 2 or section not in SECTION:
        raise ValueError(f'Unrecognized documentation path: {relative}')
    if relative.name == 'README.md':
        return SECTION[section]
    return SECTION[section] + '-' + relative.stem.replace('_', '-').title().replace('-', '-')


def destination(target: Path, mapping: dict[Path, str]) -> str:
    if target not in mapping:
        raise ValueError(f'Broken local documentation link: {target.relative_to(SOURCE)}')
    return mapping[target]


def rewire_markdown(content: str, current: Path, mapping: dict[Path, str]) -> str:
    # Standard inline Markdown links/images. Keep anchors and off-site URLs intact.
    # Preserve fenced code unchanged to avoid rewriting sample Markdown in examples.
    pattern = re.compile(r'(!?\[[^\]\n]*\])\(([^\)\n]+)\)')
    fenced = False
    result = []
    for line in content.splitlines(keepends=True):
        if re.match(r'^\s*(```|~~~)', line):
            fenced = not fenced
            result.append(line)
            continue
        if fenced:
            result.append(line)
            continue
        def convert(match):
            label, url = match.groups()
            # URLs containing a title are left unchanged rather than guessed.
            if re.match(r'^(https?://|mailto:|#|data:)', url, re.I):
                return match.group(0)
            m = re.fullmatch(r'([^\s#]+\.md)(#[^\s]+)?', url)
            if not m:
                return match.group(0)
            target = (current.parent / m.group(1)).resolve()
            new_link = destination(target, mapping) + (m.group(2) or '')
            return label + '(' + new_link + ')'
        result.append(pattern.sub(convert, line))
    return ''.join(result)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--output', type=Path, default=ROOT/'wiki-dist')
    args = ap.parse_args()
    files = sorted(SOURCE.rglob('*.md'))
    if not files:
        raise SystemExit('docs/ has no Markdown files')
    mapping = {p.resolve(): slug(p) for p in files}
    slugs = list(mapping.values())
    if len(slugs) != len(set(slugs)):
        raise SystemExit('Wiki page name collision detected')
    dest = args.output.resolve()
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    for source in files:
        converted = rewire_markdown(source.read_text(encoding='utf-8'), source, mapping)
        (dest/(mapping[source.resolve()]+'.md')).write_text(converted,encoding='utf-8')

    sidebar = ['**[EmpathyBytes Web Wiki](Home)**', '']
    for key,title in SECTION.items():
        sidebar.extend([f'**[{title}]({title})**', ''])
        subsection = sorted(
            (p for p in files if p.parent == SOURCE/key and p.name != 'README.md'),
            key=lambda p: (ONBOARDING_ORDER.index(p.stem) if p.stem in ONBOARDING_ORDER else 100, p.stem)
            if key == 'onboarding' else (0, p.stem)
        )
        for p in subsection:
            page = mapping[p.resolve()]
            # Use human-friendly title, keep slug stable.
            title_line = next((s.strip().lstrip('#').strip() for s in p.read_text().splitlines() if s.startswith('# ')), p.stem)
            sidebar.append(f'- [{title_line}]({page})')
        sidebar.append('')
    (dest/'_Sidebar.md').write_text('\n'.join(sidebar).rstrip()+'\n',encoding='utf-8')
    pages = sorted(p.name for p in dest.glob('*.md'))
    (dest/'.wiki-managed-files').write_text('\n'.join(pages)+'\n',encoding='utf-8')
    print(f'Generated {len(files)} Wiki content pages and _Sidebar.md in {dest}')

if __name__=='__main__':
    main()
