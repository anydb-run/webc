# Navigacija po osnutku sadržaja članka

Komponenta plutajuće strukture s desne strane, zasnovana na kombinaciji `Menu` i `scrollSpy`, koja automatski skenira naslove s atributom `id` unutar kontejnera članka, sinhronizira isticanje pri pomicanju i omogućava direktnu hidrataciju statičkog sadržaja pri SSG-u.

## Ključne točke integracije

Prvo montirajte glavni sadržaj, a zatim rezultat `spyScan(article)` proslijedite katalogu. Nakon promjene članka pozovite `init(title, src)`; komponenta će zamijeniti staru slušalicu za pomicanje. Ako koristite vlastiti kontejner za pomicanje, isti proslijedite katalogu. Pri uklanjanju pozovite `unmount()`.

## Primjer upotrebe

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR: automatsko skeniranje i renderiranje
const [init, unmount] = Toc(aside)
init('Katalog', spyScan(article_el))

// SSG: hidratacija statičkog sadržaja
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri i izvozi

- `Toc(dom, scroll_view = window, offset = 110)` vraća `[init, unmount]`.
- `init(title, src)` sinkronizirano ažurira naslov i katalog. `src` je niz u obliku `[[id, label, level, el?], ...]`, u skladu s izlazom `spyScan`.
- Imenovani izvoz `tocHydrate(root, scroll_view = window, offset = 110)`: preuzima statički renderirane čvorove `.Menu.Toc`, povezuje isticanje pri pomicanju i vraća funkciju za ukidanje
