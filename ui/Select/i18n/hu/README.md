# Folyékonyüveg legördülő választó

Tiszta függvénnyel testreszabott, mattüveg lebegő legördülő választóvezérlő, amely támogatja az opciók szövegének futásidőben történő dinamikus frissítését, a billentyűzet nyílbillentyűivel történő váltást, valamint a külső kattintással történő bezárást.

## Használati példa

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Paraméterek és visszatérési értékek

- `dom`: a csatoláshoz használt gazdacsomópont
- `opt_li`: opciók tuple-listája `[[value, label, meta?], ...]`, ahol a `meta` a jobb oldalon halványabban megjelenített kiegészítő szöveg, például fejezetszám, monospace számokkal
- `val`: az alapértelmezett kiválasztott érték
- Az opciós csomópontok `data-val` (érték), `.OptTxt` (szöveg) és opcionális `.OptMeta` (kiegészítő szöveg) attribútumokkal rendelkeznek, így klónozás után a DOM alapján újra hidrálhatók
- `onChange(val)`: az opcióváltozás hívófüggvénye
- Visszaadja `{ setVal, getVal, setOpts, unmount }`: értékbeállítás, értéklekérdezés, az opciók dinamikus frissítése és az eltávolítási, tisztítási függvény
