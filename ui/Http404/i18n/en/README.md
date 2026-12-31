# 404 Error Page Component

The "Return to Home" button and error message share the same width and automatically adjust to the wider one when switching languages. The small ghost below is centered independently, its eyes follow the pointer, and clicking it triggers a laser and explosion respawn animation.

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
