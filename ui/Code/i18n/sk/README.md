# Svetlý kontajner na zobrazenie kódu s kopírovaním jediným kliknutím

Kódové bloky a rámce pre jednoradové príkazy so svetlým jemným gradientom a skleneným vzhľadom, integrované s tlačidlom na kopírovanie s ikonou `Copy`.

## Kľúčové body pripojenia

Ak sa zobrazuje iba jeden úryvok textu, použite `Code(dom, text)`. Označenie jazyka a vnútroriadkové režimy možno vynechať. Pri zmene príkazu priamo zavolajte `setText(next)`; tlačidlo kopírovania prečíta aktualizovaný obsah. Pri odstránení bloku kódu zavolajte `unmount()`, čím sa súčasne vyčistí aj interakcia kopírovania.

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
- Ak už existuje uzol kódu, použite menovaný export `codeCopy(root, code)` na pridanie tlačidla kopírovania do kontajnera. Volaním vrátenej funkcie na vyčistenie možno tlačidlo odstrániť a pôvodný kód zachovať.
