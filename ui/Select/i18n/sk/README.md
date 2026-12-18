# Rozbaľovací výberový prvok z tekutého skla

Čisto funkčný, na mieru vytvorený rozbaľovací výberový prvok s efektom matného skla, ktorý podporuje dynamickú aktualizáciu textu možností počas behu programu, prepínanie pomocou kurzorových klávesov na klávesnici a zatvorenie po kliknutí mimo jeho oblasti.

## Príklad použitia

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

## Parametre a návratové hodnoty

- `dom`: hostiteľský uzol pre montovanie
- `opt_li`: zoznam tuplov možností `[[value, label, meta?], ...]`, `meta` je oslabený pomocný text napravo (napr. počet dielov), zobrazený monospace číslicami
- `val`: predvolene vybraná hodnota
- Uzel možnosti má `data-val` (hodnota), `.OptTxt` (text) a voliteľný `.OptMeta` (pomocný text), čo uľahčuje opätovnú hydratáciu podľa DOM po naklonovaní
- `onChange(val)`: spätné volanie pri zmene možnosti
- Vracia `{ setVal, getVal, setOpts, unmount }`: funkcie na nastavenie hodnoty, získanie hodnoty, dynamické aktualizovanie možností a odinštalovanie a čistenie zdrojov
