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

- Exportul implicit `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: ascultă evenimentele de derulare ale lui `scroll_view` și, atunci când se schimbă indexul elementului corespunzător, apelează callback-ul `onActive(idx, el)`; returnează funcția de curățare `unmount()`
- Exportul numit `spyScan(container, sel = 'h2[id], h3[id]')`: scanează elementele de titlu cu `id` din container și returnează `[[id, text, level, el], ...]`
