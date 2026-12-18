# Rotejador incremental JSON per a clients basat en un protocol d'arrays purs

Intercepta enllaços interns del mateix origen i permet canviar de pàgina sense actualització carregant dades en format d'array pur. Admet cancel·lació concurrent, memòria cau, precàrrega en passar-hi el cursor, memorització de la posició de desplaçament, canvi in situ en cas d'error 404 i ganchos de progrés de càrrega.

## Exemple d'ús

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

## Paràmetres i exportacions

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicialitza el rotejador i retorna `[go, curState, cacheClear, unmount]`
- Configuració opcional: `main` (contenedor principal o selector; per defecte, `main.SiteMain`), `skip_li` (omet el prefix), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn` i `onStart`
- Codis d'estat: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`) i `RT_NET_ERR` (`2`)
- Índexs de la tupla de rutes: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`) i `R_CANON` (`3`)
- Índexs de la tupla retornada: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`) i `RT_UNMOUNT` (`3`)
