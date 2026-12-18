# Stropni navigacijski izbornik s matiranim bočnim trakom

Besprijekoran plafonski bočni navigacijski panel od tekućeg stakla (bez vanjske sjene), koji se zahvaljujući `var(--nav-top, 68px)` glatko povlači i prikazuje u skladu s gornjom navigacijskom trakom, precizno pozicionira i ograničava visinu vidljivog područja; ugrađene su linije za razdvajanje naslova, višerazinsko uvlačenje (`.L3`) te plava lijeva indikatorska traka za trenutačno stanje, uz podršku za dinamičko CSR renderiranje i progresivnu hidratizaciju SSG-a.

## Primjer uporabe

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentacija',
  [
    ['Brzi početak', '#start', true],
    ['Struktura sadržaja', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresivno hidratizirani statički renderirani DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri i izvozi

- Zadani izvoz `Menu(dom, title, item_li, onPick)`: stavke su oblika `[label, href, active, level]`, a vraća se `{ setItems, setActive, setTitle, unmount }`
- Imenovani izvoz `menuHydrate(root, onPick)`: izravno preuzima unaprijed renderirani čvor `.Menu` i vraća `[setActive, unmount]`
