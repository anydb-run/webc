---
publish: false
---

# Kristalschotels en boogbaanjagers

De indie-game toont vijf schotels. Sleep de jager om te richten en houd ingedrukt om te vuren. Elke treffer kost één energievakje en de schotel ontwijkt zijwaarts.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` is door de vraaggenerator gegenereerde data van 5761 bytes, met daarin de initiële bewegingsfase en het interleaved opgeslagen patroonhelderheid. De component heeft geen toegang tot het juiste antwoord, de legenda of het netwerk.
- `onBreak(commands, input, x, y)` ontvangt de operatielog, het invoertype en de doorbraakpositie. Het coördinatensysteem is 1000 × 1200. Bij een time-out wordt `onExpire()` afgevurd. Van de twee mogelijke resultaten wordt er slechts één geactiveerd.
- `setActive(false)` laat de ingedrukte toetsen los en stopt het tekenen; de tijd gaat door. Voor het verwijderen gebruik je `drop()`.
- WebGPU is verantwoordelijk voor de nevels, kristalreflecties en de buitenhuid van de schotels. Bij verminderde dynamische effecten, verlies van het apparaat of afwezigheid van WebGPU worden de platte schotels, patronen en dezelfde bediening behouden.
- De teksten worden geleverd door het componentwoordenboek. De schuifbaan en de uitleg delen het horizontale middelpunt; bij een taalomzetting worden de tekst, de toegankelijkheidsnaam en de aftelcijfers ter plekke bijgewerkt.
