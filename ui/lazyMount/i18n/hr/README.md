# Asinkrono montiranje modula i učitivač s ponovnim pokušajem

Alat za asinkrono montiranje pješčanika u čistom JS-u tijekom montiranja automatski prikazuje animaciju učitavanja [Load](../Load/) izrađenu isključivo u CSS-u te obrađuje otkazivanje zbog utrke, hvatanje pogrešaka i prikaz gumba za ponovno pokušavanje klikom kod dinamičkog `import()`, a pri deinstalaciji automatski oslobađa životni ciklus podmodula.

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
