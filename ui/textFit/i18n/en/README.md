# Adaptive Text Font Size

Uses offscreen canvas measurement and dynamic programming line breaking to automatically compute the most balanced font size that fits the container width, with zero DOM reflow.

## Integration Notes

Default export is `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Returns `[sync, stop]`. When `prop` is provided, writes to the specified CSS variable (e.g., `'--hero-size'`); when omitted, writes directly to `fontSize`.

On mount, the component performs an initial calculation and reuses `watchLayout` from `dom/resize.js` to simultaneously observe `ResizeObserver`, `document.fonts.ready`, and `loadingdone`. After a text or language change, it calls `sync()` to refresh. Updates are skipped when the content is empty or the container width is `0`. Calling `stop()` disconnects the listeners and removes any inline styles or variables that were written.

The pure-algorithm entry `ui/textFit/fit.js` has no DOM dependency and can be imported standalone for reuse in tests or build-time pipelines.

## Usage Example

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manually trigger after copy changes
sync()
// Clean up on unmount
stop()
```

## Parameters & Return Value

- `el`: The text element whose font size should be adapted
- `min_size = 16`: Minimum font size (px)
- `max_size = 26`: Maximum font size (px)
- `prop = ''`: Target CSS variable name; if empty, writes to `el.style.fontSize`
- `max_lines = 4`: Maximum allowed number of lines
- Returns `[sync, stop]`: manual recalculation function and idempotent cleanup function
