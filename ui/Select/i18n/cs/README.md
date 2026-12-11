# Rozbalovací výběr z tekutého skla

Plovoucí rozbalovací výběrový prvek s efektem matného skla, plně přizpůsobitelný čistými funkcemi. Podporuje dynamickou aktualizaci textu možností v době běhu, přepínání pomocí šipek na klávesnici i zavření kliknutím mimo.

## Příklad použití

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametry a návratové hodnoty

- `dom`: uzel, ke kterému se komponenta připojí
- `opt_li`: seznam možností, podporuje pole řetězců nebo dvourozměrné pole `[value, label]`
- `val`: výchozí vybraná hodnota
- `onChange(val)`: zpětné volání při změně možnosti
- Vrací `{ setVal, getVal, setOpts, unmount }`: nastavení hodnoty, načtení hodnoty, dynamické osvěžení možností a funkce pro vyčištění při odinstalaci
