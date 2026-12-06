# Letvægtet nativt dropdown-valg

Et letvægtet dropdown-kontrol, der kombinerer en gennemsigtig nativ `select` med et neutralt glasagtigt label og giver en native pop-up-oplevelse på både desktop og mobil.

## Brugseksempel

```js
const [setVal, getVal, unmount] = Select(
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
- Returnerer `[setVal, getVal, unmount]`: Funktioner til at sætte værdi, hente værdi og afmontere oprydning
