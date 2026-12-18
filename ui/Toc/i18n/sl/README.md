# Navigacija po vsebini članka

Plavajoča stranska komponenta za pregled vsebine, ki združuje `Menu` in `scrollSpy`. Samodejno pregleda naslove z `id` v vsebniku članka, jih poudari ob pomiku ter omogoča neposredno hidracijo statične vsebine pri SSG.

## Primer uporabe

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Samodejno iskanje in izrisovanje pri CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Kazalo', spyScan(article_el))

// Statična hidracija pri SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri in izvozi

- Privzeti izvoz `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` je fiksno polje `[[id, label, level, el?], ...]`, ki ustreza izhodu `spyScan`, vrne `[setSource, setTitle, unmount]`; če je treba skenirati iz vsebnika, najprej kličemo `spyScan(container)`
- Imenovani izvoz `tocHydrate(root, scroll_view = window, offset = 110)`: prevzame statično izrisane vozle `.Menu.Toc` in jih poveže s poudarjanjem ob pomiku ter vrača funkcijo za raznamestitev
