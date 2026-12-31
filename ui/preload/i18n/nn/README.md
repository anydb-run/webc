# Forhandslading av modulen

`preload(loader)` returnerer `[load, peek]`. Lastinga byrjar først ved første kall til `load()`, og samtidige kall for same modul deler eitt Promise. Dersom det mislykkast, blir modulen lasta på nytt ved neste kall. `peek()` returnerer synkront den lasta modulen, og returnerer `undefined` dersom lastinga enno ikkje er fullført.

`onIntent(button, load)` forhandslastar når peikaren går inn over elementet, blir trykt ned, eller når elementet får tastaturfokus, og returnerer ei funksjon som fjernar lyttinga. Det er tilrådd å berre forhandslaste modulen, vente til brukaren klikkar før ein ber om forretningsdata, og bruke `lazyView` eller `lazyDialog` til å vise venting og moglegheit for å prøve på nytt.

## Parametrar og eksport

- `loadCached(loader)` returnerer ein lastefunksjon. Ved første kalling og samtidige kallingar deler ein same Promise. Ved suksess returnerer han synkront den bufrerte verdien, og ved feil kan ein prøve på nytt. Passar for scenario der ein treng å montere ein allereie lasta komponent synkront.
- `loadOnce(loader)` returnerer berre lastingsfunksjonen og eignar seg for knappar og popup-vindauge som ikkje treng å lese resultatet synkront. Samtidige kall deler same Promise, og ein kan prøve på nytt etter eit feilsvar.
- `preload(loader)`: `loader()` returnerer eit Promise eller eit ventbart modulimportresultat. `load()` returnerer det delte lastings-Promise-et, og ved feil blir buffen tömd slik at ein kan prøve på nytt, medan `peek()` returnerer den ferdig lasta modulen.
- `onIntent(el, load)`: Lyttar til hendingane `pointerenter`, `pointerdown` og `focus` på `el` og kallar `load()`. Returnerer ei funksjon som fjernar lyttinga. Lastingsfeil blir ignorerte ved hendinga, men ein kan framleis kalle `load()` på nytt under ei formell lasting og handtere feil.
