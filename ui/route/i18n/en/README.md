# Lightweight History API Single-Page Routing

A pure JS single-page routing tool based on the browser's History API (Web-only; not compatible with Lynx). It automatically intercepts same-origin relative links and supports forward/back navigation.

## Usage Examples

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## Exported Interfaces

- `pathNorm(pathname)` : Removes leading/trailing slashes from a path and normalizes it.
- `routeInit(onRoute, skip_li)` : Listens for `popstate` events and `<a>` click navigation within the site (by default, skips static path prefixes like `/doc/` and `/ls/`). Returns `[go, unmount]`.
