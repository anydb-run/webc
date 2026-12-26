# Rozbalovací výběr z tekutého skla

Plovoucí rozbalovací výběrový prvek s efektem matného skla, plně přizpůsobitelný čistými funkcemi. Podporuje dynamickou aktualizaci textu možností v době běhu, přepínání pomocí šipek na klávesnici i zavření kliknutím mimo.

## Klíčové body připojení

Položka se zadává jako `[value, label, meta?]`. Po výběru uživatelem se spustí `onChange(value)`. Volání `setVal(value)` provede výchozí tichou aktualizaci, při nutnosti synchronní notifikace se předá `setVal(value, true)`. `init(opt_li, val?)` synchronně aktualizuje možnosti i vybranou hodnotu, při vynechání hodnoty se zachová stávající volba, pokud je stále platná, jinak se vybere první položka, při odmontování se vyvolá `unmount()`.

## Příklad použití

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametry a návratové hodnoty

- `dom`: uzel, ke kterému se komponenta připojí
- `opt_li`: seznam tupleů možností `[[value, label, meta?], ...]`, `meta` je slaběji zvýrazněný pomocný text napravo, např. počet částí, zobrazený monospace číslicemi
- `val`: výchozí vybraná hodnota
- Uzly možností nesou `data-val` (hodnotu), `.OptTxt` (text) a volitelný `.OptMeta` (pomocný text), což po naklonování usnadňuje opětovné naplnění dat dle DOM
- `onChange(val)`: zpětné volání při změně možnosti
- `Select(dom, onChange?)` vrací `{ init, setVal, getVal, unmount }`. `getVal()` načte aktuální hodnotu a `init` nevyvolá `onChange`.
