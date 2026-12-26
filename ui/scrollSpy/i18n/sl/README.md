# Sledenje in poudarjanje sidrišč med pomikanjem

Lahek čist JS poslušalec pomikanja, ki v realnem času izračunava indeks trenutno prebranega naslova znotraj vidnega polja ali pomikalne vsebine ter samodejno poudarja kazalo v stranski vrstici; obenem ponuja tudi orodje za samodejno skeniranje naslovov `spyScan`.

## Ključne točke povezave

Posredujte vozlišča naslovov, razporejena v vrstnem redu branja, in `onActive(index, el)`. Ob vezavi takoj sinhronizirajte trenutni element, pozneje pa se funkcija sproži le, ko se spremenijo zadetki. Po ponovni izgradnji besedila najprej odstranite stare poslušalce, nato pa z novim seznamom naslovov izvedite novo vezavo.

## Primer uporabe

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametri in izvozi

- Privzeto izvaža `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` je fiksno polje elementov, posluša dogodek pomika `scroll_view` in ob spremembi indeksa ustreznega elementa kliče `onActive(idx, el)`, vrača pa funkcijo za odstranitev `unmount()`
- Imenovani izvoz `spyScan(container, sel = 'h2[id], h3[id]')`: skenira elemente naslovov z `id` v podanem vsebniku in vrne `[[id, text, level, el], ...]`.
