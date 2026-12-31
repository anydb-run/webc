# Asinkrono montiranje modula i učitivač s ponovnim pokušajem

Pri učitavanju odmah se prikazuje [Load](../Load/), a u slučaju neuspjeha gumb za ponovno pokušavanje. Nakon deinstalacije zakašnjeli rezultati bit će zanemareni.

## Ključne točke integracije

Obavezni parametri su host i `loader(signal)`. Učitavač vraća modul, čija se zadana funkcija primanja hosta može vratiti funkcijom za deinstalaciju. Opcionalna funkcija `onReady()` izvršava se nakon uspješnog učitavanja ili prikazivanja gumba za ponovno pokušavanje. `errTextGet()` pruža tekst za ponovno pokušavanje. Nakon poziva funkcije za deinstalaciju, zakašnjeli moduli više se neće montirati.

## Primjer uporabe

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Učitavanje nije uspjelo, kliknite za ponovni pokušaj'
)
```

## Parametri i povratna vrijednost

- `host`: čvor spremnika za montiranje
- `loader`: funkcija za učitavanje modula koja vraća `Promise` u obliku `() => import(...)`, a mora zadano izvoziti `(dom) => unmount`
- `onReady`: opcionalna povratna funkcija nakon dovršetka (aktivira se nakon uspješnog montiranja ili prikazivanja gumba za ponovni pokušaj)
- `errTextGet`: opcionalna funkcija za dohvaćanje teksta pogreške `() => string`
- Vraća funkciju čišćenja `unmount()` koja otkazuje neriješena učitavanja i uklanja već montirane podprikaze

## Istodobno učitavanje modula i podataka

`lazyView(host, load, render, failed?, onReady?, target?)` prikazuje stanje čekanja u namjenskom spremniku. Svaki pokušaj proslijeđuje novi `AbortSignal` funkciji `load`. Nakon uspjeha poziva se `render(result)`, koja može vratiti funkciju za čišćenje. Ako je potreban prilagođeni gumb za ponovno pokušavanje, proslijedite `failed(button, host)`. `target` određuje čvor koji označava stanje zauzetosti.

U povratnoj funkciji za renderiranje komponente [Box](../Box/) pozovite `lazyDialog(card, load, render, failed?)`. Prozor će se odmah fokusirati i označiti atributom `aria-busy`. Povratnu funkciju za čišćenje predajte prozoru kako bi se pri zatvaranju otkazao zahtjev.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Po potrebi montirajte unutar postojećeg sadržaja

`lazyCached(host, un_li, [load, peek], render)` koristi se zajedno s [preload](../preload/). Ako već postoji predmemorirani sadržaj, prikazuje se sinkronizirano; pri prvom učitavanju u privremenom čvoru prikazuje se napredak. Ako učitavanje završi neuspjehom, ponovni pokušaj klikom ponovno poziva funkciju učitavanja. Funkciju čišćenja podprikaza stavite u isti `un_li` kako bi se pri napuštanju stranice oslobodila zajedno s ostalim resursima. Ako nije potrebno sinkronizirano čitanje predmemoriranog sadržaja, možete izravno upotrijebiti `lazySlot(host, un_li, load, render)`.

## Paralelno učitavanje

`lazyGroup(host, un_li, load_li, render)` istodobno poziva sve funkcije učitavanja, koristeći jednu zajedničku poruku o učitavanju. Nakon što svi rezultati budu spremni, `render` prima niz rezultata u izvornom redoslijedu. Ako se sve funkcije učitavanja sinkrono vrate, rezultat se odmah prikazuje. Ako jedna stavka zakaže, cijela se skupina može ponovno pokušati; u kombinaciji s [loadCached](../preload/) mogu se ponovno iskoristiti već uspješni rezultati. Nakon uklanjanja kasni rezultati se zanemaruju.

Zadnji opcionalni parametar `progress` kod `lazyCached` i `lazySlot` zadano je postavljen na `true`. Za dodatni sadržaj koji ne utječe na glavne operacije, možete proslijediti `false` kako biste izostavili poruku o učitavanju; u slučaju neuspjeha gumb za ponovni pokušaj i dalje se prikazuje.
