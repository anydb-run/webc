# Zero-Refresh SSG Page Soft Navigation and Island Lifecycle

A progressive-enhancement PJAX engine based on `ui/link` and Fetch + DOMParser (Web-only): automatically fetches the same-origin target HTML, synchronizes header styles and on-demand module scripts, unmounts the old page island, and mounts the new page island.

## Usage Examples

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exported Interfaces and Configuration Constants

- `pjaxInit(conf_li)`: accepts configuration as `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), returns `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotently registers a page island mount callback `mountFn(main, url, path, hash) => unmount` across multiple entry bundles
- `pjaxGo(url)`: programmatically triggers a no-refresh in-site navigation
