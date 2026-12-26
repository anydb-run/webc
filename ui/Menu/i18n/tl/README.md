# Sticky na frosted sidebar navigation menu

Seamless liquid-glass ceiling-side navigation panel (walang external shadow), na may smooth na pag-collapse/pagpapakita at pag-position kasabay ng top navigation bar sa pamamagitan ng `var(--nav-top, 68px)`, na naglilimita rin sa taas ng nakikitang area; may built-in na title divider, multi-level indentation (`.L3`), at asul na left-side indicator para sa kasalukuyang state; sumusuporta sa dynamic rendering ng CSR at progressive hydration ng SSG.

## Mga Pangunahing Punto sa Pag-integrate

Ipasa ang listahang `[label, href, active, level]` para mapanatili ang orihinal na pag-uugali ng mga link. Kung kailangan ng panloob na nabigasyon, ipasa ang `onPick(href, index, label)`; ang napiling item ang mauunang ia-update. Kung mayroon nang static na menu, maaari itong direktang i-bind gamit ang `menuHydrate`. Kapag ina-unmount, tawagin ang kaukulang cleanup function.

## Halimbawa ng paggamit

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumento', [
  ['Mabilis na pagsisimula', '#start', true],
  ['Istraktura ng direktoryo', '#tree', false, 3]
])

// Progressive hydration sa statically rendered na DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Mga parameter at export

- `Menu(dom, onPick = null, cls = '')` i-mount ang sidebar at magbabalik ng `{ root, init, setActive, unmount }`. Idadagdag ang `cls` sa class name ng root node.
- `init(title, item_li)` sabay na ia-update ang pamagat at listahan ng mga link. Ang bawat item ay `[label, href, active?, level?]`; kung mas mataas sa 2 ang `level`, gagamitin ang `.L3` at iba pang indentation class. Kung hindi ito isasama, ituturing itong first-level item. Kapag empty string ang pamagat, itatago ang title bar.
- `setActive(indexOrHref)` ia-update ang kasalukuyang item gamit ang zero-based index o address ng link, at i-scroll ito sa nakikitang posisyon.
- Kapag ipinasa ang `onPick(href, index, label)`, bago i-click ang link, ia-update muna ang kasalukuyang item, pipigilan ang orihinal na pag-jump, at tatawagin ang callback. Pagkatapos magbalik ang callback, ang application ang magpapasya kung mag-navigate.
- Named export na `menuHydrate(root, onPick = null)`: direktang aakuin ang pre-rendered na `.Menu` node at magbabalik ng `[setActive, unmount]`. Kung walang `.MenuList` ang node, magbabalik ng empty operation function.
