# Navigare prin cuprinsul articolului

Componentă flotantă laterală dreapta pentru cuprins, bazată pe combinația `Menu` și `scrollSpy`, care permite scanarea automată a titlurilor cu `id` din containerul articolului, evidențierea sincronizată la derulare și hidratarea directă a cuprinsului static în SSG.

## Exemplu de utilizare

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Randare automată prin scanare CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Cuprins', spyScan(article_el))

// Hidratare statică SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri și exporturi

- Exportul implicit `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` este fixat ca un tablou de forma `[[id, label, level, el?], ...]`, identic cu ieșirea lui `spyScan`, și returnează `[setSource, setTitle, unmount]`; dacă este necesară scanarea dintr-un container, se apelează mai întâi `spyScan(container)`
- Exportul numit `tocHydrate(root, scroll_view = window, offset = 110)`: preia nodurile `.Menu.Toc` randate static și le leagă de evidențierea la derulare, returnând funcția de dezmontare
