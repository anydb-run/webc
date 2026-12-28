# Sporing av markering av rulleanker

Lettvekts rullelyttar i rein JS som i sanntid reknar ut indeksen til overskrifta ein til kvar tid les i visningsfeltet eller rullebehaldaren, og driv automatisk markering av innhaldslista i sidepanelet; tilbyr samstundes verktøyet `spyScan` for automatisk skanning av overskrifter.

## Viktige punkt ved tilkopling

Overfør tittelnodane ordna i lesefølgje og `onActive(index, el)`. Ved binding blir den gjeldande posten med ein gong synkronisert, og seinare blir callback-funksjonen berre kalla når den treffande posten endrar seg. Etter at hovudteksten er bygd på nytt, skal den gamle lyttaren først fjernast, før den nye tittelista blir bunden på nytt.

## Døme på bruk

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrar og eksport

- Standardeksporterer `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` er fast eit elementarray, lyttar til rullehendingar på `scroll_view`, og når indeksen til det treffande elementet endrar seg, blir `onActive(idx, el)` kalla tilbake. Returnerer oppryddingsfunksjonen `unmount()`.
- Namngjeven eksport `spyScan(container, sel = 'h2[id], h3[id]')`: skannar element i behaldaren som er overskrifter med `id`, og returnerer `[[id, text, level, el], ...]`
