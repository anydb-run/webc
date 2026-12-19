# Vastzittende zijbalk die positie en hoogte aanpast aan de bovenste navigatie

Voeg `.DocRail` toe aan de zijbalk, zodat deze naast de hoofdinhoud wordt geplaatst. Bij het scrollen blijft de zijbalk onder de navigatie staan en kan deze onafhankelijk scrollen als de inhoud te lang is.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` bepaalt de vastzittende positie; standaard is 82 px gereserveerd.
- `--rail-gap` bepaalt de onderkantmarge; standaard is 20 px gereserveerd. De maximale hoogte wordt met deze twee afstanden verminderd vanaf `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) en [Timeline](https://webc.site/zh/ui/Timeline) bevatten al de stijlen voor de zijbalk. Voor een meerkolomsindeling kan [DocGrid](https://webc.site/zh/ui/DocGrid) worden gebruikt.
