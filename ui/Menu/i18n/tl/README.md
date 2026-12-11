# Sticky na frosted sidebar navigation menu

Seamless liquid-glass ceiling-side navigation panel (walang external shadow), na may smooth na pag-collapse/pagpapakita at pag-position kasabay ng top navigation bar sa pamamagitan ng `var(--nav-top, 68px)`, na naglilimita rin sa taas ng nakikitang area; may built-in na title divider, multi-level indentation (`.L3`), at asul na left-side indicator para sa kasalukuyang state; sumusuporta sa dynamic rendering ng CSR at progressive hydration ng SSG.

## Halimbawa ng paggamit

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentasyon',
  [
    ['Mabilis na pagsisimula', '#start', true],
    ['Istraktura ng direktoryo', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressive hydration sa statically rendered na DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Mga parameter at export

- Default export na `Menu(dom, title, item_li, onPick)`: ang item ay tumutukoy sa `[label, href, active, level]`, nagbabalik ng `{ setItems, setActive, setTitle, unmount }`
- Named export na `menuHydrate(root, onPick)`: direktang kinokontrol ang pre-rendered na `.Menu` node, nagbabalik ng `[setActive, unmount]`
