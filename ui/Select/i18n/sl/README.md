# Spustni seznam s tekočim steklom

Po meri izdelan leteči spustni seznam z učinkom matiranega stekla kot čista funkcija, ki podpira dinamično posodabljanje oznak možnosti med izvajanjem, preklop s tipkovniškimi puščicami in zaprtje z klikom izven kontrola.

## Ključne točke za povezavo

Posamezen element se predstavi z `[value, label, meta?]`. Ko uporabnik izbere element, se sproži `onChange(value)`. Klic `setVal(value)` privzeto tiho posodobi vrednost; če je treba sinhronizirano obvestiti, se preda `setVal(value, true)`. `init(opt_li, val?)` sinhronizirano posodobi možnosti in izbrano vrednost; če je vrednost izpuščena, se ohrani še vedno veljavna izbira, sicer se izbere prvi element; ob odstranitvi se pokliče `unmount()`.

## Primer uporabe

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametri in vračane vrednosti

- `dom`: vozlišče gostitelj za priklop
- `opt_li`: seznam metapov možnosti `[[value, label, meta?], ...]`, `meta` je oslabljeno pomožno besedilo na desni, npr. število poglavij, prikazano z monospace številkami
- `val`: privzeto izbrana vrednost
- vozlišča možnosti vsebujejo `data-val` (vrednost), `.OptTxt` (besedilo) in neobvezno `.OptMeta` (pomožno besedilo), kar omogoča ponovno hidracijo na podlagi DOM-a po kloniranju
- `onChange(val)`: povratna klicna funkcija ob spremembi možnosti
- `Select(dom, onChange?)` vrne `{ init, setVal, getVal, unmount }`. `getVal()` prebere trenutno vrednost, `init` pa ne sproži `onChange`.
