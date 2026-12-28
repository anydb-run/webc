# Rozbaľovací výberový prvok z tekutého skla

Čisto funkčný, na mieru vytvorený rozbaľovací výberový prvok s efektom matného skla, ktorý podporuje dynamickú aktualizáciu textu možností počas behu programu, prepínanie pomocou kurzorových klávesov na klávesnici a zatvorenie po kliknutí mimo jeho oblasti.

## Kľúčové body integrácie

Položku reprezentuje `[value, label, meta?]`. Po výbere používateľa sa spustí `onChange(value)`. Program zavolá `setVal(value)` a výchozím spôsobom aktualizáciu vykoná potichu; ak je potrebné synchronne oznámiť, prevezme sa `setVal(value, true)`. `init(opt_li, val?)` synchronizovane aktualizuje možnosti aj vybratú hodnotu. Ak sa hodnota vynechá, zostane platný výber; inak sa vyberie prvá položka. Pri odinštalovaní sa zavolá `unmount()`.

## Príklad použitia

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametre a návratové hodnoty

- `dom`: hostiteľský uzol pre montovanie
- `opt_li`: zoznam tuplov možností `[[value, label, meta?], ...]`, `meta` je oslabený pomocný text napravo (napr. počet dielov), zobrazený monospace číslicami
- `val`: predvolene vybraná hodnota
- Uzel možnosti má `data-val` (hodnota), `.OptTxt` (text) a voliteľný `.OptMeta` (pomocný text), čo uľahčuje opätovnú hydratáciu podľa DOM po naklonovaní
- `onChange(val)`: spätné volanie pri zmene možnosti
- `Select(dom, onChange?)` vráti `{ init, setVal, getVal, unmount }`. `getVal()` načíta aktuálnu hodnotu, `init` nespustí `onChange`.
