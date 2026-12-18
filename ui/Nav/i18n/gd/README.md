# Bàr-nàbhaidh mullach-fhlaotach follaiseach

Bàr-seòlaidh follaiseach gun oir le sliotan air gach taobh, a’ roinn chomharran-leabaidh `Lg` `--w-max` agus `--pad-x` gus a cho-shìnteadh le susbaint gu h-ìosal air an dà thaobh; tha e a’ toirt taic do ghlacadh fèin-obrachail nuair a ghluaiseas an coimeasg-sgrolaidh sìos agus do nochdadh nuair a ghluaiseas e suas, agus a’ dì-mhalairt `[onNav, navEmit]` stèidhichte air `rx.hook(true)` airson co-cheangal staid bhon taobh a-muigh leithid `--nav-top` air feadh na duilleige.

## Eisimpleir cleachdaidh

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Paramadairean agus dì-mhalairt

- Dì-mhalairt àbhaisteach `Nav(dom, scroll_view, onState)`: ceangail na sliotan clì is deas agus èisteachd ri nochdadh/falaichte le sgroladh, agus till `[left, right, unmount]`
- Dì-mhalairt ainmichte `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ceangail nodan-seòlaidh a th’ ann mar-thà agus co-roinn fiosrachadh mu staid nochdadh/falaichte
