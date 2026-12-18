# Sgrolio i lawr i guddio, sgrolio i fyny i ddangos

Monitro cyfeiriad y cynhwysydd sgrôl, a gychwyn cyflwr cau neu ddangos y bar llywio neu'r bar offer arnofiol gyda throthwy amwys.

## Enghraifff defnydd

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Paramedrau a gwerthoedd dychwelyd

- `scroll_view`: elfen y cynhwysydd sgrôl-gwrando
- `onChange(hide)`: galwad ôl ymwybyddol pan fydd y cyflwr yn newid; anfon `true` ar gyfer sgrôl i lawr i guddio, anfon `false` ar gyfer sgrôl i fyny i ddangos
- `offset = 48`: trothwy diogelu uchaf; bydd yn aros i'w ddangos bob amser os nad yw'r pellter sgrôl yn mynd y tu hwnt i'r gwerth hwn
- `delta = 6`: trothwy gam amwys; hidlo ysgytwadau bach i osgoi fflachio aml
- Dychwela'r ffwythiant glanhau `unmount()`, sy'n cael ei ddefnyddio i ddadgysylltu'r gwrando sgrôl
