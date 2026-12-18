# Bar nawigaidd tryloyw arnofiannol ar y top

Bar llywio slotiau dwy ochr tryloyw heb ffin, sy’n rhannu tocynnau cynllun `Lg` `--w-max` a `--pad-x` ac yn alinio ar y chwith a’r dde â’r cynnwys isod; mae’n cefnogi cuddio’n awtomatig wrth sgrolio i lawr yn y cynhwysydd sgrolio ac ymddangos wrth sgrolio i fyny, ac yn allforio `[onNav, navEmit]` sy’n seiliedig ar `rx.hook(true)` ar gyfer cysylltu â chyflyrau allanol fel `--nav-top` ar draws y dudalen gyfan.

## Enghraifft o ddefnydd

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Paramedrau ac allforiadau

- Allforiad diofyn `Nav(dom, scroll_view, onState)`: mae’n gosod slotiau chwith a dde a gwrandawr ymddangos/cuddio wrth sgrolio, ac yn dychwelyd `[left, right, unmount]`
- Allforiadau enwir `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: maent yn rhwymo nod llywio presennol ac yn rhannu hysbysiadau cyflwr ymddangos/cuddio
