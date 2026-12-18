# Világos kódmegjelenítő konténer és egykattintásos másolás

Világos, enyhe gradiens üvegszerű textúrájú kódblokkok és egysoros parancskockák, beépített `Copy` ikonos másológombbal.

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
