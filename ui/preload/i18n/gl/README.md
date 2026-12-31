# Precarga do módulo

`preload(loader)` devolve `[load, peek]`. A carga só comeza na primeira chamada a `load()`; as chamadas simultáneas ao mesmo módulo comparten un único Promise. Se falla, a seguinte chamada volve cargar. `peek()` devolve de forma síncrona o módulo xa cargado; se aínda non está listo, devolve `undefined`.

`onIntent(button, load)` precarga cando o punteiro entra, se preme ou se obtén o foco polo teclado, e devolve a función que elimina a escucha. Recoméndase precargar só o módulo, agardar ao clic do usuario para solicitar os datos de negocio e usar `lazyView` ou `lazyDialog` para mostrar a espera e o reintento.

## Parámetros e exportacións

- `loadCached(loader)` devolve unha función de carga. A primeira chamada e as chamadas concurrentes comparten o mesmo Promise; se se completa con éxito, devolve de forma síncrona o valor almacenado na caché, e se falla, pódese reintentar. É axeitado para escenarios nos que se precisa montar de forma síncrona compoñentes xa cargados.
- `loadOnce(loader)` devolve unicamente a función de carga; é axeitada para botóns e ventás emerxentes que non necesiten ler o resultado de forma síncrona. As chamadas simultáneas comparten o mesmo Promise e, se falla, pódese reintentar.
- `preload(loader)`: `loader()` devolve un Promise ou o resultado dunha importación de módulo agardable. `load()` devolve o Promise de carga compartido; se a carga falla, limpa a caché para permitir un novo intento, e `peek()` devolve o módulo xa completado.
- `onIntent(el, load)`: escoita os eventos `pointerenter`, `pointerdown` e `focus` de `el` e chama a `load()`, devolvendo a función que elimina a escucha. Cando se activa o evento, ignórase o erro de carga; na carga oficial aínda se pode volver chamar a `load()` e xestionar o erro.
