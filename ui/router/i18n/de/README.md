# JSON-Inkremental-Router für Clients auf Basis eines reinen Array-Protokolls

Leitet Links innerhalb derselben Domain ab und ermöglicht seitenaktualisierungsfreie Seitenwechsel durch das Laden reiner Array-Daten. Unterstützt gleichzeitige Abbrüche, In-Memory-Caching, Pre-Fetching bei Mouseover, Speichern der Scrollposition, 404-Wechsel an Ort und Stelle sowie Hooks für den Ladevorgang.

## Anwendungsbeispiel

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

## Parameter und Exporte

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Initialisiert den Router und gibt `[go, curState, cacheClear, unmount]` zurück
- Optionale Konfiguration: `main` (Hauptcontainer oder Selektor, Standard: `main.SiteMain`), `skip_li` (Präfixe überspringen), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Statuscodes: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indizes des Routing-Tupels: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indizes des Rückgabetupels: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
