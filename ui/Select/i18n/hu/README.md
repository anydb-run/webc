# Könnyűsúlyú, natív lenyíló választó

Egy könnyűsúlyú lenyíló vezérlő, amely egy átlátszó, natív `select` elemre helyez egy semleges, üveghatású címkét, így asztali és mobilos környezetben egyaránt a natív felugró menü élményét kínálja.

## Használati példa

```js
const [setVal, getVal, unmount] = Select(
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
- Visszatér `[setVal, getVal, unmount]` értéket: értékbeállítás-, értéklekérés- és csatolásmegszüntető függvények
