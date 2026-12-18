# Enrutador incremental de JSON para clientes baseado nun protocolo de arrays puros

Intercepta as ligazóns internas do mesmo dominio e permite cambiar de páxina sen recarga mediante a carga de datos en array puro. Admite cancelación concurrente, caché en memoria, prebúsqueda ao pasar o rato, memorización da posición de desprazamento, cambio no mesmo lugar ante erros 404 e ganchos de progreso de carga.

## Exemplo de uso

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

## Parámetros e exportacións

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializa o enrutador e devolve `[go, curState, cacheClear, unmount]`
- Configuración opcional: `main` (contedor principal ou selector; por defecto, `main.SiteMain`), `skip_li` (omite o prefixo), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn` e `onStart`
- Códigos de estado: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`) e `RT_NET_ERR` (`2`)
- Índices da tupla de enrutamento: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`) e `R_CANON` (`3`)
- Índices da tupla devolta: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`) e `RT_UNMOUNT` (`3`)
