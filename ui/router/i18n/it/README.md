# Router JSON incrementale per client basato su protocollo a puro array

Intercetta i link interni allo stesso dominio e realizza il cambio di pagina senza aggiornamento caricando dati in formato array puro. Supporta l'annullamento concorrente, la cache in memoria, il prefetch al passaggio del mouse, la memorizzazione della posizione di scorrimento, il passaggio in loco in caso di errore 404 e hook per il monitoraggio del progresso del caricamento.

## Esempio d'uso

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

## Parametri ed esportazioni

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inizializza il router e restituisce `[go, curState, cacheClear, unmount]`
- Configurazioni opzionali: `main` (contenitore principale o selettore, di default `main.SiteMain`), `skip_li` (omite i prefissi), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Codici di stato: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indici della tupla di routing: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indici della tupla di ritorno: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
