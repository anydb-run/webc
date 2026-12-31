# Forhåndsinnlasting av moduler

`preload(loader)` returnerer `[load, peek]`. Lastingen starter først ved første anrop av `load()`, og samtidige anrop for samme modul deler ett Promise. Ved feil lastes modulen på nytt ved neste anrop. `peek()` returnerer synkront den allerede innlastede modulen, eller `undefined` dersom innlastinga ennå ikke er fullført.

`onIntent(button, load)` forhåndsinnlaster når pekeren beveger seg inn over elementet, ved nedtrykking eller ved tastaturfokus, og returnerer en funksjon som fjerner lytteren. Det anbefales å bare forhåndsinnlaste moduler, vente med å hente forretningsdata til brukeren klikker, og vise venting og mulighet for å prøve på nytt ved hjelp av `lazyView` eller `lazyDialog`.

## Parametere og eksport

- `loadCached(loader)` returnerer en lastefunksjon. Ved første anrop og ved samtidige anrop deles det samme Promise-et. Ved suksess returneres den hurtiglagrede verdien synkront, og ved feil kan anropet prøves igjen. Egner seg for scenarier der man trenger å montere et allerede lastet komponent synkront.
- `loadOnce(loader)` returnerer bare lastefunksjonen og egner seg for knapper og dialogvinduer der det ikke er nødvendig å lese resultatet synkront. Samtidige anrop deler det samme Promise, og ved feil kan forsøket gjentas.
- `preload(loader)`：`loader()` returnerer et Promise eller et ventbart resultat fra modulimport. `load()` returnerer det delte Promise for lasting; ved feil tømmes hurtigbufferen slik at forsøket kan gjentas, og `peek()` returnerer modulen når den er ferdig innlastet.
- `onIntent(el, load)`：Lytter til hendelsene `pointerenter`, `pointerdown` og `focus` på `el` og kaller `load()`. Funksjonen returnerer en funksjon som fjerner lytteren. Lastningsfeil ignoreres når hendelsen utløses, men `load()` kan fortsatt kalles igjen for å håndtere feil.
