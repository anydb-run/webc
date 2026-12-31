# Lefelé görgetve elrejt, felfelé görgetve megjeleníti

Figyeli a görgethető konténer irányát, és de-bounce küszöbértékkel aktiválja a navigációs sáv vagy a lebegő eszköztár elrejtésének illetve megjelenítésének állapotát.

## Csatlakozási alapok

A kötelező paraméterek a görgethető konténer és a `onChange(hidden, floated)`. Az `offset` határozza meg a lebegésindítási pozíciót, a `delta` pedig azt, hogy mekkora görgetés után változzon a láthatóság. A visszahívás csak állapotváltozáskor kerül meghívásra; az oldal elhagyásakor hívjuk meg a visszaadott leválasztó függvényt.

## Használati példa

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Paraméterek és visszatérési érték

- `scroll_view`: görgetésfigyelő konténer elem
- `onChange(hide)`: állapotváltozási visszajelzés; lefelé görgetéskor `true`, felfelé görgetéskor `false` értéket kap
- `offset = 48`: felső biztonsági küszöbérték; ha a görgetési távolság nem haladja meg ezt az értéket, az elem mindig látható marad
- `delta = 6`: de-bounce lépésküszöbérték; kiszűri az apró rezgéseket, hogy elkerülje a gyakori villogást
- Visszatérít egy tisztítófüggvényt, `unmount()`, amely a görgetésfigyelés leválasztására szolgál
