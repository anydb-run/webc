# NavMenu responsief topnavigatiemenu

Op desktop wordt horizontaal een reeks onafhankelijke glazen capsule-navigatielinks weergegeven (`.BtnP` van `Btn` wordt hergebruikt, met dezelfde hoogte en textuur als `.BtnC` aan de rechterkant; het actieve item `.A` is gemarkeerd met een ingezonken schaduw). Bij een viewportbreedte van `<= 700px` vouwt dit automatisch in tot een ronde hamburgerknop; bij klik opent een `ui/Side` zijkant-lade-navigatie. Er wordt tegelijkertijd progressieve hydratatie van statisch gerenderde HTML `<a>`-linklijsten ondersteund.

## Gebruik

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-side rendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Home', '/zh/', true],
    ['Documentatie', '/zh/doc/dev', false],
    ['Componenten', '/zh/ui/', false]
  ],
  document.body
)

// SSG statische HTML met progressieve hydratatie (behoudt de direct gerenderde <a>-tags voor SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Kenmerken

- De desktopstijl `.NavList > .NavLink.BtnP` en de mobiele ladestijl `.NavDrawer > .NavLink` delen dezelfde status.
- De desktop-linkstijl komt volledig uit `.BtnP`, zonder extra omranding; de linkerrand ligt op dezelfde lijn als de paginainhoud `.PageW`, waardoor geen compensatie met negatieve buitenmarge nodig is.
- Ondersteunt zowel vooraf gerenderde SSG-output als web-client-side rendering
