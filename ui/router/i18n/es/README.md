# Enrutador incremental JSON para clientes basado en un protocolo de arrays puros

Intercepta los enlaces internos del mismo origen y permite cambiar de página sin recargar mediante la carga de datos en formato de array puro. Admite cancelación concurrente, caché en memoria, precarga al pasar el cursor, memoria de la posición de desplazamiento, cambio en el mismo lugar para errores 404 y ganchos de progreso de carga.

## Ejemplos de uso

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Parámetros y exportaciones

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializa el enrutador y devuelve `[go, curState, cacheClear, unmount]`
- Configuración opcional: `main` (contenedor principal o selector; por defecto, `main.SiteMain`), `skip_li` (omite el prefijo), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Códigos de estado: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Índices de la tupla de enrutamiento: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Índices de la tupla devuelta: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
