# Bepaling van toetsenbordinvoerstatus en toegankelijkheidstriggering

Biedt een methode om bewerkbare invoerelementen te detecteren en koppelt Enter / Space-toetsen voor activering, ter beschikking voor aangepaste knoppen en globale sneltoetsen.

## Belangrijke integratiepunten

Wanneer u toetsenbordactivering integreert voor aangepaste besturingselementen, gebruikt u `onKeyTap(el, fn)` om de Enter- en de spatiebalktoets te binden; bij het loskoppelen voert u de geretourneerde ontkoppelingsfunctie uit. Native knoppen hebben al toetsenbordactiveringsgedrag. Voor sneltoetsen op de pagina kunt u eerst `isEditable(event.target)` gebruiken om tekstinvoer uit te sluiten.

## Gebruiksvoorbeeld

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Geëxporteerde interfaces

- `isEditable(el)`: bepaalt of een node een `INPUT`, `TEXTAREA`, `SELECT` of een bewerkbaar gebied is
- `onKeyTap(el, fn)`: koppelt de `Enter`- en `Space`-toetsactivering aan een niet-native knopnode en geeft de ontbindingsfunctie terug

## Lijsten, rasters en tabbladen

- `verticalStep(event)` geeft bij de pijl omhoog `-1` terug en bij de pijl omlaag `1`.
- `horizontalStep(event, root?)` verwerkt de pijltjestoetsen links en rechts op basis van de leesrichting. Standaard wordt de documentrichting gebruikt; wanneer een container wordt meegegeven, wordt de werkelijke lay-outrichting van de container gebruikt voor de beoordeling.
- Deze twee functies blokkeren alleen het standaardgedrag van de corresponderende pijltjestoetsen. Voor andere toetsen, toetsaanslagen tijdens de samenstelling via een invoermethode en reeds verwerkte gebeurtenissen wordt `0` geretourneerd.
- `cycleIndex(index, delta, size)` cyclust met een stap van `1` of `-1` tussen de uiteinden van de lijst. Wanneer er geen item is geselecteerd, wordt bij het eerste of het laatste item gestart; voor een lege lijst wordt `-1` geretourneerd.
