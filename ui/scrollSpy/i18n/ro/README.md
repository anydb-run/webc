# Urmărirea evidențierii ancorelor la derulare

Ascultător de derulare ușor, pur JS, care calculează în timp real indexul titlului citit în prezent în viewport sau în containerul de derulare, pentru a activa evidențierea automată a cuprinsului din bara laterală; oferă, de asemenea, instrumentul de scanare automată a titlurilor `spyScan`.

## Puncte cheie de conectare

Se transmit nodurile de titlu aranjate în ordinea de citire și `onActive(index, el)`. La legare, elementul curent este sincronizat imediat, iar ulterior callback-ul este declanșat doar atunci când elementul activ se schimbă. După reconstruirea corpului textului, se elimină mai întâi ascultătorii vechi, apoi se reface legarea folosind noua listă de titluri.

## Exemple de utilizare

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametri și exporturi

- Export implicit `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` este o matrice fixă de elemente, monitorizează evenimentele de derulare ale `scroll_view`, când indicele elementului activat se schimbă se apelează `onActive(idx, el)`, returnează funcția de curățare `unmount()`
- Exportul numit `spyScan(container, sel = 'h2[id], h3[id]')`: scanează elementele de titlu cu `id` din container și returnează `[[id, text, level, el], ...]`
