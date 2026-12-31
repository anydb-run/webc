# Precàrrega del mòdul preload

`preload(loader)` retorna `[load, peek]`. La càrrega comença només en la primera crida a `load()`; les crides simultànies al mateix mòdul comparteixen un únic Promise. Si falla, la crida següent torna a carregar-lo. `peek()` retorna de manera síncrona el mòdul ja carregat; si encara no s'ha completat, retorna `undefined`.

`onIntent(button, load)` precàrrega el mòdul quan el punter hi entra, es prem el botó o s'hi obté el focus amb el teclat, i retorna la funció per deslligar l'escolta. Es recomana precàrregar només el mòdul i esperar al clic de l'usuari per sol·licitar les dades de negoci; a més, s'han d'utilitzar `lazyView` o `lazyDialog` per mostrar l'espera i la possibilitat de tornar a intentar-ho.

## Paràmetres i exportacions

- `loadCached(loader)` retorna una funció de càrrega. La primera crida i les crides concurrents comparteixen el mateix Promise; en cas d'èxit, retorna de manera síncrona el valor emmagatzemat en memòria cau, i en cas de fallida es pot tornar a intentar. És adequat per a escenaris en què cal muntar de manera síncrona components ja carregats.
- `loadOnce(loader)` retorna únicament la funció de càrrega i és adequada per a botons i finestres emergents que no necessiten llegir el resultat de manera síncrona. Les crides simultànies comparteixen el mateix Promise i, si falla, es pot tornar a intentar.
- `preload(loader)`: `loader()` retorna un Promise o un resultat d'importació de mòdul esperable. `load()` retorna el Promise de càrrega compartit; si la càrrega falla, es buida la memòria cau perquè es pugui tornar a intentar, i `peek()` retorna el mòdul ja carregat.
- `onIntent(el, load)`: escolta els esdeveniments `pointerenter`, `pointerdown` i `focus` d'`el` i crida `load()`; retorna la funció per deslligar l'escolta. Quan es desencadenen els esdeveniments, s'ignoren els errors de càrrega; durant la càrrega definitiva, encara es pot tornar a cridar `load()` i gestionar els errors.
