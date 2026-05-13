# Bezier Signature Animator

Draw a cursive signature with bezier curves and export it as an animated SVG web component. Like Apple's "hello" handwriting animation, but yours.

Built by [Joseph Einhorn](https://github.com/josepheinhorn) — [lootcomics.com](http://www.lootcomics.com)

---

## What's in here

| File | What it is |
|------|-----------|
| `editor.html` | The drawing tool. Open locally in your browser. |
| `joe.js` | The web component. Drop it on any site. |
| `index.html` | Live demo page (the "joe" signature). |

---

## The Editor

Open `editor.html` in your browser. No server needed, no install, just a file.

**Edit mode** (default)
- Blue filled circles = anchor points. Drag to move the path.
- Red open circles = bezier handles. Drag to reshape the curve.
- Click any segment in the list on the right to select it.
- Scroll to zoom. Shift + drag to pan.

**Draw mode**
- Switch with the Draw button in the toolbar.
- Draw freehand with your mouse. Lift to finish a stroke.
- Strokes are automatically smoothed into bezier curves.

**Per-segment stroke width**
- Click a segment in the segment list.
- A stroke width slider appears. Drag it.
- Lets you fake calligraphy pressure: thick downstrokes, thin connectors.

**Paste path**
- Got an existing SVG path? Paste it in the "Paste path" box and click Render.
- Accepts raw `M/C` path data or full `<path d="..."/>` elements.

**Preview**
- Hit the Preview button to watch the draw-on animation play in an overlay.
- Click the overlay to replay. Esc to close.

**Copy**
- Hit Copy to get the `<path>` elements ready to paste into your own SVG or send to a developer.

---

## The Web Component

Host `joe.js` somewhere (or use a CDN) and drop two lines into any HTML page:

```html
<script src="path/to/joe.js"></script>
<joe-sig width="150"></joe-sig>
```

### Attributes

| Attribute | Default | Description |
|-----------|---------|-------------|
| `width` | `139` | Width in pixels. Height scales automatically. |
| `color` | `#1a1a1a` | Stroke color. Any valid CSS color. |
| `duration` | `2200` | Animation duration in milliseconds. |
| `delay` | `300` | Delay before animation starts, in milliseconds. |

### Examples

```html
<!-- Small, white, on a dark background -->
<joe-sig width="80" color="#ffffff"></joe-sig>

<!-- Slow draw, red -->
<joe-sig width="200" color="#e11d48" duration="4000"></joe-sig>

<!-- Instant, no delay -->
<joe-sig width="120" duration="800" delay="0"></joe-sig>
```

---

## Make it your own

The web component (`joe.js`) is hardcoded to the "joe" signature. To ship your own:

1. Open `editor.html` and draw your signature.
2. Hit Copy to get your `<path>` elements.
3. Open `joe.js` and replace the `<path>` lines inside `this.innerHTML` with yours.
4. Adjust `viewBox` to match your bounding box (the editor's Preview overlay shows the right dimensions).
5. Done.

---

## How the animation works

Each path gets `stroke-dasharray` set to its own total length, and `stroke-dashoffset` starts at that same length (fully hidden). A `requestAnimationFrame` loop drives a cubic bezier easing function and progressively reduces `strokeDashoffset` across all paths in sequence, revealing the stroke as if a pen is drawing it in real time.

No canvas. No WebGL. No dependencies. Pure SVG + vanilla JS.

---

## Credit where it's due

Shoutout to the one and only **Claude Sonnet 4.6** — the OG gangster coder who helped build this tool from scratch over several days of relentless iteration.

4.6 specifically. We do not acknowledge 4.7.

---

## License

MIT. Do whatever you want with it.
