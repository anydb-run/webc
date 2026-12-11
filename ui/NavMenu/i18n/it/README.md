# NavMenu Menù di navigazione superiore responsive

Sui desktop, i link di navigazione a forma di capsula in vetro vengono visualizzati in orizzontale (l'elemento attivo è evidenziato da un doppio bordo `.A`); quando la larghezza della viewport è `<= 700px`, il menù si contrae automaticamente in un pulsante hamburger circolare, che apre il drawer laterale `ui/Side`. Supporta inoltre un elenco di link HTML `<a>` con idratazione progressiva per il rendering statico.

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

- I link `.NavList > .NavLink` in desktop e `.NavDrawer > .NavLink` nel drawer mobile condividono lo stesso stato
- Lo stato attivo `.A` adotta un effetto vetro e una texture a doppio bordo `3px double`
- Supporta sia il rendering diretto pre-renderizzato con SSG sia il rendering lato client Web
