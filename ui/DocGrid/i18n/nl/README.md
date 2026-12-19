# Skelet voor responsieve documentatie- en pagina-uitlijningslay-out

Een puur op stijlen gebaseerd responsief gridsysteem dat de `Lg`-lay-outtokens hergebruikt om een uitlijningskader met maximale breedte `.PageW` te bieden, plus indelingsstandaarden voor documentatie in drie kolommen (`.DocGrid`) en demonstraties in twee kolommen (`.Col2`).

## Belangrijke integratiepunten

Importeer de stijlen bij de pagina-ingang en plaats de bestaande nodes in de volgorde van linkerzijbalk, hoofdtekst en inhoudsopgave. Voeg `NoToc` toe aan de container als er geen inhoudsopgave is, en `NoSide` als er geen zijbalk is. Het wisselen van breakpoints wordt afgehandeld door CSS; de pagina hoeft geen vensterresizelisting te registreren.

## Gebruiksvoorbeelden

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Uitleg van stijlklassen

- `.PageW`：hergebruikt `--w-max` (standaard `1360px`) en `--pad-x`, en blijft links/rechts pixel-perfect uitgelijnd met `.Nav` (zijbalken en dergelijke vereisen geen compensatie via negatieve marges meer)
- `.DocGrid` zorgt ervoor dat de hoofdtekst de resterende breedte tussen de twee zijbalken inneemt. De zijbalk is maximaal `236px` breed, de inhoudsopgave maximaal `216px`, respectievelijk beperkt tot `34%` en `24%` van de containerbreedte. Is de viewportbreedte niet groter dan `1100px`, dan wordt de rechter `.Toc` verborgen; is ze niet groter dan `760px`, dan wordt de lay-out samengevouwen tot één kolom.
- `.DocGrid.NoSide`: Indeling met twee kolommen zonder navigatie aan de linkerkant
- `.DocGrid.NoToc`: Zonder rechterinhoudsopgave wordt de rechterkolom vrijgegeven, zodat het hoofdtekstgebied de resterende breedte kan benutten (ondersteunt combinatie met `.WideSide` en `.NoSide`)
- `.DocGrid.WideSide` verhoogt de maximale zijbalkbreedte naar `252px`, geschikt voor tijdlijnkaarten. Is de viewportbreedte niet groter dan `1180px`, dan wordt de inhoudsopgave verborgen; is ze niet groter dan `860px`, dan wordt de lay-out samengevouwen tot één kolom.
- `.Col2` gebruikt Flex om de twee `.Col`-subkolommen even breed te maken. Is de viewportbreedte niet groter dan `900px`, dan worden de twee kolommen onder elkaar gerangschikt.
