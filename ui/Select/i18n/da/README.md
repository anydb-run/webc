# Dropdown-vælger i flydende glas

En tilpasset, svævende dropdown-vælgestyring i mat glas, implementeret som ren funktion, der understøtter dynamisk opdatering af valgemulighedstekst under kørsel, skift via piletaster på tastatur samt lukning ved klik uden for.

## Adgangspunkter

Et element udtrykkes som `[value, label, meta?]`. Når brugeren vælger, udløses `onChange(value)`. Når programmet kalder `setVal(value)`, opdateres værdien som standard lydløst. Hvis en synkron meddelelse er nødvendig, skal `setVal(value, true)` bruges. `init(opt_li, val?)` opdaterer synkront mulighederne og den valgte værdi. Hvis værdien udelades, bevares et stadig gyldigt valg; ellers vælges det første element. Ved afinstallation kaldes `unmount()`.

## Brugseksempel

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametre og returværdier

- `dom`: Værtnoden, som komponenten monteres på
- `opt_li`: liste over optionstupler `[[value, label, meta?], ...]`, hvor `meta` er den svækkede hjælpetekst til højre, f.eks. antal kapitler, med monospace-cifre
- `val`: Standardværdi
- Optionsknudepunkter har `data-val` (værdi), `.OptTxt` (tekst) og den valgfrie `.OptMeta` (hjælpetekst), så de kan genhydreres i DOM'en efter kloning
- `onChange(val)`: Callback ved valgændring
- `Select(dom, onChange?)` returnerer `{ init, setVal, getVal, unmount }`. `getVal()` læser den aktuelle værdi, og `init` udløser ikke `onChange`.
