# 404 Error Page Component

A centered 404 prompt with an interactive liquid-glass ghost, featuring eye-tracking, angry laser firing, and a click-to-explode-and-respawn easter egg. Supports switching the target URL and language in place via `setHref` and `$i18n`.

## Integration Highlights

For static sites, simply pass in the homepage URL. If a single-page app needs to intercept back navigation, provide `onHome(href, event)`. After a language switch, call `setHref(next)`; the callback receives the updated URL. When leaving an error page, call `unmount()`.

## Usage Example

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameters and Return Values

- `dom`: The target container element to mount to
- `home_href`: The home page link URL, defaulting to `'/'`
- `onHome(href, event)`: An optional callback to intercept clicks on the back button (commonly used for PJAX navigation)
- Return value `[setHref, unmount]`: `setHref(next_href)` updates the back button link; `unmount()` cleans up the animation loop, laser/canvas layers, and destroys the component
