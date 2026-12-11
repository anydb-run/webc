# NavMenu Menûya navigasyonê ya jorîn a bersivdar

Di sermaseyê de girêdanên navigasyonê yên kapsulî yên şûşeyî bi awayekî asoyî tên nîşandan (hêmanê çalak bi xêzên duqat ên ronahiyê yên `.A` tê nîşandan); dema firehiya ekranê `<= 700px` be, bi xweber vediguhere bişkojka hamburgerê ya dorhêlî, û bi klîkê menûya kêlekê ya `ui/Side` vedike. Herwiha lîsteyên girêdanên HTML `<a>` yên bi renderkirina statîk a hîdrasyona pêşengî jî piştgirî dike.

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

- Di sermaseyê de `.NavList > .NavLink` û di menûya kêlekê ya mobîlê de `.NavDrawer > .NavLink` heman rewşê parve dikin
- Rewşa çalak `.A` bi şêwaza şûşeyî û hesteke çarçoveya duqat a `3px double` tê nîşandan
- Piştgirî dide renderkirina rasterast a pêşengî ya SSG û renderkirina aliyê xerîdar a Webê
