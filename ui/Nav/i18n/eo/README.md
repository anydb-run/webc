# Travidebla flota fiksita-supra naviga bendo

Travidebla senranda navigila strio kun duflankaj fendoj, kiu kunhavas la `Lg`-aranĝajn ĵetonojn `--w-max` kaj `--pad-x` por maldekstra-dekstra ĝisrandigo kun la enhavo sube; ĝi subtenas aŭtomatan kunfaldiĝon dum malsuprenrulado de la rulujo kaj elŝoviĝon dum suprenrulado, kaj eksportas `[onNav, navEmit]` bazitan sur `rx.hook(true)` por tutpaĝa kunligo de eksteraj statoj kiel `--nav-top`.

## Ĉefaj punktoj de aliro

`dom` estas uzata por meti la navigadon, dum `scroll_view` estas la ujo, kiu efektive ruliĝas. Aligu la maldekstran kaj dekstran enhavon respektive al la du nodoj de la reveno. La opcia `onState(hidden, floated)` ricevas la ŝtatojn de kaŝo/montrado kaj flota stato. Kiam la paĝo estas malŝargita, respektive forigu la subkomponantojn, eksterajn abonojn kaj la navigadon.

## Ekzemplo de uzo

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametroj kaj eksportoj

- Defaŭlta eksporto `Nav(dom, scroll_view, onState)`: muntas la maldekstran kaj dekstran fendojn kaj rulan videblecan aŭskultilon, redonante `[left, right, unmount]`
- Nomaj eksportoj `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ligas ekzistantajn navigilajn nodojn kaj kunhavas sciigojn pri videblec-stato
