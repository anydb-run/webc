# Multilingual 3D Lettering

The text and character labels are outlined in sync. Diagonal hatching is first laid over the underlay; the shorter spacers and the taller upper hollow frame are then lifted, after which solid color is filled in from bottom to top. On closure, the underlay fades out; hatching appears only within the underlay's strokes, and character counters remain transparent. The browser handles font, ligatures, and line breaking; for multi-line text, lift height is capped by the actual top edge of the glyphs.

Place a text-only `.Brief` alongside the [3D wordmark](../../../Word3d/i18n/zh/README.md). When used on its own, the host supplies the device, [wordmark parameters](../../../wgpu/draft/letter.js), and the frame loop.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Before initialization, write the three gradient colors and the side-wall color into `pose`. Update parameters each frame and call `draw(progress, force)`; writing progress ranges from 0 to 1. Changes in size, font, or translation wake the host to re-layout.
- Once the canvas is committed, it takes over the original text node; no second text layer is needed. Call `hide()` when the host is hidden or when reducing dynamic effects, and `dispose()` on unmount. Empty copy, multi-node content, and environments where a canvas cannot be created fall back to the original layout.
- [Chinese strokes](../../js/han.js) control only the reveal order. Each pair of hexadecimal digits gives the x and y coordinates in sequence; a space indicates a pen lift. Unconfigured characters expand along the glyph in reading order; ligatures and combining symbols preserve whole-line layout.
