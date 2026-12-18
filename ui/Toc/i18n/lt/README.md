# Straipsnio turinio struktūros naršymas

Dešinėje pusėje plaukiojantis turinio komponentas, sukurtas derinant `Menu` ir `scrollSpy`. Jis automatiškai nuskaito straipsnio konteineryje esančias antraštes su `id`, paryškina jas slenkant puslapį ir hidruoja SSG generuotą statinį turinį.

## Naudojimo pavyzdys

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatinis nuskaitymas ir atvaizdavimas CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Turinys', spyScan(article_el))

// SSG statinė hidratacija
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrai ir eksportai

- Numatytasis eksportas `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` yra fiksuotas `[[id, label, level, el?], ...]` masyvas, atitinkantis `spyScan` išvestį, grąžinamas `[setSource, setTitle, unmount]`; jei reikia nuskenuoti konteinerį, pirmiausia iškviesti `spyScan(container)`
- Vardinis eksportas `tocHydrate(root, scroll_view = window, offset = 110)`: perima statinio atvaizdavimo `.Menu.Toc` mazgus ir susieja slenkimo paryškinimą, grąžina išjungimo funkciją
