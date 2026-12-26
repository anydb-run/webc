# Világos kódmegjelenítő konténer és egykattintásos másolás

Világos, enyhe gradiens üvegszerű textúrájú kódblokkok és egysoros parancskockák, beépített `Copy` ikonos másológombbal.

## Beépítési tudnivalók

Ha csak egyetlen szövegrész megjelenítésére van szükség, használja a `Code(dom, text)` függvényt. A nyelvi azonosító és a beágyazott mód elhagyható. Parancsváltozás esetén közvetlenül hívja a `setText(next)` függvényt; a másológomb a frissített tartalmat olvassa be. A kódblokk eltávolításakor hívja az `unmount()` függvényt, hogy a másolási interakciót is eltávolítsa.

## Használati példa

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paraméterek és visszatérési értékek

- `dom`: csatolási célként szolgáló gazdacsomópont
- `text`: Kezdeti kódsztring, amelyet később a `setText(text)` segítségével helyben frissítenek.
- `lang`: opcionális nyelvi azonosító
- `inline`: engedélyezi-e az egysoros, tömör parancsmódot; alapértelmezetten `false`
- Visszatérési érték: `[setText, unmount]` – tartalomfrissítő függvény és felszabadítási/takarító függvény
- Ha már létezik kódcsomópont, a `codeCopy(root, code)` néven exportált függvénnyel másológombot adhat a tartályhoz. A függvény által visszaadott tisztítófüggvény meghívásával a gomb eltávolítható, az eredeti kód pedig megmarad.
