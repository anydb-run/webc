# Vooraf laden van de preload-module

`preload(loader)` geeft `[load, peek]` terug. Pas bij de eerste aanroep van `load()` begint het laden. Gelijktijdige aanroepen voor dezelfde module delen één Promise. Na een mislukte poging wordt bij de volgende aanroep opnieuw geladen. `peek()` geeft synchroon de reeds geladen module terug; als het laden nog niet is voltooid, wordt `undefined` teruggegeven.

`onIntent(button, load)` laadt vooraf wanneer de pointer eroverheen beweegt, wordt ingedrukt of via de toetsenbordfocus wordt bereikt, en geeft de functie terug waarmee de listeners worden verwijderd. Het wordt aanbevolen alleen de module vooraf te laden, pas na een klik van de gebruiker de bedrijfsdata op te vragen en `lazyView` of `lazyDialog` te gebruiken om de wachttijd en opnieuw proberen weer te geven.

## Parameters en exports

- `loadCached(loader)` geeft een laadfunctie terug. De eerste aanroep en gelijktijdige aanroepen delen dezelfde Promise. Bij succes wordt de gecachte waarde synchroon geretourneerd; bij een fout kan de aanroep opnieuw worden geprobeerd. Geschikt voor scenario's waarin reeds geladen componenten synchroon moeten worden gemount.
- `loadOnce(loader)` geeft alleen de laadfunctie terug en is geschikt voor knoppen en pop-ups die geen synchrone toegang tot het resultaat nodig hebben. Gelijktijdige aanroepen delen dezelfde Promise; na een mislukking kan opnieuw worden geprobeerd.
- `preload(loader)`: `loader()` geeft een Promise of een wachtbaar resultaat van een module-import terug. `load()` geeft de gedeelde laad-Promise terug; bij een laadfout wordt de cache gewist zodat bij de volgende poging opnieuw kan worden geprobeerd, en `peek()` geeft de reeds geladen module terug.
- `onIntent(el, load)`: luistert naar de gebeurtenissen `pointerenter`, `pointerdown` en `focus` van `el` en roept `load()` aan, en geeft de functie terug waarmee de listeners worden verwijderd. Bij het inlossen van een gebeurtenis worden laadfouten genegeerd; bij het daadwerkelijke laden kan `load()` nog steeds opnieuw worden aangeroepen en kan de fout worden afgehandeld.
