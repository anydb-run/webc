# Spustni seznam s tekočim steklom

Po meri izdelan leteči spustni seznam z učinkom matiranega stekla kot čista funkcija, ki podpira dinamično posodabljanje oznak možnosti med izvajanjem, preklop s tipkovniškimi puščicami in zaprtje z klikom izven kontrola.

## Primer uporabe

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

## Parametri in vračane vrednosti

- `dom`: vozlišče gostitelj za priklop
- `opt_li`: seznam metapov možnosti `[[value, label, meta?], ...]`, `meta` je oslabljeno pomožno besedilo na desni, npr. število poglavij, prikazano z monospace številkami
- `val`: privzeto izbrana vrednost
- vozlišča možnosti vsebujejo `data-val` (vrednost), `.OptTxt` (besedilo) in neobvezno `.OptMeta` (pomožno besedilo), kar omogoča ponovno hidracijo na podlagi DOM-a po kloniranju
- `onChange(val)`: povratna klicna funkcija ob spremembi možnosti
- Vrne `{ setVal, getVal, setOpts, unmount }`: funkcije za nastavitev vrednosti, pridobivanje vrednosti, dinamično osveževanje možnosti ter odstranitev in čiščenje
