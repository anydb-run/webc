# Interceptimi pa rifreskim i lidhjeve të brendshme dhe hapja e lidhjeve të jashtme në dritare të re

Mjet në JS të pastër për shfletues, për klasifikimin e lidhjeve dhe interceptimin e klikimeve. Lidhjet HTML me të njëjtën origjinë i dorëzohen ruterit ose PJAX-it për navigim pa rifreskim, ndërsa lidhjet e jashtme konfigurohen automatikisht të hapen në dritare të re (vetëm për web).

## Shembull përdorimi

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Ndërfaqe eksporti

- `selfLink(a, e, skip_li)`: Për lidhjet HTML me të njëjtën origjinë, parandalon navigimin e parazgjedhur dhe kthen `[url, same_doc, hash]` (ndërsa për lidhjet e jashtme plotëson automatikisht `target="_blank"` dhe `rel="noopener noreferrer"` dhe kthen `null`)
- `linkBind(root, onNav, skip_li)`: Delegon ngjarjen `click` në kontejner; firma e funksionit të rikthimit është `(url, same_doc, hash, link)` dhe kthen funksionin për heqjen e delegimit
- `DEFAULT_SKIP_LI`: Lista e parashtesave të burimeve statike që anashkalohen në mënyrë të parazgjedhur (`/static/`, `/ls/`, `/font/` etj.)
