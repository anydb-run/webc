# Kalimi i butë i faqeve SSG pa rifreskim dhe cikli i jetës së izoleve

Motor PJAX me përmirësim progresiv, i bazuar në `ui/link` dhe Fetch + DOMParser (i zbatueshëm vetëm në Web): merr automatikisht HTML-in e synuar të së njëjtës origjinë, sinkronizon stilet e kokës dhe skriptet e moduleve sipas nevojës, çmonton izolën e faqes së vjetër dhe ngarkon izolën e faqes së re.

## Shembuj përdorimi

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Interfaqe eksportuese dhe konstante konfigurimi

- `pjaxInit(conf_li)`: merr konfigurimin në formën `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) dhe kthen `[go, unmount]`
- `pjaxHook(key, mountFn)`: regjistron në mënyrë idempotente, ndërmjet Bundle-ve me hyrje të shumta, funksionin e kthimit për ngarkimin e izolës së faqes `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: nxit programatikisht një kalim brenda faqes pa rifreskim
