# Forindlæsning af moduler med preload

`preload(loader)` returnerer `[load, peek]`. Indlæsningen starter først ved det første kald af `load()`. Samtidige kald til samme modul deler ét Promise. Ved fejl genindlæses modulet ved næste kald. `peek()` returnerer synkront det allerede indlæste modul; hvis indlæsningen endnu ikke er færdig, returneres `undefined`.

`onIntent(button, load)` forindlæser, når markøren bevæges ind over knappen, knappen trykkes ned eller fokus flyttes via tastatur, og returnerer en funktion, der fjerner lytteren. Det anbefales kun at forindlæse moduler og først anmode om forretningsdata efter brugers klik, samt at bruge `lazyView` eller `lazyDialog` til at vise ventetid og mulighed for at prøve igen.

## Parametre og eksport

- `loadCached(loader)` returnerer en indlæsningsfunktion. Første kald og samtidige kald deler det samme Promise. Ved succes returneres den cachelagrede værdi synkront, og ved fejl kan forsøget gentages. Velegnet til scenarier, hvor allerede indlæste komponenter skal monteres synkront.
- `loadOnce(loader)` returnerer kun indlæsningsfunktionen og egner sig til knapper og popups, hvor det ikke er nødvendigt at læse resultatet synkront. Samtidige kald deler samme Promise, og ved fejl kan indlæsningen forsøges igen.
- `preload(loader)`: `loader()` returnerer et Promise eller et venteligt resultat af en modulimport. `load()` returnerer det delte indlæsnings-Promise; ved fejl ryddes cachen, så indlæsningen kan forsøges igen, og `peek()` returnerer det færdige modul.
- `onIntent(el, load)`: Lytter til `pointerenter`, `pointerdown` og `focus`-begivenheder på `el` og kalder `load()`. Returnerer en funktion, der fjerner lytteren. Ved begivenhedsudløsning ignoreres indlæsningsfejl, men den egentlige indlæsning kan stadig kaldes igen via `load()`, hvor fejl kan håndteres.
