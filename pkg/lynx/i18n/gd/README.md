# @webc.site/lynx

Gun React, ’s e pacaideadh Element PAPI ìre-ìosal agus leabhar-bhricaigeachd ioma-chànanach dà-shreathach aig [Lynx](https://lynxjs.org/).

Solàthraich prìomh-ghnìomhan Node aig a bheil an dearbh shoidhneachadh ri [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), gus an gabh an aon chòd co-phàirtean a chur gu bàs gu dìreach gu `main.lynx.bundle` gun chòmhdhail frèam-obrachaidh.

## Cleachd

Demo bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Mount an sealladh cunntair ioma-àrd-ùrlair aig nód-ghin Lynx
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

Faodar `mtsI18nBind`, `btsI18nBind` agus `eventDispatch` a cheangal fa leth nuair a thèid an prìomh shnàithleach agus an t-snàithleach cùl-raoin a chur air bhog, gus an taisbeanadh a chrìochnachadh agus susbaint a tharraing a rèir feum:

```js
globalThis.__webcEvent = eventDispatch
```

## Eadar-aghaidh

### Prìomh-bheachdan air nódan agus tachartasan

A’ dì-exportadh cruinneachadh de phrìomh-shònrachaidhean aig a bheil an dearbh shoidhneachadh ris an fheadhainn aig deireadh-lìn:

- Cruthachadh nòdan: `$new`, `$div`, `$b`, `$span`, `$a` (air a mhapadh gu `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) agus `$root()`
- Ùrachadh nòdan: `$txt(el, text)` (a’ cumail `__CreateText` agus `__CreateRawText` taobh a-staigh le `WeakMap` agus gan aonachadh ann an ùrachadh beag-ghnìomh), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mèchanachd thachartasan: bidh `$on(el, evt, fn)` a’ cleachdadh token agus cruinneachadh chùl-taic airson `__AddEvent` a ioma-sgaoileadh (a’ mapadh `click` gu `tap`); bidh `eventDispatch(token, evt_data)` a’ cur an stiùir chùl-taic chlàraichte tro phrìomh phuing-inntrigidh cruinneil
- Cho-fhreagarrachd chomharran-àite: `"$esc()"` a’ tilleadh gnìomh dì-cheangail fhalamh, gus am faodar a ghairm gun chumha ann an còd gnìomhachais

### Beatha-pàipeir agus ùrachadh

Bho `@webc.site/lynx/page.js` a thoirt a-steach:

- `pageInit(page)`: clàraich prìomh-nod a’ phàipeir `PAGE` agus an comharra `__GetElementUniqueID`
- `renderFlagSet(flag)`: comharraich a bheil thu ann an ìre rèiteachaidh co-òrdanaichte a’ chiad fhrèam; rè an ìre seo, cha tèid gnìomhan beaga ùrachaidh a chur ris a’ chòis
- `flushSchedule()` / `flushNow()`: cleachd gnìomhan beaga gus grunn atharrachaidhean bunaiteach DOM a chur còmhla, agus `__FlushElementTree` a ghairm aon turas

### Brathair phacaid cànanach dà-shruthach

Import bho `@webc.site/lynx/bridge.js` (tha ainmean nan seasmhach `MSG_I18N_LOAD` agus `MSG_I18N_DATA` air am mìneachadh ann an `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`：Bidh e ag èisteachd ri `webc:i18n:data` sa phrìomh shnàithleach; nuair a gheibhear pasgan cànan, sgrìobhar e don chachaidh ruith-ùine agus brosnachaidh e ùrachadh na duilleige:
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：èistidh ann am pròiseas cùil airson `webc:i18n:load`, agus iarrasaidh e pasgan JSON teann don chànan iomchaidh a rèir `lang_map`, an uair sin cuiridh e air ais e chun a’ phrìomh phròiseis

### clipWrite

Thathar a’ toirt a-steach bho `@webc.site/lynx/clip.js`, agus a’ sgrìobhadh susbaint a’ ghearr-bhùird chun an àrainneachd-òsta tro `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`。

### scrollBind

À `@webc.site/lynx/scroll.js` a thoirt a-steach:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：suidhich iarrachd-sruthadh `scroll-view` agus falach bàraichean-sruthadh an t-siostaim, èist ri tachartasan `scroll` agus `contentsizechanged` gus suidheachadh agus follaiseachd an sleamhnain a cho-chothromachadh, agus till `[sync, unmount]`。
