# @webc.site/lynx

Bunait [Lynx](https://lynxjs.org/) gan React, lena chomhtháthú Element PAPI agus a leabharlann bhrúiteora ilteangach dhá shnáithe.

Soláthraíonn sé bunphrimitíveanna nóid a bhfuil comharthaíocht chomhionann acu le [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), rud a fhágann gur féidir an cód comhpháirteanna céanna a chomhchlúdach go díreach ina `main.lynx.bundle` gan leaganach reatha fráma a bheith ag teastáil.

## Úsáid

Is as [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) an léirithe:

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Cuir an radharc cuntais ilardánach le bun-nód leathanach Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Agus an príomhshnáithe agus an snáithe cúlra á dtosú, is féidir `mtsI18nBind`, `btsI18nBind` agus `eventDispatch` a nascadh lena seachadadh ar leith chun an t-athchóiriú agus an t-íoslódáil de dhíth a chur i gcrích:

```js
globalThis.__webcEvent = eventDispatch
```

## Comhéadan

### Bunphrimitíveanna nóid agus eachtraí

As an bpríomhiontráil, aschuirtear go hiondúil tacar bunphrimitíveanna a bhfuil an chomharthaíocht chéanna acu leis an leagan Gréasáin:

- Cruthú nóid: `$new`, `$div`, `$b`, `$span`, `$a` (a mhapáiltear go `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) agus `$root()`
- Nuashonrú nóid: `$txt(el, text)` (a choinníonn `__CreateText` agus `__CreateRawText` go hinmheánach le `WeakMap` agus a chomhtháthaíonn iad in athchóiriú micreathasc), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mecánach eachtraí: úsáideann `$on(el, evt, fn)` comharthaí agus tacair chúlchainte chun `__AddEvent` a iolrú (agus `click` a mhapáil go `tap`); seolann `eventDispatch(token, evt_data)` na cúlchainte cláraithe trí phríomhiontráil an chórais
- Comhoiriúnacht áitchoimeádaithe: thugann `$esc()` fúnctan dí-nascadh gan oibríocht ar ais, rud a fhágann gur féidir le gnóthachain é a glao gan choinníoll

### Saolré leathanaigh agus athchóiriú

Iompórtáil as `@webc.site/lynx/page.js`:

- `pageInit(page)`: cláraíonn sé bun-nód an leathanaigh `PAGE` agus an t-aitheantóir `__GetElementUniqueID`
- `renderFlagSet(flag)`: comharthaíonn sé an bhfuil an córas i gcéim an athchóirithe comhuaineach den chéad fráma; le linn na céime sin, ní chuirtear athchóirithe micreathasc breise sa scuaine
- `flushSchedule()` / `flushNow()`: comhtháthaíonn siad roinnt athruithe bunphrimitíveanna DOM trí mhicreathasc agus gcuireann siad `__FlushElementTree` i bhfeidhm in aon iarracht amháin

### Brúiteoir phacáistí teanga dhá shnáithe

Iompórtáil as `@webc.site/lynx/bridge.js` (sainmhínítear na tairisigh `MSG_I18N_LOAD` agus `MSG_I18N_DATA` in `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: éistíonn sé le `webc:i18n:data` sa phríomhshnáithe; nuair a fhaightear pacáiste teanga, scríobhtar é isteach i gcache an reathaigh agus spreagtar athchóiriú an leathanaigh
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: éistíonn sé le `webc:i18n:load` sa snáithe cúlra, iarrann sé pacáistí JSON dlútha don teanga chomhfhreagrach de réir `lang_map`, agus seolann sé ar ais iad chuig an bpríomhshnáithe

### clipWrite

Iompórtáil as `@webc.site/lynx/clip.js` agus scríobh ábhar chuig greamáin an t-óstach trí `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Iompórtáil as `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: socraíonn sé treo scrollaithe `scroll-view` agus folaíonn sé barra scrollaithe an chórais; éistíonn sé le heachtraí `scroll` agus `contentsizechanged` chun suíomh agus trédhearcacht an sleamhnáin a choinneáil comhuaineach, agus thugann sé `[sync, unmount]` ar ais.
