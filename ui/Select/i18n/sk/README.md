# Ľahký natívny výberový zoznam

Ľahký výberový ovládací prvok, ktorý kombinuje priehľadný natívny prvok `select` s neutrálnou etiketou v štýle skla a zachováva natívne vyskakovacie správanie na stolných aj mobilných zariadeniach.

## Príklad použitia

```js
const [setVal, getVal, unmount] = Select(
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
- Navráti `[setVal, getVal, unmount]`: funkcie na nastavenie a získanie hodnoty a na odmontovanie a vyčistenie
