# Navigacija vremenskom linijom s karticama datuma grupiranih po godinama

Popis kartica s datumima grupiranih po godinama, namijenjen popisu blog članaka i evidenciji verzija; na stolnim uređajima prikazuje se kao fiksna bočna traka, a na uskim zaslonima (`<= 860px`) prelazi u običan popis širine stranice. Podržava CSR renderiranje i statičku hidratizaciju SSG-om.

## Ključne točke integracije

Vremenska crta kao izvor podataka koristi popis grupa. Nakon poziva `onPick(href, name)` aplikacija obrađuje prijelaz. `init(title, group_li)` sinkronizirano ažurira naslov, grupacije po godinama i ukupan broj. `setActive(indexOrHref)` zasebno ažurira trenutačnu stavku. Statična stranica samo treba pozvati `timelineHydrate(root)` kako bi preuzela filtriranje po oznakama.

## Primjer uporabe

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Objava mehanizma', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Postupna hidratizacija statičkog DOM-a (montaža ispadajućeg filtra oznaka)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri i izvozi

- `Timeline(dom, onPick = null, extraRender = null)` vraća `[init, setActive, unmount]`.
- `init(title, group_li)` ažurira naslov, grupacije i broj stavki. Svaka grupacija ima oblik `[Godina, popis članaka]`, a svaki članak `[Naslov, datum, poveznica, je li odabrano, ISO datum]`. Poveznica je zadanom prazni niz, odabir je zadanom `false`, a ako se ISO datum izostavi, koristi se prikazani tekst datuma.
- `setActive(indexOrHref)` ažurira trenutačnu stavku prema indeksu koji počinje od nule ili adresi poveznice. Ako se prenese `onPick(href, name)`, klik na karticu spriječit će izvorni prijelaz i pozvati povratnu funkciju; nakon njezina povratka aplikacija odlučuje o navigaciji.
- `extraRender(act)` pri prvom montiranju prima čvor područja za radnje, u koji se mogu dodati gumbi ili komponente, te vraća funkciju za čišćenje.
- Nazvano izvođenje `timelineHydrate(root)` hidratizira izravno generiranu SSR listu `.TagFilter` u `ui/TagFilter`, skriva kartice koje se ne podudaraju s oznakama i prazne godine na temelju `data-tag` atributa kartice te vraća funkciju za deinstalaciju.
