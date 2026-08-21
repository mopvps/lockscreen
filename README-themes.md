# Theme cookbook

Ready-made theme blocks. Copy one into the `themes` array in `config.json`, drop a matching image in `images/`, refresh. JSON has no comments, so the notes live here instead.

The full list of particle types and random events is in the big comment block at the top of `script.js`.

## Winter

Hexagonal flakes drifting down with a sideways sway, over a cold blue glow.

```json
{
  "id": "winter",
  "name": "Winter",
  "image": "images/winter.jpg",
  "glowColor": "#93C5FD",
  "particles": {
    "type": "snow",
    "count": 110,
    "color": "#FFFFFF",
    "size": 4,
    "speed": 0.6,
    "direction": "fall",
    "pattern": "sway",
    "opacity": 0.9
  },
  "randomEvent": "shootingStar",
  "randomEventInterval": 16
}
```

Want a storm instead? Swap `"type": "snow"` for `"blizzard"` and push `speed` to `1.4` — same flakes, hard horizontal wind.

## Autumn

Tumbling leaves in reds and oranges. `leaves` carries its own palette, so `color` is ignored here.

```json
{
  "id": "autumn",
  "name": "Autumn",
  "image": "images/autumn.jpg",
  "glowColor": "#F97316",
  "particles": {
    "type": "leaves",
    "count": 45,
    "color": "#E8590C",
    "size": 6,
    "speed": 0.7,
    "direction": "fall",
    "pattern": "tumble",
    "opacity": 0.95
  },
  "randomEvent": "plane",
  "randomEventInterval": 20
}
```

## Party

Confetti falling with fireworks going off overhead. For hearts rising instead, change `type` to `hearts` and `direction` to `rise`.

```json
{
  "id": "party",
  "name": "Party",
  "image": "images/party.jpg",
  "glowColor": "#F472B6",
  "particles": {
    "type": "confetti",
    "count": 90,
    "color": "#F97316",
    "size": 5,
    "speed": 0.9,
    "direction": "fall",
    "pattern": "tumble",
    "opacity": 1
  },
  "randomEvent": "fireworks",
  "randomEventInterval": 9
}
```

Or use the `newYear` mix — confetti, sparks and streamers together from one type name.

## Matrix

Green katakana falling in columns with a fading tail. Works best over a dark image.

```json
{
  "id": "matrix",
  "name": "Matrix",
  "image": "images/matrix.jpg",
  "glowColor": "#22C55E",
  "particles": {
    "type": "matrix",
    "count": 120,
    "color": "#4ADE80",
    "size": 5,
    "speed": 1,
    "direction": "fall",
    "pattern": "straight",
    "opacity": 0.85,
    "rotation": false
  },
  "randomEvent": "ufo",
  "randomEventInterval": 13
}
```

## Seasonal mixes

Four type names expand into a blend — each particle picks one sub-type when it spawns:

| Type | Blend |
|---|---|
| `christmas` | snow + gold tinsel + 🎁 |
| `halloween` | bats + 👻 + dangling spiders |
| `valentines` | hearts + rose petals + 🌹 |
| `newYear` | confetti + sparks + streamers |

```json
{
  "id": "christmas",
  "name": "Christmas",
  "image": "images/christmas.jpg",
  "glowColor": "#EF4444",
  "particles": { "type": "christmas", "count": 80, "color": "#FFFFFF", "size": 4, "speed": 0.7 },
  "randomEvent": "fireworks",
  "randomEventInterval": 14
}
```

## Tuning notes

- **`count`** — cheap types (`stars`, `rain`, `pollen`, `binary`) take 100–200 happily. Expensive ones that draw shapes or glyphs every frame (`butterflies`, `jellyfish`, `lanterns`, `balloons`, `emojiRain`, `bats`) look better at 20–45.
- **`size`** — a base radius in px, and every particle varies ±40% around it. Glyph types multiply it internally, so `size: 5` on `emojiRain` is a much bigger thing on screen than `size: 5` on `stars`.
- **`speed`** — a plain multiplier on each type's built-in velocity range. `0.3` is dreamy, `1` is natural, `2.5`+ is aggressive.
- **`direction`** — override where a type travels. `embers` normally rise; `"direction": "fall"` makes them sink like sparks off a torch. Rising particles enter from the bottom, falling ones from the top, `drift` and `zigzag` wrap on all edges.
- **`pattern`** — override how it moves. `sway` adds a sine drift, `spin` rotates, `tumble` rotates and flips (paper), `flap` oscillates width (wings), `zigzag` snakes sideways.
- **`opacity`** — the upper bound; particles are spawned between 45% and 100% of it.
- **`rotation`** — `false` freezes the spin angle. Only affects `spin`/`tumble` patterns.
- **Multi-coloured types** ignore `color` — they ship their own palettes. Listed in the header comment of `script.js`.
