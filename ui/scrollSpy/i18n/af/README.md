# Rolankerhoogligting en -opsporing

Ligte suiwer JS-skrolafluisteraar wat in reële tyd die indeks van die kop bereken wat tans in die sigbare venster of skrolkoker gelees word, en sodoende die outomatiese hoogligting van die sykantsinhoudsopgawe aandryf; dit bied ook die outomatiese kopskandeergereedskap `spyScan`.

## Toegangspunte

Oordra die titelknope in leesvolgorde en `onActive(index, el)`. Tydens binding word die huidige item onmiddellik gesinkroniseer; daarna word die terugroepfunksie slegs aangeroep wanneer die getrefte item verander. Nadat die hoofteks herbou is, verwyder eers die ou luisteraar en bind dan weer met die nuwe lys titels.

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

- Standaard uitvoer `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` is vasgestel as ’n elementarray, luister na die `scroll_view`-rolgeleentheid, en wanneer die indeks van die getrefte element verander, roep dit `onActive(idx, el)` terug; dit gee die skoonmaakfunksie `unmount()` terug.
- Benoemde uitvoer `spyScan(container, sel = 'h2[id], h3[id]')`: skandeer kop-elemente met `id` binne die koker en gee `[[id, text, level, el], ...]` terug
