"""Deterministic frame capture of a game's attract mode (or gameplay).
usage: capture.py <game_dir> <out_dir> <w> <h> <dpr> <warm_frames> <frames> [mode=title|play] [lang]
"""
import sys, asyncio, os
from playwright.async_api import async_playwright
gdir, out, W, H, DPR, WARM, N = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]), int(sys.argv[6]), int(sys.argv[7])
MODE = sys.argv[8] if len(sys.argv) > 8 else 'title'
LANG = sys.argv[9] if len(sys.argv) > 9 else 'en-US'
INIT = """
(() => {
  let q = []; window.__vt = 1000;
  window.requestAnimationFrame = (cb) => { q.push(cb); return q.length; };
  window.__step = (ms, n) => { for (let i = 0; i < (n || 1); i++) { window.__vt += ms; const c = q; q = []; c.forEach((f) => f(window.__vt)); } };
})();
"""
MOCK = "window.PokiSDK={init:()=>Promise.resolve(),gameLoadingFinished(){},gameplayStart(){},gameplayStop(){},commercialBreak:()=>Promise.resolve(),rewardedBreak:()=>Promise.resolve(false)};"
async def main():
    os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=DPR, locale=LANG)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.add_init_script(INIT)
        async def handle(route): await route.fulfill(status=200, content_type='application/javascript', body=MOCK)
        await pg.route('https://game-cdn.poki.com/**', handle)
        await pg.goto(f'file://{gdir}/index.html')
        await pg.wait_for_timeout(300)
        await pg.evaluate('__step(16.67, 2)')
        if MODE == 'play':
            await pg.evaluate('Engine.startGame()')
        await pg.add_style_tag(content='.eg-overlay,.eg-hud{display:none!important}')
        await pg.evaluate('Engine.hideText = true')
        await pg.evaluate(f'__step(16.67, {WARM})')
        for i in range(N):
            await pg.evaluate('__step(16.67, 2)')
            await pg.screenshot(path=f'{out}/f{i:04d}.png')
        print('errors:', errs)
        await b.close()
asyncio.run(main())
