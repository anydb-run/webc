# NavMenu Menù di navigazione superiore responsive

Su desktop, i collegamenti di navigazione a capsule in vetro, indipendenti l'uno dall'altro, sono visualizzati in orizzontale (riutilizzando il `.BtnP` di `Btn`, con la stessa altezza e consistenza del `.BtnC` a destra; l'elemento corrente `.A` è indicato da un'ombra concava). Quando la larghezza della viewport è `<= 700px`, si comprimono automaticamente in un pulsante hamburger circolare; al clic compare la navigazione a cassetto laterale `ui/Side`. Supporta inoltre un elenco di collegamenti HTML `<a>` con rendering statico a idratazione progressiva.

## Utilizzo

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rendering lato client
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Home', '/zh/', true],
    ['Documentazione', '/zh/doc/dev', false],
    ['Componenti', '/zh/ui/', false]
  ],
  document.body
)

// Idratazione progressiva per HTML statico SSG (conserva i tag <a> per il rendering diretto SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Caratteristiche

- Su desktop `.NavList > .NavLink.BtnP` e nel cassetto mobile `.NavDrawer > .NavLink` condividono lo stesso stato.
- Su desktop lo stile dei collegamenti deriva interamente da `.BtnP`, senza cornici aggiuntive; il margine sinistro è allineato al contenuto della pagina `.PageW`, senza necessità di compensazione tramite margini negativi.
- Supporta sia il rendering diretto pre-renderizzato con SSG sia il rendering lato client Web
