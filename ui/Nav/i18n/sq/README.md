# Shirit navigacioni transparent, i varur dhe i ngjitur në tavan

Shirit navigimi me shtatëza të dyanshme, transparent dhe pa kornizë, që ndan me përmbajtjen poshtë tokenët e layout-it `Lg` `--w-max` dhe `--pad-x` për përputhje të majtë-djathtë; mbështet tkurrjen automatike gjatë rrëshqitjes poshtë të kontejnerit dhe shfaqjen kur rrëshqit lart, si dhe eksporton `[onNav, navEmit]` bazuar në `rx.hook(true)` për të bashkëvepruar me gjendje të jashtme si `--nav-top` në të gjithë faqen.

## Pikat kryesore të integrimit

`dom` përdoret për të vendosur navigimin, `scroll_view` është kontejneri ku ndodh realisht rrëshqitja. Përmbajtjet e anës së majtë dhe të djathtë lidhen respektivisht me dy nyjet e kthyera. Opsionaleja `onState(hidden, floated)` merr gjendjet e fshehjes/shfaqjes dhe të pezullimit. Kur faqja çinstalohet, pastrohen veçmas komponentët nënë, abonimet e jashtme dhe navigimi.

## Shembull përdorimi

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrat dhe eksportet

- Eksportimi parazgjedhor `Nav(dom, scroll_view, onState)`: monton shtazat e majtë dhe të djathta si dhe monitorimin e shfaqjes/fshirjes sipas rrëshqitjes, duke kthyer `[left, right, unmount]`
- Eksportet me emër `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: lidhin nyjet ekzistuese të navigimit dhe ndajnë njoftimet e gjendjes së shfaqjes/fshirjes
