# Brez osveževanja znotraj strani in odpiranje zunanjih povezav v novem oknu

Čisto JS orodje za razvrščanje povezav in zajemanje klikov na strani brskalnika; povezave HTML z iste domene prevzame usmerjevalnik, zunanje povezave pa se samodejno odprejo v novem oknu (velja le za spletno stran).

## Ključne točke integracije

Ko vsebnik vsebuje več dinamičnih povezav, se `linkBind(root, onNav)` veže le enkrat. `onNav` sprejme ciljni naslov, ali gre za isto stran, sidro in izvorno povezavo. Strani, ki jih je že prevzel [usmerjevalnik](https://webc.site/zh/ui/router), ni treba znova vezati. Ob odstranitvi vsebnika izvedite vrnjeno funkcijo za prekinitev vezi.

## Primer uporabe

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Izvoženi vmesniki

- `selfLink(a, e, skip_li?, local?)`: pri povezavah HTML z iste domene prepreči privzeto preusmeritev in vrne `[url, same_doc, hash]` (pri zunanjih povezavah samodejno doda `target="_blank"` in `rel="noopener noreferrer"` ter vrne `null`)
- `linkBind(root, onNav, skip_li?, local?)`: posreduje dogodek `click` v vsebniku; podpis povratnega klica je `(url, same_doc, hash, link)`, vrne pa funkcijo za odstranitev
- `DEFAULT_SKIP_LI`: Seznam predpon statičnih virov, ki se privzeto izpustijo (`/static/`, `/ls/`, `/font/` itd.)
- `local` privzeto znaša `false`. Pri predogledu lokalnih datotek lahko z vrednostjo `true` zajamete povezave do korenske poti in sidra z istim protokolom.
