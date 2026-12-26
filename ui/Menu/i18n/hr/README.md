# Stropni navigacijski izbornik s matiranim bočnim trakom

Besprijekoran plafonski bočni navigacijski panel od tekućeg stakla (bez vanjske sjene), koji se zahvaljujući `var(--nav-top, 68px)` glatko povlači i prikazuje u skladu s gornjom navigacijskom trakom, precizno pozicionira i ograničava visinu vidljivog područja; ugrađene su linije za razdvajanje naslova, višerazinsko uvlačenje (`.L3`) te plava lijeva indikatorska traka za trenutačno stanje, uz podršku za dinamičko CSR renderiranje i progresivnu hidratizaciju SSG-a.

## Ključne točke integracije

Predajom liste `[label, href, active, level]` zadržava se izvorno ponašanje poveznica. Za navigaciju unutar stranice predajte `onPick(href, index, label)`; odabrani se stavak prvo ažurira. Postojeći statički izbornik možete izravno povezati pomoću `menuHydrate`. Pri uklanjanju pozovite odgovarajuću funkciju za čišćenje.

## Primjer uporabe

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentacija', [
  ['Brzi početak', '#start', true],
  ['Struktura sadržaja', '#tree', false, 3]
])

// Progresivno hidratizirani statički renderirani DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri i izvozi

- `Menu(dom, onPick = null, cls = '')` montira bočnu navigaciju i vraća `{ root, init, setActive, unmount }`. `cls` se dodaje imenu klase korijenskog čvora.
- `init(title, item_li)` sinkronizirano ažurira naslov i popis poveznica. Svaki stavak ima oblik `[label, href, active?, level?]`. Ako je `level` veći od 2, primjenjuju se klase uvlačenja poput `.L3`; ako se izostavi, stavak se tretira kao stavak prve razine. Ako je naslov prazan niz, traka s naslovom skriva se.
- `setActive(indexOrHref)` ažurira trenutačni stavak prema indeksu koji počinje od nule ili adresi poveznice te pomiče prikaz tako da stavak postane vidljiv.
- Nakon predaje `onPick(href, index, label)`, prije klika na poveznicu ažurira se trenutačni stavak, spriječava se izvorni prijelaz i poziva se povratna funkcija. Nakon povratka iz povratne funkcije aplikacija odlučuje hoće li izvršiti navigaciju.
- Imenovani izvoz `menuHydrate(root, onPick = null)`: izravno preuzima unaprijed renderirani čvor `.Menu` i vraća `[setActive, unmount]`. Ako čvor nema `.MenuList`, vraća se prazna funkcija.
