# Sporing av markering av rulleanker

Lettvekts rullelyttar i rein JS som i sanntid reknar ut indeksen til overskrifta ein til kvar tid les i visningsfeltet eller rullebehaldaren, og driv automatisk markering av innhaldslista i sidepanelet; tilbyr samstundes verktøyet `spyScan` for automatisk skanning av overskrifter.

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

- Standardeksporten `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` lyttar på rullehendingar i `scroll_view` og kallar `onActive(idx, el)` når indeksen til det treffande elementet endrar seg; returnerer oppryddingsfunksjonen `unmount()`
- Namngjeven eksport `spyScan(container, sel = 'h2[id], h3[id]')`: skannar element i behaldaren som er overskrifter med `id`, og returnerer `[[id, text, level, el], ...]`
