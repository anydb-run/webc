# Intercepție fără reîncărcare pentru linkurile interne și deschidere în fereastră nouă pentru linkurile externe

Instrument pur JS pentru clasificarea linkurilor și interceptarea clicurilor, destinat browserului. Linkurile HTML de pe același domeniu sunt preluate fără reîncărcare de către rutare sau PJAX, iar linkurile externe sunt deschise automat într-o fereastră nouă (disponibil doar pentru Web).

## Exemplu de utilizare

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfețe de export

- `selfLink(a, e, skip_li)`: Blochează redirecționarea implicită pentru linkurile HTML de pe același domeniu și returnează `[url, same_doc, hash]` (pentru linkurile externe, completează automat `target="_blank"` și `rel="noopener noreferrer"` și returnează `null`)
- `linkBind(root, onNav, skip_li)`: Intercepțează evenimentul `click` în container; semnătura callback-ului este `(url, same_doc, hash, link)`, returnează funcția de dezinstalare
- `DEFAULT_SKIP_LI`: Listă implicită de prefixe pentru resurse statice care sunt omise (`/static/`, `/ls/`, `/font/` etc.)
