# Article TOC Navigation

A right-side floating TOC component built from a combination of `Menu` and `scrollSpy`, supporting automatic scanning of headings with `id` attributes from the article container, scroll-linked highlighting, and direct hydration of static TOCs in SSG.

## Usage Example

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR automatic scanning and rendering
const [setSource, setTitle, unmount] = Toc(aside, 'TOC', article_el)

// SSG static hydration
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameters and Exports

- The default export `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` accepts a container element or `[[label, id, level], ...]`, and returns `[setSource, setTitle, unmount]`.
- The named export `tocHydrate(root, scroll_view = window, offset = 110)` takes over the statically rendered `.Menu.Toc` nodes, binds scroll highlighting, and returns an unmount function.
