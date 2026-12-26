# Navigacija po vsebini članka

Plavajoča stranska komponenta za pregled vsebine, ki združuje `Menu` in `scrollSpy`. Samodejno pregleda naslove z `id` v vsebniku članka, jih poudari ob pomiku ter omogoča neposredno hidracijo statične vsebine pri SSG.

## Ključne točke povezave

Najprej prikažite glavno vsebino, nato rezultat `spyScan(article)` posredujte kazalu. Po zamenjavi članka pokličite `init(title, src)`, komponenta pa bo zamenjala staro poslušalnico pomikanja. Pri uporabi lastnega vsebnika za pomikanje posredujte isti vsebnik kazalu. Ob odstranitvi pokličite `unmount()`.

## Primer uporabe

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Samodejno iskanje in izrisovanje pri CSR
const [init, unmount] = Toc(aside)
init('Kazalo', spyScan(article_el))

// Statična hidracija pri SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri in izvozi

- `Toc(dom, scroll_view = window, offset = 110)` vrne `[init, unmount]`.
- `init(title, src)` sinhrono posodobi naslov in kazalo. `src` je polje `[[id, label, level, el?], ...]`, enako izhodu `spyScan`.
- Imenovani izvoz `tocHydrate(root, scroll_view = window, offset = 110)`: prevzame statično izrisane vozle `.Menu.Toc` in jih poveže s poudarjanjem ob pomiku ter vrača funkcijo za raznamestitev
