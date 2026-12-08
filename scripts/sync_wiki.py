#!/usr/bin/env python3
"""Safe, additive sync of wiki-dist/ into a cloned GitHub Wiki checkout.

First migration: fails on differing pre-existing Wiki pages until a human
reviews them. It NEVER deletes Wiki pages. Publish mode never runs on PRs.
"""
from __future__ import annotations
import argparse
from pathlib import Path
import shutil


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--generated', type=Path, required=True)
    parser.add_argument('--wiki', type=Path, required=True)
    parser.add_argument('--adopt-existing', action='store_true',
                        help='Explicitly approve replacing pre-existing same-named Wiki pages')
    args = parser.parse_args()
    gen=args.generated.resolve(); wiki=args.wiki.resolve()
    names=[v for v in (gen/'.wiki-managed-files').read_text().splitlines() if v]
    if not (wiki/'.git').exists():
        raise SystemExit('Target must be an initialized clone of the existing Wiki repository.')
    old_manifest=wiki/'.wiki-managed-files'
    prior=set(old_manifest.read_text().splitlines()) if old_manifest.exists() else set()
    conflicts=[]
    for name in names:
        source=gen/name; target=wiki/name
        if target.exists() and target.read_bytes()!=source.read_bytes() and name not in prior and not args.adopt_existing:
            conflicts.append(name)
    if conflicts:
        raise SystemExit('Existing Wiki pages need manual review before replacement: '+', '.join(conflicts)+
                         '\nSet WIKI_ADOPT_EXISTING=true only after the team has approved replacing these pages.')
    for name in names:
        shutil.copyfile(gen/name, wiki/name)
    shutil.copyfile(gen/'.wiki-managed-files', old_manifest)
    print(f'Synced {len(names)} Markdown pages. Unmanaged existing Wiki pages were left untouched.')

if __name__=='__main__':
    main()
