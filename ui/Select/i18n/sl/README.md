# Spustni seznam s tekočim steklom

Po meri izdelan leteči spustni seznam z učinkom matiranega stekla kot čista funkcija, ki podpira dinamično posodabljanje oznak možnosti med izvajanjem, preklop s tipkovniškimi puščicami in zaprtje z klikom izven kontrola.

## Primer uporabe

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Vrne `{ setVal, getVal, setOpts, unmount }`: funkcije za nastavitev vrednosti, pridobivanje vrednosti, dinamično osveževanje možnosti ter odstranitev in čiščenje
