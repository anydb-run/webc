# Navigacija po osnutku sadržaja članka

Komponenta plutajuće strukture s desne strane, zasnovana na kombinaciji `Menu` i `scrollSpy`, koja automatski skenira naslove s atributom `id` unutar kontejnera članka, sinhronizira isticanje pri pomicanju i omogućava direktnu hidrataciju statičkog sadržaja pri SSG-u.

## Primjer upotrebe

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR: automatsko skeniranje i renderiranje
const [setSource, setTitle, unmount] = Toc(aside, 'Sadržaj', spyScan(article_el))

// SSG: hidratacija statičkog sadržaja
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri i izvozi

- Zadani izvoz `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` je fiksni niz `[[id, label, level, el?], ...]`, u skladu s izlazom `spyScan`, vraća `[setSource, setTitle, unmount]`; ako je potrebno skenirati iz kontejnera, najprije pozovite `spyScan(container)`
- Imenovani izvoz `tocHydrate(root, scroll_view = window, offset = 110)`: preuzima statički renderirane čvorove `.Menu.Toc`, povezuje isticanje pri pomicanju i vraća funkciju za ukidanje
