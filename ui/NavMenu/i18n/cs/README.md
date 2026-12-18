# NavMenu – responzivní horní navigační nabídka

Na ploše jsou vodorovně zobrazeny navzájem nezávislé navigační odkazy ve skleněných kapslích (opětovně využívají `.BtnP` komponenty `Btn`, mají stejnou výšku a vizuální zpracování jako `.BtnC` napravo, aktuální položka `.A` je označena vnořeným stínem). Při šířce viditelného prostoru `<= 700px` se automaticky sbalí do kruhového hamburgerového tlačítka, po kliknutí se rozbalí boční posuvná navigace `ui/Side`. Zároveň podporují seznam HTML odkazů `<a>` s progresivní hydratací a statickým vykreslením.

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

- `.NavList > .NavLink.BtnP` na ploše a `.NavDrawer > .NavLink` v mobilní posuvné nabídce sdílejí stejný stav.
- Vzhled odkazů na ploše vychází výhradně z `.BtnP`, bez dodatečného rámečku; levý okraj je zarovnán s obsahem stránky `.PageW`, takže není potřeba kompenzace záporným marginem.
- Podporuje přímé vykreslení předgenerované pomocí SSG i vykreslení na straně webového klienta.
