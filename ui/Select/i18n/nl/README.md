# Dropdown-selector voor vloeibaar glas

Een op een pure functie gebaseerde zwevende dropdown-selector met matglas-effect, die dynamische updates van optieteksten tijdens runtime, navigatie met pijltjestoetsen en sluiten via externe klik ondersteunt.

## Belangrijke integratiepunten

Gebruik `[value, label, meta?]` om een item voor te stellen. Na een keuze door de gebruiker wordt `onChange(value)` geactiveerd. Wanneer het programma `setVal(value)` aanroept, wordt de waarde standaard stilzwijgend bijgewerkt; voor een synchrone melding roep je `setVal(value, true)` aan. `init(opt_li, val?)` werkt de opties en de geselecteerde waarde synchroon bij. Als de waarde wordt weggelaten, blijft de nog geldige selectie behouden, anders wordt het eerste item geselecteerd. Roep bij het ontkoppelen `unmount()` aan.

## Gebruiksvoorbeeld

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan het element wordt gemonteerd
- `opt_li`: lijst van optietupels `[[value, label, meta?], ...]`, waarbij `meta` de vervaagde hulptekst rechts is, zoals het aantal delen, weergegeven met monospace-cijfers
- `val`: de standaard geselecteerde waarde
- Optieknooppunten bevatten `data-val` (waarde), `.OptTxt` (tekst) en optioneel `.OptMeta` (hulptekst), zodat ze na klonen opnieuw via de DOM kunnen worden gehydrateerd
- `onChange(val)`: de callbackfunctie bij een wijziging van de geselecteerde optie
- `Select(dom, onChange?)` geeft `{ init, setVal, getVal, unmount }` terug. `getVal()` leest de huidige waarde; `init` activeert `onChange` niet.
