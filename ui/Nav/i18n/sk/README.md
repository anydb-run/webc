# Priehľadný plávajúci stropný navigačný panel

Priehľadný navigačný panel bez rámika s bočnými slotmi, ktorý sa pri posúvaní kontajnera nadol automaticky skryje a pri posúvaní nahor vysunie.

## Príklad použitia

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametre a návratové hodnoty

- `dom`: uzol hostiteľa pre pripojenie
- `scroll_view`: voliteľný kontajner na sledovanie posúvania; po odovzdaní sa aktivuje skrývanie pri posúvaní nadol a zobrazovanie pri posúvaní nahor
- Navracia `[left, right, unmount]`: kontajnery pre ľavý a pravý slot a funkcia na odinštalovanie a vyčistenie
