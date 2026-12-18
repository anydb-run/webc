# Kör alakú, homályosított üveg hatású vissza gomb

A globális eszközgombok specifikációjával megegyező, kör alakú, homályosított üveg hatású vissza gomb, amely támogatja a hivatkozáson keresztüli navigációt és az egyéni kattintási visszahívásokat.

## Használati példa

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Paraméterek és visszatérési érték

- `dom`: a csatolás helyéül szolgáló gazdacsomópont
- `href`: az ugrási hivatkozás címe, alapértelmezett `'/'`; üres karakterlánc átadásakor kattintható gombként jelenik meg
- `onTap(e)`: opcionális kattintási visszahívás
- Visszatérési érték: `unmount()` tisztítófüggvény, eltávolítja a csomópontot, és felszabadítja az eseményeket és a nyelvi előfizetéseket
