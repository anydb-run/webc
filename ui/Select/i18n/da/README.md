# Dropdown-vælger i flydende glas

En tilpasset, svævende dropdown-vælgestyring i mat glas, implementeret som ren funktion, der understøtter dynamisk opdatering af valgemulighedstekst under kørsel, skift via piletaster på tastatur samt lukning ved klik uden for.

## Brugseksempel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametre og returværdier

- `dom`: Værtnoden, som komponenten monteres på
- `opt_li`: Liste over valgmuligheder. Understøtter strengarrays eller todimensionale arrays i formatet `[value, label]`
- `val`: Standardværdi
- `onChange(val)`: Callback ved valgændring
- Returnerer `{ setVal, getVal, setOpts, unmount }`: indstille værdi, hente værdi, dynamisk opdatere valgmuligheder samt afinstallerings- og oprydningfunktion
