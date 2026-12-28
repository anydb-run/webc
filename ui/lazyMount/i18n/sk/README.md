# Asynchrónne načítavanie modulov a načítavanie s opätovným pokusom

Počas načítania sa okamžite zobrazí [Load](../Load/), v prípade zlyhania sa zobrazí tlačidlo na opätovné načítanie. Po odinštalovaní sa oneskorené výsledky ignorujú.

## Kľúčové body integrácie

Povinnými parametrami sú hostiteľ a `loader(signal)`. Loader vráti modul, ktorého predvolená funkcia prijíma hostiteľa a môže vrátiť funkciu na odinštalovanie. Po úspešnom načítaní alebo po zobrazení tlačidla na opätovné načítanie sa vyvolá voliteľná `onReady()`. `errTextGet()` poskytuje text pre opätovné načítanie. Po zavolaní funkcie na odinštalovanie sa oneskorené moduly už nepriradia.

## Príklad použitia

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Načítanie zlyhalo, kliknite na opätovný pokus'
)
```

## Parametre a návratové hodnoty

- `host`: uzol kontajnera, do ktorého sa načíta modul
- `loader`: funkcia načítavania modulu vrátiaca Promise `() => import(...)`, ktorá musí predvolene exportovať `(dom) => unmount`
- `onReady`: voliteľný spätný volač po dokončení (spustí sa po úspešnom načítaní alebo vykreslení tlačidla na opätovný pokus)
- `errTextGet`: voliteľná funkcia na získanie textu chyby `() => string`
- Vráti čistiacu funkciu `unmount()`, ktorá zruší rozpracované načítavanie a odinštaluje už načítané podzobrazenia

## Súčasné načítavanie modulov a údajov

`lazyView(host, load, render, failed?, onReady?, target?)` zobrazuje stav čakania v špecializovanom kontajneri. Pri každom pokuse sa do `load` odovzdá nový `AbortSignal`. Po úspechu sa zavolá `render(result)`, ktorá môže vrátiť funkciu na vyčistenie. Ak potrebujete vlastné tlačidlo na opätovné načítanie, odovzdajte `failed(button, host)`. `target` určuje uzol, ktorý označuje stav vyťaženosti.

V renderovacom spätnom volaní [Box](../Box/) zavolajte `lazyDialog(card, load, render, failed?)` – okamžite sa zameria na vyskakovacie okno a nastaví sa `aria-busy`. Odovzdajte vrátenú funkciu na vyčistenie vyskakovaciemu oknu, aby sa pri jeho zatvorení zrušila požiadavka.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
