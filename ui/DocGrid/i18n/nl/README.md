# Skelet voor responsieve documentatie- en pagina-uitlijningslay-out

Een puur op stijlen gebaseerd responsief gridsysteem dat de `Lg`-lay-outtokens hergebruikt om een uitlijningskader met maximale breedte `.PageW` te bieden, plus indelingsstandaarden voor documentatie in drie kolommen (`.DocGrid`) en demonstraties in twee kolommen (`.Col2`).

## Gebruiksvoorbeelden

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Uitleg van stijlklassen

- `.PageW`：hergebruikt `--w-max` (standaard `1360px`) en `--pad-x`, en blijft links/rechts pixel-perfect uitgelijnd met `.Nav` (zijbalken en dergelijke vereisen geen compensatie via negatieve marges meer)
- `.DocGrid`: Drie kolommen vullen `.PageW` volledig (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); op smalle schermen wordt de rechter `.Toc` automatisch ingeklapt en tot één kolom teruggebracht
- `.DocGrid.NoSide`: Indeling met twee kolommen zonder navigatie aan de linkerkant
- `.DocGrid.NoToc`: Zonder rechterinhoudsopgave wordt de rechterkolom vrijgegeven, zodat het hoofdtekstgebied de resterende breedte kan benutten (ondersteunt combinatie met `.WideSide` en `.NoSide`)
- `.DocGrid.WideSide`: Maakt de linkerkolom breder (`--w-side-wide`, geschikt voor een inhoudsopgave met tijdlijnkaarten); onder `860px` wordt deze tot één kolom teruggebracht
- `.Col2`: Container voor twee gelijke kolommen (te gebruiken met subkolommen van `.Col`); wordt onder `900px` ingeklapt tot één kolom
