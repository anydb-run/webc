# Transparent flytande takfastnavigeringsfält

En genomskinlig, ramlös navigeringsbjälke med sidofack på båda sidor. Delar `Lg`-layouttoken `--w-max` och `--pad-x` för att justera sig vänster och höger mot innehållet nedan. Stödjer automatisk kollaps vid nedscrollning och att flyta fram vid uppscrollning, samt exporterar `[onNav, navEmit]` baserat på `rx.hook(true)` för hel-sidssynkronisering med externa tillstånd som `--nav-top`。

## Användningsexempel

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrar och export

- Standardexport `Nav(dom, scroll_view, onState)`: Monterar vänster- och högerfack samt rullningsvisning/döljning-lyssnare, returnerar `[left, right, unmount]`
- Namngivna export `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: Binder befintliga navigeringsnoder och delar visning/döljning-statusmeddelanden
