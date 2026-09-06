# Living Canvas

A cinematic photo lock screen for office breaks. Full-screen background photography with slow Ken Burns drift, a frosted-glass split-flap clock, per-theme particle weather. Any click or key press ends the break.

Pure HTML/CSS/JS — no frameworks, no build step, no CDN.

## Run it

Double-click **`start.bat`**.

It serves the folder on `http://localhost:8080` and opens Chrome fullscreen (any default browser if Chrome isn't installed). Close the console window to stop the server.

**Do not open `index.html` directly.** On a `file://` URL the browser blocks `fetch('config.json')`, so your config edits are ignored — the page falls back to a built-in copy baked into `script.js`.

Needs Python (`python -m http.server`) or Node (`npx http-server`). `start.bat` finds whichever you have and tells you where to get one if you have neither.

## Controls

| Action | What happens |
|---|---|
| Move the mouse | Parallax + 3D tilt + cursor glow trail |
| Click the dots (top center) | Switch theme — remembered in `localStorage` |
| Click anywhere / press any key | Ripple, fade out, screen closes |
| Button (bottom right) | Fullscreen toggle |

Closing tries `window.close()` first, which browsers only allow for windows opened by script. When that's refused the page just hides itself and drops out of fullscreen — refresh to bring the break screen back.

## Add a new theme

1. Drop your image (or **`.mp4` / `.webm` video**) into `images/`.
2. Add a block to the `themes` array in `config.json`.
3. Refresh the browser.

That's it — images and looping muted video backgrounds are both supported automatically!

```json
{
  "id": "sakura",
  "name": "Sakura",
  "image": "images/sakura.mp4",
  "glowColor": "#F472B6",
  "particles": { "type": "petals", "count": 38, "color": "#FFC2DB", "size": 7, "speed": 0.55 },
  "randomEvent": "petalGust",
  "randomEventInterval": 16
}
```

Filenames with spaces must be URL-encoded: `images/my photo.jpg` becomes `images/my%20photo.jpg`.

### Theme fields

| Field | Meaning |
|---|---|
| `id` | Unique key, also what's stored in `localStorage` |
| `name` | Shown in the dot's hover tooltip |
| `image` | Path to image or video (`.jpg`, `.png`, `.mp4`, `.webm`) relative to `index.html` |
| `videoMode` | `"pingpong"` (forward -> pause -> reverse -> pause -> loop) or `"loop"` |
| `videoPause` | Seconds to pause at end and start during ping-pong playback (default `5`) |
| `glowColor` | Hex. Drives the pulse behind the clock and the cursor trail |
| `particles.type` | See list below |
| `particles.count` | How many on screen at once |
| `particles.color` | Hex, particle fill |
| `particles.size` | Base radius in px (each particle varies around it) |
| `particles.speed` | Multiplier on drift/fall speed |
| `randomEvent` | See list below |
| `randomEventInterval` | Seconds between firings |

### Particle types

`stars` · `sparkles` · `petals` · `fireflies` · `rain`

`snow` is also implemented in the engine — white circles falling with a sway — but no shipped theme uses it. Set `"type": "snow"` on any theme to turn it on.

### Random events

| Name | Effect |
|---|---|
| `shootingStar` | White streak diagonally across the sky, 1.5s |
| `seagull` | Bird silhouette glides across, 4s |
| `auroraFlash` | Green/pink glow sweeps the sky, 2s |
| `petalGust` | Burst of extra petals blown in from one side, 3s |
| `lightning` | White flash, then a delayed second flicker |

## Settings

All under `settings` in `config.json`.

| Setting | Effect |
|---|---|
| `defaultTheme` | Theme `id` used on first visit, before anything is saved |
| `hintText` | The line at the bottom of the screen |
| `videoMode` | Master video playback mode: `"pingpong"` (yo-yo) or `"loop"` |
| `videoPause` | Seconds to pause at the end and start before reversing (default `5`) |
| `kenBurnsDuration` | Seconds for one full background zoom/pan cycle |
| `parallaxStrength` | Max background shift in px as the cursor moves |
| `tilt3DStrength` | Max scene rotation in degrees |
| `cursorTrail` | Glowing particles that follow the cursor |
| `cursorTrailMax` | Pool size for those particles |
| `clockBreathing` | Slow 4s scale pulse on the clock |
| `glowPulse` | Colored radial glow behind the clock |
| `rippleOnClick` | Expanding circle at the click point |
| `particles` | Master switch for theme particles |
| `randomEvents` | Master switch for the timed events |

Booleans are all `true`/`false`. Anything switched off costs nothing at runtime.

## Files

```
lockscreen/
├── index.html      markup
├── style.css       all styling and keyframes
├── script.js       clock, themes, particles, parallax, dismiss
├── config.json     everything you'd want to tweak
├── start.bat       one-click server + browser
├── README.md
└── images/
```

`script.js` holds a fallback copy of the config for the `file://` case. If you change `config.json` and the page ignores it, you opened `index.html` directly instead of using `start.bat`.

## Notes

- Respects `prefers-reduced-motion`: no parallax, no particles, no events, digits swap without flipping.
- Responsive down to phone width — the clock cards scale to 80×110px.
- Animation is `transform`/`opacity` only; particles run on canvas at device pixel ratio capped to 2.
