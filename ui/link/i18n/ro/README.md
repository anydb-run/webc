# Intercepție fără reîncărcare pentru linkurile interne și deschidere în fereastră nouă pentru linkurile externe

Instrument pur JS pentru clasificarea linkurilor și interceptarea clicurilor, destinat browserului; linkurile HTML din aceeași sursă sunt predate rutării, iar linkurile externe se deschid automat într-o fereastră nouă (valabil doar pe partea de Web).

## Puncte cheie de integrare

Când containerul conține mai multe linkuri dinamice, se leagă o singură dată `linkBind(root, onNav)`. `onNav` primește adresa țintă, flag-ul de aceeași pagină, ancora și linkul original. Paginile deja preluate de [rutare](https://webc.site/zh/ui/router) nu necesită legare duplicată. La dezinstalarea containerului, se execută funcția de dezlegare returnată.

## Exemplu de utilizare

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfețe de export

- `selfLink(a, e, skip_li?, local?)`: linkurile HTML din aceeași sursă blochează navigarea implicită și returnează `[url, same_doc, hash]` (linkurile externe primesc automat `target="_blank"` și `rel="noopener noreferrer"` și se returnează `null`)
- `linkBind(root, onNav, skip_li?, local?)`: interceptează evenimentul `click` pe container; semnătura callback-ului este `(url, same_doc, hash, link)`, iar funcția returnată servește la dezinstalare
- `DEFAULT_SKIP_LI`: Listă implicită de prefixe pentru resurse statice care sunt omise (`/static/`, `/ls/`, `/font/` etc.)
- `local` este implicit `false`. La previzualizarea fișierelor locale, transmiterea `true` interceptează linkurile de tip root și de ancoră din același protocol.
