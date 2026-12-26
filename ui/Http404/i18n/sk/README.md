# Komponenta stránky s chybou 404

Centrovane upozornenie 404 s interaktívnou komponentou malého ducha z tekutého skla, ktorá zahŕňa sledovanie očných buliev, vystreľovanie hnevnej lasera a easter egg s explóziou a znovuzrodením po kliknutí. Podporuje na mieste prepínanie cieľovej adresy a jazyka pomocou `setHref` a `$i18n`.

## Kľúčové body napojenia

Pre statické lokality stačí uviesť adresu domovskej stránky. Ak jednostránková aplikácia potrebuje prebrať ovládanie operácie návratu, poskytnite `onHome(href, event)`. Po prepnutí jazyka zavolajte `setHref(next)`; spätné volanie dostane novú adresu. Pri odchode zo stránky s chybou zavolajte `unmount()`.

## Príklad použitia

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametre a návratové hodnoty

- `dom`: Cieľový kontajnerový prvok pre montovanie
- `home_href`: Adresa odkazu na domovskú stránku, predvolene `'/'`
- `onHome(href, event)`: Voliteľná spätná väzba na zachytenie kliknutia na tlačidlo späť (často sa používa na preskakovanie v rámci PJAX)
- Návratová hodnota `[setHref, unmount]`: `setHref(next_href)` aktualizuje odkaz tlačidla späť, `unmount()` vyčistí animačnú slučku, laserovú/plátnovú vrstvu a zničí komponentu
