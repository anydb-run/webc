# Folyékonyüveg legördülő választó

Tiszta függvénnyel testreszabott, mattüveg lebegő legördülő választóvezérlő, amely támogatja az opciók szövegének futásidőben történő dinamikus frissítését, a billentyűzet nyílbillentyűivel történő váltást, valamint a külső kattintással történő bezárást.

## Használati példa

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paraméterek és visszatérési értékek

- `dom`: a csatoláshoz használt gazdacsomópont
- `opt_li`: az opciók listája; elfogadja a karakterláncok tömbjét vagy `[value, label]` kétdimenziós tömböt
- `val`: az alapértelmezett kiválasztott érték
- `onChange(val)`: az opcióváltozás hívófüggvénye
- Visszaadja `{ setVal, getVal, setOpts, unmount }`: értékbeállítás, értéklekérdezés, az opciók dinamikus frissítése és az eltávolítási, tisztítási függvény
