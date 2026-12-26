# Enrutamento do cliente e cambio de páxinas

Inicialice o enrutamento con catro funcións obrigatorias. Tras configurar os comportamentos opcionais, chame a `mount(main)` para vincular o contedor principal e comezar a interceptar as ligazóns internas.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Catro funcións obrigatorias

- `routeParse(pathname, hash)` devolve `[lang, out, hash, canonicalPath?]`, é dicir, o idioma, o identificador da páxina, a áncora e a ruta canónica.
- `pageLoad(lang, out, signal)` obtén os datos da páxina e devolve `[RT_OK, page_li, side_li?]`. Se non se atopa a páxina, devolve `[RT_NOT_FOUND, page_li]`; nun fallo de rede, devolve `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` carga o módulo de visualización, onde `is_nf` indica se se trata dunha páxina 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monta a visualización e pode devolver a función de desmontaxe desta páxina.

## Comportamentos opcionais

- `setKeepScroll(['ui/index'])` especifica, por identificador de páxina, a lista de posicións de desprazamento que se deben recordar. Ao saír, garda a posición segundo a ruta e os parámetros de consulta; ao regresar mediante unha ligazón normal, restablece a posición inmediatamente despois de montar a visualización. Nas ligazóns con áncora, prioriza o desprazamento ata o obxectivo; ao avanzar ou retroceder no navegador, tamén se restablece a posición que se gardou ao saír.
- `setSkip(prefix_li)` establece os prefixos de ruta a omitir. `setHashRoute(true)` úsase para o enrutamento por áncoras sen conexión. `setCache(false)` e `setPrefetch(false)` desactivan, respectivamente, a memoria caché das páxinas e a preobturación ao pasar o cursor.
- `setOnStart(fn)` executa `fn(url)` antes da solicitude; pode devolver unha función que indique que se debe interromper a carga. `setInitialCleanup(fn)` fornece a lóxica de desmontaxe da páxina inicial.
- `setOnSwap(fn)` executa `fn(page_li, side_li, route_li, is_nf, signal)` antes de substituír a visualización. `setOnDone(fn)` executa `fn(url, canonicalPath, hash, is_nf)` cando remata. `setOnError(fn)` recibe `fn(url, err)`.

## Operacións sobre páxinas

`go(url, force?)` inicia a navegación; `curState()` obtén a posición actual; `cacheClear()` limpa a memoria caché. Ao saír da aplicación, chame a `unmount()` para cancelar as solicitudes pendentes, eliminar os escoitadores e desmontar a páxina actual.
