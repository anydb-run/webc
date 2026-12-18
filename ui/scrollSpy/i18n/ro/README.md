# Urmărirea evidențierii ancorelor la derulare

Ascultător de derulare ușor, pur JS, care calculează în timp real indexul titlului citit în prezent în viewport sau în containerul de derulare, pentru a activa evidențierea automată a cuprinsului din bara laterală; oferă, de asemenea, instrumentul de scanare automată a titlurilor `spyScan`.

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
