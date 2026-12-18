# Késleltetetten megjelenő felső frissítési progresszióna (támogatja az idempotens singleton-t és a párhuzamos számlálást)

A nézetablak tetején késleltetetten megjelenő betöltési progresszióna; alapértelmezés szerint 200 ms késleltetéssel, hogy elkerülje a gyors kérések villanását. Több párhuzamos hívás automatikusan egyetlen progressziónává egyesül.

## Használati példa

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Paraméterek és exportok

- `barStart(delay_ms = 200, host = null)`: elindít egy betöltési számlálást, és visszaadja az idempotens `done()` befejező függvényt; a `done()` ismételt meghívása biztonságos
- `barRun(fn, delay_ms = 200, host = null)`: aszinkron feladatot csomagol, automatikusan elindítja és leállítja a progressziónát, majd visszaadja a feladat eredményét
- `barDone(host)`: kényszeresen lezárja és eltávolítja a megadott gazdagépen lévő progressziónát
- `delay_ms`: a megjelenés késleltetése ms-ben; `0` az azonnali megjelenést jelenti
- `host`: a csatoláshoz használt tartálycsomópont; alapértelmezés szerint `document.body`
- az alapértelmezett export megegyezik a `barStart` függvénnyel
