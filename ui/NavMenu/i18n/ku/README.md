# NavMenu Menûya navigasyonê ya jorîn a bersivdar

Ser maseya desktopê, girêdanên navigasyona kapsulên şîneyî yên serbixwe bi awayekî asoyî tên nîşandan (ji nû ve bikaranîna `.BtnP` ya `Btn`, heman bilindahî û heman hest wek `.BtnC` ya aliyê rastê; hêmana niha `.A` bi sîyaya hundirî tê nîşankirin), gava firehiya dîmenê `<= 700px` be bi awayê xweber dibe bişkojka hamburgerê ya dorî, bi klikkirinê navigasyona çeqolê aliyê `ui/Side` vedike, û bi heman demê lîsteyên girêdanên HTML `<a>` yên bi renderkirina statîk a hîdrasyona pêşberûpêş jî piştgirî dike.

## Bikaranîn

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderkirina aliyê xerîdar
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Rûpela sereke', '/zh/', true],
    ['Belge', '/zh/doc/dev', false],
    ['Pêkhate', '/zh/ui/', false]
  ],
  document.body
)

// Hîdrasyona pêşengî ya HTML-a statîk a SSG (etîketên <a> yên rasterast ji bo SEO-yê diparêze)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Taybetmendî

- `.NavList > .NavLink.BtnP` ya desktopê û `.NavDrawer > .NavLink` ya çeqolê mobîlê heman rewşê parve dikin
- Şêwaza girêdanên desktopê bi tevahî ji `.BtnP` tê, çarçoveya derveyî zêde tune ye, qeraxa çepê li ser heman xêzê nava rûpelê `.PageW` ye, pêdivî bi telafîkirina marjîna neyînî tune ye
- Piştgirî dide renderkirina rasterast a pêşengî ya SSG û renderkirina aliyê xerîdar a Webê
