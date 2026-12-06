# Zero-Reload SSG Soft Navigation & Island Lifecycle

Progressive-enhancement PJAX router powered by `ui/link`, Fetch, and DOMParser (Web-only). Fetches same-origin HTML documents, syncs stylesheets and on-demand module scripts, unmounts old page islands cleanly, and mounts next page hooks without full browser reloads.

## Usage

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exports & Config Constants

- `pjaxInit(conf_li)`: configures PJAX via `[[PJAX_XXX, val], ...]` entries (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) and returns `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotently registers page island lifecycle hooks `(main, url, path, hash) => unmount` across multi-entry bundles
- `pjaxGo(url)`: triggers programmatic soft navigation
