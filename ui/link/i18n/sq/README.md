# Interceptimi pa rifreskim i lidhjeve të brendshme dhe hapja e lidhjeve të jashtme në dritare të re

Mjet i thjeshtë me JS, i orientuar për shfletuesin, për kategorizimin e lidhjeve dhe bllokimin e klikimeve; lidhjet HTML të së njëjtës origjinë i dorëzohen rutimit, ndërsa lidhjet e jashtme hapen automatikisht në dritare të re (vetëm për Web).

## Pika kryesore të integrimit

Kur në enë ka disa lidhje dinamike, lidhni vetëm një herë `linkBind(root, onNav)`. `onNav` merr adresën e synuar, nëse është e njëjta faqe, ankorimin dhe lidhjen origjinale. Faqet që tashmë janë marrë nën kontroll nga [Rutimi](https://webc.site/zh/ui/router) nuk kanë nevojë të lidhen sërish. Gjatë çmontimit të enës, ekzekutoni funksionin e shkëputjes që kthehet.

## Shembull përdorimi

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Ndërfaqe eksporti

- `selfLink(a, e, skip_li?, local?)`: bllokon kalimin e parazgjedhur për lidhjet HTML të së njëjtës origjinë dhe kthen `[url, same_doc, hash]` (për lidhjet e jashtme plotëson automatikisht `target="_blank"` dhe `rel="noopener noreferrer"` dhe kthen `null`)
- `linkBind(root, onNav, skip_li?, local?)`: proksionon ngjarjen `click` në enë, firma e thirrjes është `(url, same_doc, hash, link)`, kthen funksionin e çmontimit
- `DEFAULT_SKIP_LI`: Lista e parashtesave të burimeve statike që anashkalohen në mënyrë të parazgjedhur (`/static/`, `/ls/`, `/font/` etj.)
- `local` është `false` si parazgjedhje. Gjatë paraqitjes paraprake të skedarit lokal, kalimi i `true` mund të bllokojë lidhjet e rrënjës dhe ankorimet me të njëjtin protokol.
