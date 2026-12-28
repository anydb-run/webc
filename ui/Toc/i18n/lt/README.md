# Straipsnio turinio struktūros naršymas

Dešinėje pusėje plaukiojantis turinio komponentas, sukurtas derinant `Menu` ir `scrollSpy`. Jis automatiškai nuskaito straipsnio konteineryje esančias antraštes su `id`, paryškina jas slenkant puslapį ir hidruoja SSG generuotą statinį turinį.

## Prieigos pagrindai

Pirmiausia pritvirtinkite pagrindinį tekstą, tada perduokite `spyScan(article)` rezultatą katalogui. Pakeitus straipsnį, iškvieskite `init(title, src)` – komponentas pakeis senąjį slinkimo stebėjimą. Naudojant pasirinktinį slinkimo konteinerį, tą patį konteinerį perduokite katalogui. Atlaisvinant iškvieskite `unmount()`.

## Naudojimo pavyzdys

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatinis nuskaitymas ir atvaizdavimas CSR
const [init, unmount] = Toc(aside)
init('Katalogas', spyScan(article_el))

// SSG statinė hidratacija
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrai ir eksportai

- `Toc(dom, scroll_view = window, offset = 110)` grąžina `[init, unmount]`.
- `init(title, src)` sinchroniškai atnaujina pavadinimą ir katalogą. `src` yra `[[id, label, level, el?], ...]` masyvas, atitinkantis `spyScan` rezultatą.
- Vardinis eksportas `tocHydrate(root, scroll_view = window, offset = 110)`: perima statinio atvaizdavimo `.Menu.Toc` mazgus ir susieja slenkimo paryškinimą, grąžina išjungimo funkciją
