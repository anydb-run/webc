# Volgen en markeren van scroll-ankers

Een lichtgewicht, pure JS-scrolllistener die in realtime de index berekent van de huidige kop die zichtbaar is in het viewport of de scrollcontainer, en zo de automatische markering van de zijbalk-inhoudsopgave aanstuurt; tevens wordt de automatische koptekstscanner `spyScan` aangeboden.

## Belangrijke integratiepunten

Geef de titelknopen in leesvolgorde en `onActive(index, el)` door. Bij het binden wordt het huidige item onmiddellijk gesynchroniseerd; daarna wordt de callback alleen aangeroepen wanneer het actieve item verandert. Nadat de inhoud opnieuw is opgebouwd, wordt eerst de oude listener verwijderd en vervolgens opnieuw gebonden met de nieuwe titellijst.

## Gebruiksvoorbeeld

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameters en exports

- Standaard exporteert `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` is een vaste array van elementen, luistert naar het scroll-evenement van `scroll_view`, en roept `onActive(idx, el)` aan wanneer het indexnummer van het overeenkomende element verandert. Geeft de opruimfunctie `unmount()` terug.
- Genaamde export `spyScan(container, sel = 'h2[id], h3[id]')`: scant de kop-elementen met een `id`-attribuut binnen de container en geeft `[[id, text, level, el], ...]` terug
