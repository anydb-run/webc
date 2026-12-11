# NavMenu – responzivní horní navigační nabídka

Na ploše se zobrazují vodorovně skleněné kapsličové navigační odkazy (aktivní položka má zvýraznění dvojitou obrysovou čarou `.A`); při šířce okna `<= 700px` se automaticky sbalí do kruhového hamburgerového tlačítka, po kliknutí se otevře boční posuvná navigace `ui/Side`. Zároveň podporuje seznamy HTML `<a>` odkazů s progresivní hydratací statického vykreslení.

## Použití

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Vykreslení na straně klienta
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Domů', '/zh/', true],
    ['Dokumentace', '/zh/doc/dev', false],
    ['Komponenty', '/zh/ui/', false]
  ],
  document.body
)

// SSG statické HTML s progresivní hydratací (zachovává přímo vykreslené značky <a> pro SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Vlastnosti

- Položky `.NavList > .NavLink` na ploše a `.NavDrawer > .NavLink` v mobilní posuvné nabídce sdílejí stejný stav.
- Aktivní stav `.A` využívá skleněný vzhled a texturu dvojitého rámečku `3px double`.
- Podporuje přímé vykreslení předgenerované pomocí SSG i vykreslení na straně webového klienta.
