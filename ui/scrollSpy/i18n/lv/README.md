# Ritināšanas enkuru izcelšanas izsekošana

Viegls, tīrs JS ritināšanas klausītājs, kas reāllaikā aprēķina pašlaik izlasītā virsraksta indeksu skatlogā vai ritināmajā konteinerā un automātiski izceļ sānu panelī esošo satura saturu; vienlaikus tiek piedāvāts arī virsrakstu automātiskās skenēšanas rīks `spyScan`.

## Lietošanas piemērs

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametri un eksportētie elementi

- Noklusējuma eksports `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: klausās `scroll_view` ritināšanas notikumus, un, mainoties atbilstošā elementa indeksam, izsauc atpakaļsauci `onActive(idx, el)`; atgriež tīrīšanas funkciju `unmount()`
- Nosauktais eksports `spyScan(container, sel = 'h2[id], h3[id]')`: skenē konteinerī esošos virsrakstu elementus ar `id` un atgriež `[[id, text, level, el], ...]`
