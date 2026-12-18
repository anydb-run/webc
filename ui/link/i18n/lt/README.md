# Vidinės svetainės nuorodų perėmimas be atnaujinimo ir išorinių nuorodų atidarymas naujame lange

Naršyklės pusėje veikiankis grynojo JS įrankis nuorodų skirstymui ir paspaudimų perėmimui: tų pačių kilmės HTML nuorodas be atnaujinimo perima maršrutizatorius arba PJAX, o išorines nuorodas automatiškai nustato atidarymui naujame lange (skirta tik Web aplinkai).

## Naudojimo pavyzdys

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksportuojami metodai

- `selfLink(a, e, skip_li)`: tų pačių kilmės HTML nuorodom stabdo numatytąjį nukreipimą ir grąžina `[url, same_doc, hash]` (išorinėms nuorodoms automatiškai pridedami `target="_blank"` ir `rel="noopener noreferrer"`, grąžinama `null`)
- `linkBind(root, onNav, skip_li)`: konteineryje perima `click` įvykį, atšakos parašas – `(url, same_doc, hash, link)`, grąžinama atjungimo funkcija
- `DEFAULT_SKIP_LI`: numatytasis sąrašas statinių išteklių priešdėlių, kuriuos praleidžiama (`/static/`, `/ls/`, `/font/` ir kt.)
