# Förhandsladdning av moduler

`preload(loader)` returnerar `[load, peek]`. Laddningen startar först vid första anropet av `load()`, och samtidiga anrop för samma modul delar samma Promise. Vid misslyckande laddas modulen om vid nästa anrop. `peek()` returnerar synkront den redan laddade modulen, och `undefined` om laddningen ännu inte är klar.

`onIntent(button, load)` förhandsladdar vid pekarens inträde, tryck eller tangentbordsfokus och returnerar en funktion för att avregistrera lyssnaren. Det rekommenderas att endast förhandsladda moduler, begära affärsdata först efter användarens klick, samt använda `lazyView` eller `lazyDialog` för att visa väntan och möjlighet att försöka igen.

## Parametrar och export

- `loadCached(loader)` returnerar en laddningsfunktion. Första anropet och samtidiga anrop delar samma Promise. Vid framgång returneras det cachade värdet synkront, och vid misslyckande kan försöket upprepas. Lämpligt för scenarier där man behöver synkront montera redan laddade komponenter.
- `loadOnce(loader)` returnerar endast laddningsfunktionen och passar för knappar och popup-fönster där det inte krävs synkron läsning av resultatet. Samtidiga anrop delar samma Promise, och vid misslyckande kan laddningen försökas igen.
- `preload(loader)`: `loader()` returnerar ett Promise eller ett väntbart resultat från en modulimport. `load()` returnerar det delade laddnings-Promiset; vid misslyckad laddning rensas cachen för nästa försök, och `peek()` returnerar den färdigställda modulen.
- `onIntent(el, load)`: Lyssnar på `el`s händelser `pointerenter`, `pointerdown` och `focus` och anropar `load()`. Returnerar en funktion för att avregistrera lyssnaren. Vid händelseutlösning ignoreras laddningsfel; för en formell laddning kan `load()` anropas igen och fel hanteras.
