# NavMenu Menûya navigasyonê ya jorîn a bersivdar

Li sermaseyê, girêdanên navigasyonê yên kapsulên şûşeyî yên serbixwe bi awayekî asoyî têne nîşandan (`.BtnP` ya `Btn` ji nû ve tê bikaranîn, bi heman bilindahî û heman hestê wek `.BtnC` ya li aliyê rastê; hêmanê niha `.A` bi siyê hundirîn tê nîşankirin). Dema firehiya dîmenderê `<= 700px` be, bi awayekî xweber vediguhere bişkokeke hamburgerê ya dorhêlî. Di tîka yekem de, li gorî pêdiviyê navigasyona kîşandina aliyê `ui/Side` tê barkirin; herwiha lîsteyên girêdanên HTML `<a>` yên bi renderkirina statîk a hîdrasyona pêşveçûyî jî piştgirî dike.

## Xalên girêdanê

Bi `NavMenu(dom, pop_dom?, onPick?)` tê xebitandin; `[init, setActive, unmount]` vedigerîne. Bi `init(items, active?)` hem girêdan û hem jî rûpela niha têne sazkirin; ji bo her hêmanê tenê `[label, href]` pêwîst e. Rûpela niha dikare adresê girêdanê an jî indeksa ji 0 destpêkirî be; heke neyê diyarkirin, hilbijartina paşîn tê domandin. Ji bo tenê guhertina rûpela niha, `setActive(key)` tê bikaranîn.

Navigasyona sermaseyê û kîşandina mobîl herdu jî `onPick(href, index, label)` ya vebijarkî bi hev re bi kar tînin û hewce nake nirxek vegerîne. Piştî ku callback were pesandin, sepandin berpirsiyariya derbasbûnê digire ser xwe. Ji bo navigasyona statîk, `navMenuHydrate` tê bixebitandin da ku girêdanên heyî bigire; dema rakirinê, fonksiyona paqijkirinê ya ku tê vegerandin tê bixebitandin.

## Bikaranîn

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderkirina aliyê xerîdar
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Rûpela sereke', '/zh/'],
  ['Belge', '/zh/doc/dev'],
  ['Pêkhate', '/zh/ui/']
], '/zh/')

// Hîdrasyona pêşengî ya HTML-a statîk a SSG (etîketên <a> yên rasterast ji bo SEO-yê diparêze)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Taybetmendî

- `.NavList > .NavLink.BtnP` ya desktopê û `.NavDrawer > .NavLink` ya çeqolê mobîlê heman rewşê parve dikin
- Şêwaza girêdanên desktopê bi tevahî ji `.BtnP` tê, çarçoveya derveyî zêde tune ye, qeraxa çepê li ser heman xêzê nava rûpelê `.PageW` ye, pêdivî bi telafîkirina marjîna neyînî tune ye
- Piştgirî dide renderkirina rasterast a pêşengî ya SSG û renderkirina aliyê xerîdar a Webê

## Parametre û derxistin

- Derxistina bingehîn `NavMenu(dom, pop_dom = null, onPick = null)` e û `[init, setActive, unmount]` vedigerîne. `pop_dom` konteynera xebitandina kîşandina mobîl e; heke neyê diyarkirin, girêkokê kokê ya menû tê bikaranîn.
- `init(items, active = hilbijartina paşîn)` lîsteya girêdanan û hêmanê niha saz dike. Her hêman ji `[label, href]` pêk tê; ji bo `active` dikare adresê girêdanê an jî indeksa ji sifir destpêkirî were pesandin.
- `setActive(indexOrHref)` hêmanê niha nû dike û kîşandina mobîl digire. `onPick(href, index, label)` dema li sermaseyê an di kîşandinê de tê tikandin tê xebitandin; berî xebitandinê, hêmanê niha jixwe hatiye nûkirin û derbasbûna xwezayî hatiye astengkirin.
- Derxistina bi nav `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: `.NavMenu` ya pêş-renderkirî digire ser xwe; `pop_dom` bi awayê bingehîn girêkokê kokê ya rûpelê ye û fonksiyoneke rakirinê vedigerîne. Heke bişkokek an lîsteyek tune be, fonksiyoneke vala ya bêkirin vedigerîne.
