# NavMenu responsief topnavigatiemenu

Op desktop wordt de navigatie horizontaal weergegeven als glazen capsule-navigatielinks (het actieve item heeft een dubbele randaccentuering `.A`). Bij een viewportbreedte `<= 700px` wordt het automatisch ingeklapt tot een ronde hamburgerknop, die bij klikken de zijlade-navigatie `ui/Side` opent. Het ondersteunt tevens een lijst met HTML `<a>`-links voor progressieve hydratatie bij statische rendering.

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

- `.NavList > .NavLink` op desktop en `.NavDrawer > .NavLink` in de mobiele zijlade delen dezelfde status
- De actieve staat `.A` maakt gebruik van een glasachtig uiterlijk met een `3px double` dubbele rand
- Ondersteunt zowel vooraf gerenderde SSG-output als web-client-side rendering
