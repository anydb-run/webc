# Lahkotni izvorni spustni seznam

Lahkotni spustni nadzor, ki prozoren izvorni `select` preloži z nevtralno stekleno nalepko ter zagotavlja izvorno izkušnjo pojavnih oken tako na namizju kot na mobilnih napravah.

## Primer uporabe

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametri in vračane vrednosti

- `dom`: vozlišče gostitelj za priklop
- `opt_li`: seznam možnosti, podpira polniz nizov ali dvodimenzionalni polniz `[value, label]`
- `val`: privzeto izbrana vrednost
- `onChange(val)`: povratna klicna funkcija ob spremembi možnosti
- Vrača `[setVal, getVal, unmount]`: funkcije za nastavitev, pridobitev ter odstranitev in čiščenje
