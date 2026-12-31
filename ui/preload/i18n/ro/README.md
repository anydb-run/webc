# Preîncărcarea modulului preload

`preload(loader)` returnează `[load, peek]`. Încărcarea începe abia la prima apelare a `load()`, iar apelurile concurente pentru același modul partajează un singur Promise. În caz de eșec, apelul următor reîncarcă. `peek()` returnează sincron modulul deja încărcat; dacă încărcarea nu s-a finalizat, returnează `undefined`.

`onIntent(button, load)` preîncarcă la intrarea pointerului, apăsarea butonului sau primirea focusului de la tastatură, returnând funcția de anulare a ascultării. Se recomandă preîncărcarea exclusiv a modulului, așteptând clicul utilizatorului pentru a solicita datele de business, și afișarea așteptării și a opțiunii de reîncercare prin `lazyView` sau `lazyDialog`.

## Parametri și exporturi

- `loadCached(loader)` returnează o funcție de încărcare. Prima apelare și apelurile concurente partajează același Promise; la succes, returnează sincron valoarea din cache, iar la eșec se poate reîncerca. Potrivit pentru scenarii care necesită montarea sincronă a componentelor deja încărcate.
- `loadOnce(loader)` returnează doar funcția de încărcare, fiind potrivită pentru butoane și ferestre pop-up care nu necesită citirea sincronă a rezultatului. Apelurile concurente partajează același Promise, iar în caz de eșec se poate reîncerca.
- `preload(loader)`: `loader()` returnează un Promise sau un rezultat de import de modul care poate fi așteptat. `load()` returnează Promise-ul partajat de încărcare; în caz de eșec, memoria cache este golită pentru următoarea reîncercare, iar `peek()` returnează modulul finalizat.
- `onIntent(el, load)`: ascultă evenimentele `pointerenter`, `pointerdown` și `focus` ale lui `el` și apelează `load()`, returnând funcția de anulare a ascultării. La declanșarea evenimentului, erorile de încărcare sunt ignorate; încărcarea propriu-zisă poate fi apelată din nou prin `load()`, cu gestionarea erorilor.
