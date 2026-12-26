# Transparent na floating ceiling navigation bar

Isang transparent at walang-border na navigation bar na may slot sa magkabilang panig, nagbabahagi ng mga layout token ng `Lg` na `--w-max` at `--pad-x` upang ma-align nang kaliwa't kanan sa nilalaman sa ibaba, sinusuportahan ang awtomatikong pagtatago kapag nag-scroll pababa ang scroll container at paglutang kapag nag-scroll pataas, at nag-e-export ng `[onNav, navEmit]` na batay sa `rx.hook(true)` para sa buong-page na pag-uugnay ng mga external state gaya ng `--nav-top`.

## Mga Pangunahing Punto sa Pag-access

Ginagamit ang `dom` para ilagay ang nabigasyon, ang `scroll_view` naman ang container na talagang nagaganap doon ang pag-scroll. I-attach ang nilalaman sa kaliwa at kanan sa dalawang node na ibinalik, isa-isa. Ang opsyonal na `onState(hidden, floated)` ay tumatanggap ng estado ng pagpapakita/pagtago at pag-float. Kapag in-unload ang page, linisin nang hiwalay ang mga child component, external subscription, at nabigasyon.

## Halimbawa ng paggamit

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Mga parameter at export

- Default na in-e-export ang `Nav(dom, scroll_view, onState)`: i-mount ang mga slot sa kaliwa at kanan at ang listener sa pagpapakita at pagtatago batay sa scroll, at mag-return ng `[left, right, unmount]`
- Mga named export ang `navBind(root, scroll_view, onState)`, `onNav(fn)`, at `navEmit(hide, floated)`: i-bind ang mga umiiral nang navigation node at ibahagi ang mga notification ng visibility state
