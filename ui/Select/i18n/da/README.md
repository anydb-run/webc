# Dropdown-vælger i flydende glas

En tilpasset, svævende dropdown-vælgestyring i mat glas, implementeret som ren funktion, der understøtter dynamisk opdatering af valgemulighedstekst under kørsel, skift via piletaster på tastatur samt lukning ved klik uden for.

## Brugseksempel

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

## Parametre og returværdier

- `dom`: Værtnoden, som komponenten monteres på
- `opt_li`: liste over optionstupler `[[value, label, meta?], ...]`, hvor `meta` er den svækkede hjælpetekst til højre, f.eks. antal kapitler, med monospace-cifre
- `val`: Standardværdi
- Optionsknudepunkter har `data-val` (værdi), `.OptTxt` (tekst) og den valgfrie `.OptMeta` (hjælpetekst), så de kan genhydreres i DOM'en efter kloning
- `onChange(val)`: Callback ved valgændring
- Returnerer `{ setVal, getVal, setOpts, unmount }`: indstille værdi, hente værdi, dynamisk opdatere valgmuligheder samt afinstallerings- og oprydningfunktion
