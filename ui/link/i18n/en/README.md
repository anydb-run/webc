# Refresh-Free Interception for Same-Site Links and New-Window Opening for External Links

A browser-side, pure JS tool for link categorization and click interception. Same-origin HTML links are delegated to the router, while external links are automatically set to open in a new window (Web-only).

## Integration Highlights

When a container contains multiple dynamic links, bind `linkBind(root, onNav)` only once. `onNav` receives the target URL, whether it is the same document, the anchor, and the original link. Pages already managed by [Router](https://webc.site/zh/ui/router) do not need to be re-bound. Execute the returned unbinding function when unmounting the container.

## Usage Examples

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exported Interfaces

- `selfLink(a, e, skip_li?, local?)`: For same-origin HTML links, prevents the default navigation and returns `[url, same_doc, hash]` (external links are automatically assigned `target="_blank"` and `rel="noopener noreferrer"`, returning `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Proxies `click` events on the container; the callback signature is `(url, same_doc, hash, link)`, returning an unmount function
- `DEFAULT_SKIP_LI`: A default list of static resource prefixes to skip (`/static/`, `/ls/`, `/font/`, etc.)
- `local` defaults to `false`. Pass `true` for local file previews to intercept same-protocol root-path and anchor links.
