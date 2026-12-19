# NavMenu Responsibong Menu ng Navigasyon sa Itaas

Sa desktop, ipinapakita nang pahalang ang magkakahiwalay na glass-capsule na navigation link (ginagamit muli ang `.BtnP` ng `Btn`, na parehong taas at texture sa kanang `.BtnC`; ang kasalukuyang item na `.A` ay minamarkahan ng inward na anino). Kapag ang lapad ng viewport ay `<= 700px`, awtomatikong nagiging bilog na hamburger button. Sa unang pag-click, inilalad ang `ui/Side` side drawer navigation ayon sa pangangailangan, at sinusuportahan din nito ang progressive hydration at static rendering ng HTML `<a>` link list.

## Mga Pangunahing Punto sa Integrasyon

I-call ang `NavMenu(dom, pop_dom?, onPick?)` para i-mount; nagbabalik ito ng `[init, setActive, unmount]`. Gamitin ang `init(items, active?)` para sabay na itakda ang mga link at kasalukuyang page; kailangan lang ng bawat item ng `[label, href]`. Ang kasalukuyang page ay maaaring isang link address o isang index na nagsisimula sa 0; kung hindi ito ibinigay, gagamitin ang nakaraang napili. Para magpalit lang ng kasalukuyang page, gamitin ang `setActive(key)`.

Parehong ginagamit ng desktop navigation at mobile drawer ang opsyonal na `onPick(href, index, label)`, at walang kailangan na return value. Kapag may ibinigay na callback, ang application na ang bahala sa pag-navigate. Para sa static navigation, i-bind ang umiiral na mga link gamit ang `navMenuHydrate`; kapag ina-unmount, tawagin ang naibabalik na cleanup function.

## Paggamit

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-side rendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Home', '/zh/'],
  ['Documentation', '/zh/doc/dev'],
  ['Components', '/zh/ui/']
], '/zh/')

// SSG static HTML na may progressive hydration (pinapanatili ang mga direktang inilabas na <a> tag para sa SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Mga Katangian

- Ang `.NavList > .NavLink.BtnP` sa desktop at ang `.NavDrawer > .NavLink` sa mobile drawer ay nagbabahagi ng iisang state.
- Ang istilo ng mga link sa desktop ay ganap na nagmumula sa `.BtnP`, walang karagdagang outer frame; ang kaliwang gilid nito ay naka-align sa `.PageW` content ng pahina, kaya hindi na kailangan ng negative margin compensation.
- Sinusuportahan ang direktang paglabas mula sa SSG pre-rendering at Web client-side rendering

## Mga Parameter at Export

- Ang default export ay `NavMenu(dom, pop_dom = null, onPick = null)`, nagbabalik ng `[init, setActive, unmount]`. Ang `pop_dom` ay ang mounting container para sa mobile drawer; kung hindi ibinigay, gagamitin ang root node ng menu.
- `init(items, active = nakaraang napili)` ang nagtatakda ng listahan ng link at ng kasalukuyang item. Bawat item ay `[label, href]`, at ang `active` ay maaaring isang link address o isang index na nagsisimula sa zero.
- `setActive(indexOrHref)` ang nag-a-update sa kasalukuyang item at nagpapasara sa mobile drawer. Ang `onPick(href, index, label)` ay naa-trigger kapag may pag-click sa desktop o sa drawer; bago ito ma-trigger, na-update na ang kasalukuyang item at pinigilan ang native na pag-navigate.
- Ang named export na `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: kinukuha nito ang pre-rendered na `.NavMenu`; ang `pop_dom` ay default na nasa root node ng page, at nagbabalik ng unmount function. Kung kulang ang button o listahan, nagbabalik ito ng isang no-op function.
