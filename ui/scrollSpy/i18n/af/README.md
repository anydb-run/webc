# Rolankerhoogligting en -opsporing

Ligte suiwer JS-skrolafluisteraar wat in reële tyd die indeks van die kop bereken wat tans in die sigbare venster of skrolkoker gelees word, en sodoende die outomatiese hoogligting van die sykantsinhoudsopgawe aandryf; dit bied ook die outomatiese kopskandeergereedskap `spyScan`.

## Gebruikvoorbeelde

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameters en uitvoere

- Verstekuitvoer `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: luister na skrolgebeurtenisse op `scroll_view` en roep `onActive(idx, el)` aan wanneer die indeks van die getrefde element verander, en gee die skoonmaakfunksie `unmount()` terug
- Benoemde uitvoer `spyScan(container, sel = 'h2[id], h3[id]')`: skandeer kop-elemente met `id` binne die koker en gee `[[id, text, level, el], ...]` terug
