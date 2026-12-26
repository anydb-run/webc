# Pri posune nadol skryje, pri posune nahor zobrazí

Sleduje smer posúvania kontajnera a s prahovou hodnotou odhlučnenia spúšťa skrývanie alebo zobrazovanie navigačného panelu či plávajúceho panelu.

## Kľúčové body napojenia

Nevyhnutnými parametrami sú posúvací kontajner a `onChange(hidden, floated)`. `offset` určuje polohu, pri ktorej sa spustí zavesenie, a `delta` určuje, o koľko sa musí posunúť obsah, aby sa zmenil stav viditeľnosti. Zvolanie späť sa spustí iba pri zmene stavu; pri opustení stránky zavolajte vrátenú funkciu na odpojenie.

## Príklad použitia

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametre a návratové hodnoty

- `scroll_view`: prvok kontajnera, ktorého sa sleduje posúvanie
- `onChange(hide)`: spätné volanie pri zmene stavu; pri posune nadol pre skrytie sa odovzdá `true`, pri posune nahor pre zobrazenie `false`
- `offset = 48`: horná bezpečnostná prahová hodnota; ak posun neprekročí túto hodnotu, prvok zostáva vždy zobrazený
- `delta = 6`: prahová hodnota kroku odhlučnenia; odfiltruje drobné chvenia, aby sa zabránilo častému blikaniu
- Vracia funkciu na vyčistenie `unmount()`, ktorá slúži na odpojenie sledovania posúvania
