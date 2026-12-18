# Svetlý kontajner na zobrazenie kódu s kopírovaním jediným kliknutím

Kódové bloky a rámce pre jednoradové príkazy so svetlým jemným gradientom a skleneným vzhľadom, integrované s tlačidlom na kopírovanie s ikonou `Copy`.

## Príklad použitia

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametre a návratové hodnoty

- `dom`: uzol hostiteľa pre pripojenie
- `text`: počiatočný reťazec kódu, ktorý sa následne aktualizuje priamo v mieste pomocou `setText(text)`
- `lang`: voliteľný identifikátor jazyka
- `inline`: zapnutie komprimovaného režimu jednoradových príkazov, predvolené `false`
- Vracia `[setText, unmount]`: funkcia na aktualizáciu obsahu a funkcia na odmontovanie a vyčistenie
