# Navigare prin cuprinsul articolului

Componentă flotantă laterală dreapta pentru cuprins, bazată pe combinația `Menu` și `scrollSpy`, care permite scanarea automată a titlurilor cu `id` din containerul articolului, evidențierea sincronizată la derulare și hidratarea directă a cuprinsului static în SSG.

## Puncte-cheie de integrare

Mai întâi montați conținutul principal, apoi transmiteți rezultatul `spyScan(article)` către cuprins. După schimbarea articolului, apelați `init(title, src)`; componenta va înlocui vechiul ascultător de derulare. Când folosiți un container de derulare personalizat, transmiteți același container către cuprins. La demontare, apelați `unmount()`.

## Exemplu de utilizare

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Randare automată prin scanare CSR
const [init, unmount] = Toc(aside)
init('Cuprins', spyScan(article_el))

// Hidratare statică SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri și exporturi

- `Toc(dom, scroll_view = window, offset = 110)` returnează `[init, unmount]`.
- `init(title, src)` actualizează sincron titlul și cuprinsul. `src` este un tablou `[[id, label, level, el?], ...]`, identic cu ieșirea `spyScan`.
- Exportul numit `tocHydrate(root, scroll_view = window, offset = 110)`: preia nodurile `.Menu.Toc` randate static și le leagă de evidențierea la derulare, returnând funcția de dezmontare
