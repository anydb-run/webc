# Nedtrekksvelger med flytende glass

En skreddersydd, ren funksjon for et flytende nedtrekksvelger med frostat glass-utseende. Støtter dynamisk oppdatering av alternativtekst under kjøring, navigering med piltastene og lukking ved klikk utenfor.

## Brukseksempel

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

## Parametere og returverdier

- `dom`: Vertsnoden som kontrollen monteres på
- `opt_li`: liste over opsjonstupler `[[value, label, meta?], ...]`, der `meta` er dempet hjelptekst til høyre, f.eks. antall artikler, med monospiserte sifre
- `val`: Forhåndsvalgt verdi
- Opsjonsnodene har `data-val` (verdi), `.OptTxt` (tekst) og valgfritt `.OptMeta` (hjelpetekst), slik at de kan rehydreres ut fra DOM-en etter kloning
- `onChange(val)`: Tilbakeringing ved endring av valg
- Returnerer `{ setVal, getVal, setOpts, unmount }`: funksjoner for å angi verdi, hente verdi, oppdatere alternativer dynamisk og utføre opprydding ved avmontering.
