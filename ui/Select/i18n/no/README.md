# Nedtrekksvelger med flytende glass

En skreddersydd, ren funksjon for et flytende nedtrekksvelger med frostat glass-utseende. Støtter dynamisk oppdatering av alternativtekst under kjøring, navigering med piltastene og lukking ved klikk utenfor.

## Viktige punkter for tilkobling

Bruk `[value, label, meta?]` til å angi et element. Når brukeren velger, utløses `onChange(value)`. Når programmet kaller `setVal(value)`, oppdateres verdien i stillhet som standard; hvis synkron varsling er nødvendig, sendes `setVal(value, true)`. `init(opt_li, val?)` oppdaterer alternativene og den valgte verdien synkront. Hvis verdien utelates, beholdes et fortsatt gyldig valg; ellers velges det første alternativet. Ved avinstallering kalles `unmount()`.

## Brukseksempel

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametere og returverdier

- `dom`: Vertsnoden som kontrollen monteres på
- `opt_li`: liste over opsjonstupler `[[value, label, meta?], ...]`, der `meta` er dempet hjelptekst til høyre, f.eks. antall artikler, med monospiserte sifre
- `val`: Forhåndsvalgt verdi
- Opsjonsnodene har `data-val` (verdi), `.OptTxt` (tekst) og valgfritt `.OptMeta` (hjelpetekst), slik at de kan rehydreres ut fra DOM-en etter kloning
- `onChange(val)`: Tilbakeringing ved endring av valg
- `Select(dom, onChange?)` returnerer `{ init, setVal, getVal, unmount }`. `getVal()` leser den gjeldende verdien, og `init` utløser ikke `onChange`.
