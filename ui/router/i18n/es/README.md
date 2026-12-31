# Enrutamiento del cliente y cambio de páginas

Inicialice el enrutador con cuatro funciones obligatorias. Una vez configurados los comportamientos opcionales, llame a `mount(main)` para vincular el contenedor principal y comenzar a interceptar los enlaces del sitio.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Las cuatro funciones obligatorias

- `routeParse(pathname, hash)` devuelve `[lang, out, hash, canonicalPath?]`, que en orden son: idioma, identificador de página, ancla y ruta canónica.
- `pageLoad(lang, out, signal)` obtiene los datos de la página y devuelve `[RT_OK, page_li, side_li?]`. Si no se encuentra la página, devuelve `[RT_NOT_FOUND, page_li]`; en caso de fallo de red, devuelve `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` carga el módulo de vista; `is_nf` indica si se trata de una página 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monta la vista y puede devolver la función de desmontaje de la página.

## Comportamientos opcionales

- `setKeepScroll(['ui/index'])` especifica, por identificador de página, la lista de posiciones de desplazamiento que se deben recordar. Al salir, la posición se guarda según la ruta y los parámetros de consulta; al regresar por un enlace normal, se restaura inmediatamente después de montar la vista. Los enlaces con ancla priorizan el desplazamiento al destino, mientras que los botones de avance y retroceso del navegador restauran la posición en el momento de la salida.
- `setSkip(prefix_li)` configura los prefijos de ruta a omitir. `setHashRoute(true)` se usa para el enrutamiento por anclas en modo sin conexión. `setCache(false)` y `setPrefetch(false)` desactivan, respectivamente, la caché de páginas y la precarga al pasar el cursor.
- `setOnStart(fn)` ejecuta `fn(url)` antes de la solicitud y puede devolver una función que indique la suspensión de la carga. `setInitialCleanup(fn)` proporciona la lógica de desmontaje de la página inicial.
- `setOnSwap(fn)` ejecuta `fn(page_li, side_li, route_li, is_nf, signal)` antes de reemplazar la vista. `setOnDone(fn)` ejecuta `fn(url, canonicalPath, hash, is_nf)` al completarse. `setOnError(fn)` recibe `fn(url, err)`.

## Operaciones de página

`go(url, force?)` inicia la navegación, `curState()` lee la posición actual y `cacheClear()` vacía la caché. Al salir de la aplicación, llame a `unmount()`, que interrumpe las solicitudes en curso, elimina los listeners y desmonta la página actual.
