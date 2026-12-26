# Stikiga frostigita flankpaneleja navigmenuo

Senfunda suprenflanka navigacia panelo el likva vitro (sen ekstera ombro), kiu per `var(--nav-top, 68px)` glate kunmoviĝas kun la supra naviga bendo por kaŝiĝi aŭ aperi, samtempe poziciigante sin kaj limigante la videblan alton; ĝi enhavas titolan dividlinion, plurnivelan enpaĵon (`.L3`) kaj bluan maldekstran indikilon por la aktiva stato, kaj subtenas dinamikan rendadon per CSR kaj progresivan hidratigon per SSG.

## Ĉefaj punktoj por integriĝo

Transdonu la liston `[label, href, active, level]` por konservi la naturan kondukadon de la ligiloj. Se bezonas interna navigado, transdonu `onPick(href, index, label)`; la elektita elemento estos unue ĝisdatigata. Ekzistantan statikan menuon oni povas rekte ligi per `menuHydrate`. Dum dismontado, alvoku la korespondan purigan funkcion.

## Ekzemplo de uzo

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumento', [
  ['Rapida komenco', '#start', true],
  ['Direktoria strukturo', '#tree', false, 3]
])

// Progresiva hidratado: statika rendado de DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametroj kaj eksportoj

- `Menu(dom, onPick = null, cls = '')` montas la flankpanelon kaj redonas `{ root, init, setActive, unmount }`. `cls` aldonas al la klasnomo de la radnodo.
- `init(title, item_li)` sinkrone ĝisdatigas la titolon kaj la ligilliston. Ĉiu elemento estas `[label, href, active?, level?]`; se `level` > 2, oni uzas indento-klasojn kiel `.L3`; se omite, oni traktas kiel unu-nivela elemento. Se la titolo estas malplena ĉeno, la titolbendo estas kaŝita.
- `setActive(indexOrHref)` ĝisdatigas la aktualan elementon laŭ indekso ekde nulo aŭ ligila adreso, kaj rulas ĝin al videbla pozicio.
- Post transdono de `onPick(href, index, label)`, antaŭ ol la ligilo estas alklakita, la aktuala elemento estas ĝisdatigata, la natura saltado estas malhelpata kaj la rekursio alvokata; post la reveno de la rekursio, la aplikaĵo decidas pri la navigado.
- Nomata eksporto `menuHydrate(root, onPick = null)`: ĝi rekte prenas la antaŭrenderitan nodon `.Menu` kaj redonas `[setActive, unmount]`. Se la nodo mankas `.MenuList`, oni redonas nulan operacian funkcion.
