# Gune barruko berrkargarik gabeko blokeoa eta kanpoko estekak leiho berrian irekitzea

Nabigatzailetarako JS hutsez osatutako esteka-sailketa eta klik-blokio tresna; jatorri bereko HTML estekak eruteriak kudeatzen ditu, eta kanpoko estekak automatikoki leiho berri batean irekitzen dira (web aldean soilik).

## Integratzeko gakoak

Kapsulan esteka dinamiko asko badaude, `linkBind(root, onNav)` behin bakarrik lotu. `onNav`-k helbideak, orrialde berekoa den ala ez, ankra eta jatorrizko esteka jasotzen ditu. [Eruteriak](https://webc.site/zh/ui/router) kudeatutako orrialdeetan ez da beharrezkoa berriro lotzea. Kapsula deskargatzen denean, itzultzen den deslotze-funtzioa exekutatu behar da.

## Erabilera-adibideak

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Esportatutako interfazeak

- `selfLink(a, e, skip_li?, local?)`: jatorri bereko HTML esteken lehenetsitako bira-biratzea eragozten du, eta `[url, same_doc, hash]` itzultzen du (kanpoko esteketan, `target="_blank"` eta `rel="noopener noreferrer"` automatikoki gehitzen dira, eta `null` itzultzen da)
- `linkBind(root, onNav, skip_li?, local?)`: kapsulan `click` gertaeraren proxi bat sortzen du; deialdiz-itzulpen sinadura `(url, same_doc, hash, link)` da, eta desinstalazio-funtzio bat itzultzen du
- `DEFAULT_SKIP_LI`: lehenespenetan saltatzen diren baliabide estatikoen aurrizkien zerrenda (`/static/`, `/ls/`, `/font/`, etab.)
- `local` parametroa, berez, `false` da. Tokiko fitxategiaren aurrebistan, `true` igorrita, protokolo bereko erro-bideko eta ankrako estekak blokeatu daitezke.
