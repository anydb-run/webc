# Kruhové tlačidlo späť s matným sklom

Kruhové tlačidlo späť s matným sklom, ktoré zodpovedá špecifikáciám globálnych nástrojových tlačidiel; podporuje preskakovanie na odkaz aj vlastné spätné volania pri kliknutí.

## Kľúčové body integrácie

Ak ide len o odkaz, stačí odovzdať `Back(dom, href)`. Pri napojení na router odovzdajte navyše `onTap(event)`; komponent zablokuje predvolené presmerovanie odkazu a smer určuje spätné volanie. Pre čisté tlačidlo použite prázdnu adresu. Pri odstránení navigácie zavolajte vrátenú funkciu odinštalovania.

## Príklad použitia

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametre a návratové hodnoty

- `dom`: uzol, do ktorého sa komponent namontuje
- `href`: adresa odkazu na preskakovanie, predvolene `'/'`; pri odovzdaní prázdneho reťazca sa vykreslí ako klikateľné tlačidlo
- `onTap(e)`: voliteľné spätné volanie pri kliknutí
- Návratová hodnota: funkcia `unmount()` na vyčistenie; odstráni uzol a uvoľní odbery udalostí a jazykových zmien
