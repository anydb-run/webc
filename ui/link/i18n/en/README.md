# Refresh-Free Interception for Same-Site Links and New-Window Opening for External Links

A browser-side, pure JS tool for link classification and click interception. Same-origin HTML links are delegated to the router or PJAX for refresh-free navigation, while external links are automatically set to open in a new window (Web-only).

## Usage Examples

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exported Interfaces

- `selfLink(a, e, skip_li)`: Prevents default navigation for same-origin HTML links and returns `[url, same_doc, hash]` (external links automatically get `target="_blank"` and `rel="noopener noreferrer"` added, and `null` is returned).
- `linkBind(root, onNav, skip_li)`: Delegates `click` events on a container. The callback signature is `(url, same_doc, hash, link)`, and it returns an unmount function.
- `DEFAULT_SKIP_LI`: A default list of static resource prefixes to skip (`/static/`, `/ls/`, `/font/`, etc.)
