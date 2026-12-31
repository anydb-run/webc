# Precarga del módulo preload

`preload(loader)` devuelve `[load, peek]`. La carga comienza solo al primer llamado a `load()`, y las llamadas concurrentes al mismo módulo comparten una única Promise. Si falla, la siguiente llamada recargará. `peek()` devuelve de forma síncrona el módulo ya cargado; si aún no se ha completado, devuelve `undefined`.

`onIntent(button, load)` realiza la precarga cuando el puntero entra, se presiona o se enfoca mediante teclado, y devuelve la función para cancelar la escucha. Se recomienda precargar solo el módulo y solicitar los datos de negocio tras el clic del usuario, mostrando el estado de espera y reintentos con `lazyView` o `lazyDialog`.

## Parámetros y exportaciones

- `loadCached(loader)` devuelve una función de carga. La primera llamada y las llamadas concurrentes comparten el mismo Promise; si se completa con éxito, devuelve de forma síncrona el valor en caché, y si falla, se puede reintentar. Es adecuado para escenarios en los que se necesita montar de forma síncrona componentes ya cargados.
- `loadOnce(loader)` solo devuelve la función de carga, ideal para botones y ventanas emergentes que no necesitan leer el resultado de forma síncrona. Las llamadas concurrentes comparten la misma Promise y, en caso de fallo, se puede reintentar.
- `preload(loader)`: `loader()` devuelve una Promise o un resultado de importación de módulo esperable. `load()` devuelve la Promise de carga compartida; si la carga falla, se vacía la caché para el próximo intento, y `peek()` devuelve el módulo ya completado.
- `onIntent(el, load)`: escucha los eventos `pointerenter`, `pointerdown` y `focus` de `el` y llama a `load()`, devolviendo la función para cancelar la escucha. Al activarse el evento, se ignoran los errores de carga; en la carga formal, `load()` puede volver a llamarse para gestionar el error.
