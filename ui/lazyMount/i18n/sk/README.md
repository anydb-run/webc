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

## Pripojiť do existujúceho obsahu podľa potreby

`lazyCached(host, un_li, [load, peek], render)` sa používa v kombinácii s [preload](../preload/). Ak je cache dostupná, vykreslenie prebieha synchronne. Pri prvom načítaní sa v dočasnom uzle zobrazuje priebeh načítania. Ak načítanie zlyhá, kliknutím na znovuskúšanie sa funkcia načítania zavolá opäť. Čistiace funkcie podzobrazenia umiestnite do toho istého `un_li`; pri opustení stránky sa uvoľnia naraz. Ak nie je potrebné synchronne čítať cache, stačí priamo použiť `lazySlot(host, un_li, load, render)`.

## Paralelné načítanie

`lazyGroup(host, un_li, load_li, render)` súčasne volá jednotlivé funkcie načítania a zdieľa jednu indikáciu načítania. Po tom, ako sú všetky výsledky pripravené, `render` ich prijme v pôvodnom poradí ako pole. Ak všetky funkcie načítania vrátia hodnotu synchrónne, vykreslenie sa vykoná bezprostredne. Ak sa niektorá položka zlyhá, celú skupinu je možné znova skúsiť. V kombinácii s [loadCached](../preload/) je možné opätovne použiť úspešné výsledky. Po odinštalovaní sa oneskorené výsledky ignorujú.

Posledný voliteľný parameter `progress` u `lazyCached` a `lazySlot` je predvolene nastavený na `true`. Pre doplnkový obsah, ktorý neovplyvňuje hlavnú operáciu, je možné odovzdať `false` a vynechať indikáciu načítania; v prípade zlyhania sa však naďalej zobrazí tlačidlo opakovania.
