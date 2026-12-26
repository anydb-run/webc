---
publish: false
---

# Kryštálové lietajúce taniere a oblúkové stíhačky

Nezávislá hra predstavuje päť lietajúcich tanierov. Ťahaním stíhačky cielite, podržaním spúšťate paľbu. Každý zásah odpočíta jednu bunku energie a lietajúci tanier uhnú do strany.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` je 5761-bajtové dáta vygenerované stranou zadávania, obsahujúce počiatočnú fázu pohybu a striedavo uloženú jasnosť vzoru. Komponent nemá prístup k správnej odpovedi, legende ani k sieti.
- `onBreak(commands, input, x, y)` prijíma záznam operácií, typ vstupu a polohu ničenia. Súradnicový systém má rozmery 1000 × 1200. Vypršanie času spustí `onExpire()`. Z dvoch možných výsledkov sa spustí iba jeden.
- `setActive(false)` uvoľní stlačené tlačidlá a zastaví vykresľovanie; čas ďalej plynie. Na odinštalovanie sa používa `drop()`.
- WebGPU zabezpečuje hmloviny, odrazy kryštálov a plášť lietajúcich tanierov. Pri obmedzení dynamických efektov, strate zariadenia alebo neprítomnosti WebGPU zostanú zachované ploché lietajúce taniere, vzory a rovnaké ovládanie.
- Textové obsahy poskytuje slovník komponentu. Posuvná koľajnica a popis zdieľajú stred vodorovnej osi; pri zmene jazyka sa na mieste aktualizuje text, bezbariérový názov aj číselné hodnoty odpočítavania.
