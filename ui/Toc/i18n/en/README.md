# Article TOC Navigation

A right-side floating TOC component built from a combination of `Menu` and `scrollSpy`, supporting automatic scanning of headings with `id` attributes from the article container, scroll-linked highlighting, and direct hydration of static TOCs in SSG.

## Key Integration Points

First mount the main content, then pass the result of `spyScan(article)` to the table of contents. After switching articles, call `init(title, src)`; the component replaces the old scroll listener. When using a custom scroll container, pass the same container to the table of contents. Call `unmount()` when unmounting.

## Usage Example

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR automatic scanning and rendering
const [init, unmount] = Toc(aside)
init('Table of Contents', spyScan(article_el))

// SSG static hydration
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameters and Exports

- `Toc(dom, scroll_view = window, offset = 110)` returns `[init, unmount]`.
- `init(title, src)` synchronously updates the title and table of contents. `src` is an array of the form `[[id, label, level, el?], ...]`, matching the output of `spyScan`.
- The named export `tocHydrate(root, scroll_view = window, offset = 110)` takes over the statically rendered `.Menu.Toc` nodes, binds scroll highlighting, and returns an unmount function.
