# bahadir-games
HTML5 browser games by Bahadır games

| Game | Twist |
| --- | --- |
| **Gravi Run** | Flipping gravity also flips your color — only pass through gates of your color. |
| **Blokzen** | Clear a line over a lotus and it blooms, clearing the blocks around it too. |
| **Orbit Guard** | Kills charge the Nova: release it to blast every meteor back. |
| **Brick Storm** | Catch lightning with your paddle to charge the ball — it zaps nearby bricks. |
| **Bubble Bloom** | Pop next to a flower and it blooms, painting its neighbors for chain pops. |

Each game folder (`gravi-run/`, `blokzen/`, …) is a self-contained build: `index.html`, `engine.js`, `game.js`.
Zip a folder to upload it to Poki for Developers.

- Poki SDK v2 is loaded in every `index.html`; the shared engine wraps it (loading, gameplay start/stop, commercial breaks, audio muted during ads). Without the SDK the games still run.
- Languages: English, Turkish, Spanish, Portuguese, German, French, Italian, Polish, Russian (browser language, or `?lang=xx`).
- Controls and instructions adapt to touch or mouse/keyboard.

## Thumbnails

`thumbnails/` holds a 1024×1024 static thumbnail (`.png`) and a 5-second 720×720 animated thumbnail (`.mp4`) for each game. They are captured from the games' own title-screen demo, text-free. Not part of the game builds.

To recapture (needs Python Playwright and Chrome):

```
python3 tools/capture.py <game_dir> <out_dir> <width> <height> <dpr> <warmup_frames> <frames>
python3 tools/make_thumb.py <out_dir> thumbnails/<game> <static_frame> <video_start_frame> <x,y,w,h>
```
