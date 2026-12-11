# Rozbaľovací výberový prvok z tekutého skla

Čisto funkčný, na mieru vytvorený rozbaľovací výberový prvok s efektom matného skla, ktorý podporuje dynamickú aktualizáciu textu možností počas behu programu, prepínanie pomocou kurzorových klávesov na klávesnici a zatvorenie po kliknutí mimo jeho oblasti.

## Príklad použitia

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametre a návratové hodnoty

- `dom`: hostiteľský uzol pre montovanie
- `opt_li`: zoznam možností, podporuje pole reťazcov alebo dvojrozmerné pole `[value, label]`
- `val`: predvolene vybraná hodnota
- `onChange(val)`: spätné volanie pri zmene možnosti
- Vracia `{ setVal, getVal, setOpts, unmount }`: funkcie na nastavenie hodnoty, získanie hodnoty, dynamické aktualizovanie možností a odinštalovanie a čistenie zdrojov
