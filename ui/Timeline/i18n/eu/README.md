# Urtearen arabera sailkatutako data-txartelen denbora-lerroko nabigazioa

Blogo-artikulu zerrendentzako eta bertsioen egunkarientzako urteko denbora-lerroko nabigazio itsasegunea da. Mahaigainean, kanpo-itzale gabeko beira likiduzko txartelak eta `3px double` hautatze-markatzailearekin erakusten da; mugikorrean (`<= 860px`), automatikoki barra horizontal itsasgarri batera biltzen da, `Side` artxibo-osoko tiraderarekin batera. CSR errendatzearekin eta SSG hidratazio estatikoarekin bateragarria da.

## Erabilera-adibidea

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogoa',
  [['2026', [['Motorraren kaleratzea', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// DOM estatikoaren hidratazio pixkanakoa
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametroak eta esportazioak

- Esportazio lehenetsia: `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` — `{ setGroups, setActive, setTitle, unmount }` itzultzen du.
- Esportazio izendatua: `timelineHydrate(root, pop_dom, onPick)` — mugikorreko txartel nabarmendua erdian kokatzen du eta aktibatzaile-botoiari artxibo-tiradera lotzen dio; desmuntatzeko funtzioa itzultzen du.
