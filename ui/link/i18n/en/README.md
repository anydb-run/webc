# Internal Link Interceptor & External Tab Handler

Browser-only pure JS utility that classifies clicked links, intercepts same-origin HTML navigation for SPA/PJAX routers, and opens external origins in a new tab.

## Usage

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exports

- `selfLink(a, e, skip_li)`: prevents default navigation on internal HTML links and returns `[url, same_doc, hash]`; ensures `target="_blank"` and `rel="noopener noreferrer"` on external URLs
- `linkBind(root, onNav, skip_li)`: binds a delegated `click` listener passing `(url, same_doc, hash, link)` and returns an unmount callback
- `DEFAULT_SKIP_LI`: default static asset prefixes excluded from SPA interception
