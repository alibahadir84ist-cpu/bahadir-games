"""Build upload-ready zips.

    python3 tools/build.py                      # every game, for the SDK its index.html loads
    python3 tools/build.py crazygames blokzen   # force a portal for some games
    python3 tools/build.py poki orbit-guard gravi-run

The engine detects the portal at runtime, so the only difference between
builds is the SDK <script> tag in index.html. Output goes to dist/<portal>/<game>.zip.
"""
import os, re, sys, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAMES = ['gravi-run', 'blokzen', 'orbit-guard', 'brick-storm', 'bubble-bloom']
SDK = {
    'poki': '<script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>',
    'crazygames': '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>',
}
TAG = re.compile(r'<script src="https://(?:game-cdn\.poki\.com|sdk\.crazygames\.com)/[^"]+"></script>')


def portal_of(html):
    return 'crazygames' if 'sdk.crazygames.com' in html else 'poki'


def build(game, portal=None):
    src = os.path.join(ROOT, game)
    html = open(os.path.join(src, 'index.html'), encoding='utf-8').read()
    portal = portal or portal_of(html)
    html = TAG.sub(SDK[portal], html)
    out_dir = os.path.join(ROOT, 'dist', portal)
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, game + '.zip')
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('index.html', html)
        for name in ('engine.js', 'game.js'):
            z.write(os.path.join(src, name), name)
    print(f'{portal:10} {os.path.relpath(out, ROOT)}  {os.path.getsize(out) // 1024} KB')


if __name__ == '__main__':
    args = sys.argv[1:]
    portal = args.pop(0) if args and args[0] in SDK else None
    for g in args or GAMES:
        build(g, portal)
