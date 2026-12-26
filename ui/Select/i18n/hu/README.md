# Folyékonyüveg legördülő választó

Tiszta függvénnyel testreszabott, mattüveg lebegő legördülő választóvezérlő, amely támogatja az opciók szövegének futásidőben történő dinamikus frissítését, a billentyűzet nyílbillentyűivel történő váltást, valamint a külső kattintással történő bezárást.

## Integrációs tudnivalók

Egy elemet `[value, label, meta?]` formában adunk meg. A felhasználó kiválasztásakor `onChange(value)` hívódik. A `setVal(value)` alapértelmezés szerint csendesen frissít; szinkronos értesítéshez `setVal(value, true)` adása szükséges. Az `init(opt_li, val?)` szinkronosan frissíti a listát és a kiválasztott értéket; ha az érték el van hagyva, a meglévő, még érvényes választást megőrzi, különben az első elemet jelöli ki. Elszereléskor `unmount()` hívandó.

## Használati példa

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Paraméterek és visszatérési értékek

- `dom`: a csatoláshoz használt gazdacsomópont
- `opt_li`: opciók tuple-listája `[[value, label, meta?], ...]`, ahol a `meta` a jobb oldalon halványabban megjelenített kiegészítő szöveg, például fejezetszám, monospace számokkal
- `val`: az alapértelmezett kiválasztott érték
- Az opciós csomópontok `data-val` (érték), `.OptTxt` (szöveg) és opcionális `.OptMeta` (kiegészítő szöveg) attribútumokkal rendelkeznek, így klónozás után a DOM alapján újra hidrálhatók
- `onChange(val)`: az opcióváltozás hívófüggvénye
- A `Select(dom, onChange?)` `{ init, setVal, getVal, unmount }`-t ad vissza. A `getVal()` a jelenlegi értéket olvassa ki; az `init` nem indítja el az `onChange`-t.
