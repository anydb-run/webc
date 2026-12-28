# Asinhrona montaža modulov in nalagalnik za ponovni poskus

Ob naložitvi se takoj prikaže [Load](../Load/), ob neuspehu pa gumb za ponovni poskus. Po razrešitvi se zamujeni rezultati prezrejo.

## Ključne točke integracije

Nujna parametra sta gostitelj in `loader(signal)`. Nalagalnik vrne modul, katerega privzeta funkcija sprejme gostitelja in lahko vrne funkcijo za razrešitev. Po uspešni naložitvi ali prikazu gumba za ponovni poskus se izvede tudi neobvezna funkcija `onReady()`. `errTextGet()` zagotavlja besedilo za ponovni poskus. Po klicu funkcije za razrešitev se zamujeni moduli ne bodo več priklopili.

## Primer uporabe

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Nalaganje ni uspelo, kliknite za ponovni poskus'
)
```

## Parametri in vračane vrednosti

- `host`: vozlišče vsebnika za montažo
- `loader`: funkcija za nalaganje modulov, ki vrne Promise `() => import(...)`, ter mora imeti privzeti izvoz `(dom) => unmount`
- `onReady`: neobvezna povratna klica ob zaključku (se sproži po uspešni montaži ali izrisu gumba za ponovni poskus)
- `errTextGet`: neobvezna funkcija za branje besedila ob neuspehu `() => string`
- Vrne čistilno funkcijo `unmount()`, ki prekliče nedokončano nalaganje in odstrani že montirane podpoglede

## Hkratno nalaganje modulov in podatkov

`lazyView(host, load, render, failed?, onReady?, target?)` v namenski vsebnik prikaže stanje čakanja. Vsakemu poskusu se v `load` prenese nov `AbortSignal`. Ob uspehu se kliče `render(result)`, ki lahko vrne funkcijo za čiščenje. Če potrebujete lasten gumb za ponovni poskus, mu posredujte `failed(button, host)`. `target` določa vozlišče, ki označuje stanje zasedenosti.

V povratnem klicu za izris [Box](../Box/) pokličite `lazyDialog(card, load, render, failed?)`, ki bo takoj osredotočil pozornost na pojavnico in nastavil `aria-busy`. Vrnjeno funkcijo za čiščenje predajte pojavnici, da se ob zaprtju zahteva prekine.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
