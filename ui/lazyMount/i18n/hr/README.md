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
