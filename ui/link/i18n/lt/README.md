# Vidinės svetainės nuorodų perėmimas be atnaujinimo ir išorinių nuorodų atidarymas naujame lange

Naršyklių galui skirtas grynai JS įrankis nuorodų kategorizavimui ir paspaudimų blokavimui: to paties domeno HTML nuorodas perima maršrutizatorius, o išorines nuorodas automatiškai atveria naujame lange (tik žiniatinklio aplinkai).

## Pritaikymo pagrindai

Jei konteineryje yra daug dinamiškų nuorodų, `linkBind(root, onNav)` surišama tik vieną kartą. `onNav` priima tikslinį adresą, ar tai tas pats dokumentas, inkarą ir pradinę nuorodą. Puslapiams, kuriuos jau perėmė [maršrutizatorius](https://webc.site/zh/ui/router), pakartotinio surišimo nereikia. Išmontuojant konteinerį įvykdoma grąžinama atjungimo funkcija.

## Naudojimo pavyzdys

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksportuojami metodai

- `selfLink(a, e, skip_li?, local?)`: to paties domeno HTML nuorodoms blokuojamas numatytasis navigacijos veiksmas ir grąžinamas `[url, same_doc, hash]` (išorinėms nuorodoms automatiškai pridedami `target="_blank"` ir `rel="noopener noreferrer"`, grąžinama `null`)
- `linkBind(root, onNav, skip_li?, local?)`: konteineryje perimamas `click` įvykis, atšakos parašas `(url, same_doc, hash, link)`, grąžinama išmontavimo funkcija
- `DEFAULT_SKIP_LI`: numatytasis sąrašas statinių išteklių priešdėlių, kuriuos praleidžiama (`/static/`, `/ls/`, `/font/` ir kt.)
- `local` pagal nutylėjimą yra `false`. Peržiūrint vietinius failus, nustačius `true` galima blokuoti to paties protokolo šakninio kelio ir inkaro nuorodas.
