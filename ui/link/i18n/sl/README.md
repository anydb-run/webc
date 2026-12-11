# Brez osveževanja znotraj strani in odpiranje zunanjih povezav v novem oknu

Čisto orodje JS za razvrščanje povezav in zajemanje klikov na strani brskalnika. Povezave HTML z iste domene prevzamejo routing ali PJAX brez osveževanja, zunanje povezave pa se samodejno odprejo v novem oknu (velja samo za spletne strani).

## Primer uporabe

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Izvoženi vmesniki

- `selfLink(a, e, skip_li)`: Prepreči privzeto preusmeritev povezav HTML z iste domene in vrne `[url, same_doc, hash]` (zunanje povezave se samodejno dopolnijo s `target="_blank"` in `rel="noopener noreferrer"` ter vrnejo `null`)
- `linkBind(root, onNav, skip_li)`: Posreduje dogodek `click` v dani vsebnik; podpis povratne funkcije je `(url, same_doc, hash, link)`, vrne pa funkcijo za razvezavo
- `DEFAULT_SKIP_LI`: Seznam predpon statičnih virov, ki se privzeto izpustijo (`/static/`, `/ls/`, `/font/` itd.)
