# Enrutament del client i canvi de pàgina

Inicialitzeu el enrutament amb quatre funcions obligatòries. Un cop configurat el comportament opcional, criqueu `mount(main)` per lligar el contenidor principal i comenceu a interceptar els enllaços interns.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Quatre funcions obligatòries

- `routeParse(pathname, hash)` retorna `[lang, out, hash, canonicalPath?]`, respectivament l'idioma, l'identificador de pàgina, l'àncora i el camí canònic.
- `pageLoad(lang, out, signal)` obté les dades de la pàgina i retorna `[RT_OK, page_li, side_li?]`. Si no es troba la pàgina, retorna `[RT_NOT_FOUND, page_li]`; en cas d'error de xarxa, retorna `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` carrega el mòdul de visualització; `is_nf` indica si es tracta d'una pàgina 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` munta la visualització i pot retornar la funció de desmuntatge d'aquesta pàgina.

## Comportament opcional

- `setKeepScroll(['ui/index'])` especifica la llista d'identificadors de pàgina on es recorda la posició de desplaçament. En sortir, es desa la posició segons el camí i els paràmetres de consulta; en tornar per un enllaç normal, es restaura immediatament després de muntar la visualització. Els enllaços amb àncora prioritzen situar-se a l'objectiu; la navegació endavant i enrere del navegador restaura la posició del moment de la sortida.
- `setSkip(prefix_li)` estableix els preficis de camí a ometre. `setHashRoute(true)` s'usa per a l'enrutament per àncora en mode sense connexió. `setCache(false)` i `setPrefetch(false)` desactiven respectivament la memòria cau de pàgines i la precàrrega per solapament.
- `setOnStart(fn)` executa `fn(url)` abans de la petició i pot retornar una funció que indiqui aturar la càrrega. `setInitialCleanup(fn)` proporciona la lògica de desmuntatge de la pàgina inicial.
- `setOnSwap(fn)` executa `fn(page_li, side_li, route_li, is_nf, signal)` abans de substituir la visualització. `setOnDone(fn)` executa `fn(url, canonicalPath, hash, is_nf)` en acabar. `setOnError(fn)` rep `fn(url, err)`.

## Operacions de pàgina

`go(url, force?)` inicia la navegació, `curState()` llegeix la posició actual i `cacheClear()` buida la memòria cau. En sortir de l'aplicació, criqueu `unmount()` per aturar les peticions en curs, eliminar els listeners i desmuntar la pàgina actual.
