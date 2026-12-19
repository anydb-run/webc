# Navbara sêrî ya şefaf a sabît

Navbara navîgasyonê ya du alî ya bi slotan, zelal û bêçarçove, tokenên rahêlanan ên `Lg` yên `--w-max` û `--pad-x` parve dike û bi naveroka jêrîn re li çep û rastê rêz dibe; piştgirî dide ku bi konteynera skrolê re ber bi jêr ve bixweber were veşartin û ber bi jor ve derkeve; û `[onNav, navEmit]` ya li ser bingeha `rx.hook(true)` tê derxistin da ku bi tevahiya rûpelê re bi rewşên derveyî yên wek `--nav-top` re were girêdan.

## Xalên girêdanê

`dom` ji bo cihkirina navigasyonê tê bikaranîn, `scroll_view` jî ew konteyner e ku skrolkirina rastîn lê diqewime. Naverên aliyê çepê û rastê bi awayekî cuda bi her du nodeyên vegerandî ve girêdin. Fonksiyona bijarde `onState(hidden, floated)` rewşa veşartin/derxistin û asêbûnê wergire. Dema rûpel tê jêbirin, pêkhateyên binî, aboneyên derveyî û navigasyonê bi awayekî cuda paqij bikin.

## Mînaka bikaranînê

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametre û derxistin

- Bi awayê standard `Nav(dom, scroll_view, onState)` tê derxistin: slotên çep û rast û guhdarîkirina xuyabûn/veşartina bi skrolê re saz dike û `[left, right, unmount]` vedigerîne.
- Bi nav `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)` tên derxistin: nodên navîgasyonê yên heyî girêdide û agahdariya rewşa xuyabûn/veşartinê parve dike.
