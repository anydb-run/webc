# 404-es hibaoldal komponens

Középre igazított 404-es üzenetet mutató, folyékonyüveg kis szellemmel interaktív komponens, amely szemkövetést, dühös lézerlövöldözést és kattintásra történő felrobbanás-újjászületés easter egget tartalmaz. A `setHref` és `$i18n` segítségével a célcímet és a nyelvet közvetlenül, az oldal helyén lehet váltani.

## Bekapcsolási tudnivalók

Statisztikus webhelyek esetén elegendő megadni a kezdőlap címét. Ha az egyoldalas alkalmazásnak át kell vennie a visszatérési műveletet, biztosítson egy `onHome(href, event)` függvényt. Nyelv váltásakor hívja meg a `setHref(next)` függvényt; a visszahívás során megkapja az új címet. A hibaoldal elhagyásakor hívja meg az `unmount()` függvényt.

## Használati példa

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Paraméterek és visszatérési érték

- `dom`：csatolási cél konténer elem
- `home_href`：a kezdőlap hivatkozási címe, alapértelmezett értéke `'/'`
- `onHome(href, event)`：opcionális visszahívás a Vissza gomb kattintásának elfogására (gyakran PJAX-alapú navigációhoz)
- Visszatérési érték `[setHref, unmount]`：a `setHref(next_href)` frissíti a Vissza gomb hivatkozását, az `unmount()` pedig törli az animációs ciklust, a lézer-/vászonrétegeket, majd megsemmisíti a komponenst
