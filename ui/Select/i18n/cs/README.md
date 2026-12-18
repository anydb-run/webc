# Rozbalovací výběr z tekutého skla

Plovoucí rozbalovací výběrový prvek s efektem matného skla, plně přizpůsobitelný čistými funkcemi. Podporuje dynamickou aktualizaci textu možností v době běhu, přepínání pomocí šipek na klávesnici i zavření kliknutím mimo.

## Příklad použití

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

## Parametry a návratové hodnoty

- `dom`: uzel, ke kterému se komponenta připojí
- `opt_li`: seznam tupleů možností `[[value, label, meta?], ...]`, `meta` je slaběji zvýrazněný pomocný text napravo, např. počet částí, zobrazený monospace číslicemi
- `val`: výchozí vybraná hodnota
- Uzly možností nesou `data-val` (hodnotu), `.OptTxt` (text) a volitelný `.OptMeta` (pomocný text), což po naklonování usnadňuje opětovné naplnění dat dle DOM
- `onChange(val)`: zpětné volání při změně možnosti
- Vrací `{ setVal, getVal, setOpts, unmount }`: nastavení hodnoty, načtení hodnoty, dynamické osvěžení možností a funkce pro vyčištění při odinstalaci
