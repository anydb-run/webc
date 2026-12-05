# @webc.site/lynx

Pirtûkxaneya veguherandina PAPI ya Elementê ya bingehîn a [Lynx](https://lynxjs.org/) bêyî React û girêdana pirzimanî ya du-têlî.

Pîvanên bingehîn ên nodeyê yên bi îmzeya [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) re yekreng pêşkêş dike, da ku heman koda pêkhateyan bêyî qata xebitandina çarçoveyê rasterast were kompîlekirin bo `main.lynx.bundle`.

## Bikaranîn

Nîşandan ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) hatiye:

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

// Dîmendera hejmarê ya pir-platformî girêdin bo girêka bingehîn a rûpela Lynx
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

Dema têlê sereke û têlê paşxaneyê tên destpêkirin, dikarin bi rêzê ve bi `mtsI18nBind`, `btsI18nBind` û `eventDispatch` re bên girêdan da ku renderkirin û kişandina li gorî pêdiviyê temam bikin:

```js
globalThis.__webcEvent = eventDispatch
```

## Navgîn

### Pîvanên bingehîn ên node û bûyeran

Xalê destpêkê yê standard komek pîvanên bingehîn derdixe ku bi îmzeya aliyê Webê re yekreng e:

- Afirandina nodeyan: `$new`, `$div`, `$b`, `$span`, `$a` (bi `__CreateView` / `__CreateText` / `__CreateElement` re têkildar), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) û `$root()`
- Nûkirina nodeyan: `$txt(el, text)` (di hundirê xwe de bi `WeakMap`ê `__CreateText` û `__CreateRawText` diparêze û wan di nûvekirina mikrokaran de yek dike), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mekanîzma bûyeran: `$on(el, evt, fn)` li ser bingeha token û komeka fonksiyonên vegerê `__AddEvent` bi pirçendî vediguhezîne (`click` bi `tap` re têkildar dike); `eventDispatch(token, evt_data)` ji xalê destpêkê yê giştî vegerandina bûyeran ji bo fonksiyonên vegerê yên qeydkirî pêşkêş dike
- Lihevhatina cihgir: `$esc()` fonksiyoneke bêkar a veqetandinê vedigere, da ku karûbar bêyî şert bikar bînin

### Jiyana rûpelê û nûvekirin

Ji `@webc.site/lynx/page.js` werbigirin:

- `pageInit(page)`: girêka bingehîn a rûpelê `PAGE` û nîşanderê `__GetElementUniqueID` tomar dike
- `renderFlagSet(flag)`: nîşan dike ka di qonaxa renderkirina hevdem a çarçoveya yekem de ye an na; di vê demê de nûvekirinên mikrokaran ên zêde li rêzê nayên danîn
- `flushSchedule()` / `flushNow()`: bi mikrokaran gelek guhertinên pîvanên bingehîn ên DOMê yek dike û bi awayekî yekgirtî `__FlushElementTree` bang dike

### Girêdana pakêtên zimanî ya du-têlî

Ji `@webc.site/lynx/bridge.js` werbigirin (navên sabît `MSG_I18N_LOAD`, `MSG_I18N_DATA` di `const.js` de hatine pênasekirin):

- `mtsI18nBind(onMessage, i18nApply)`: di têlê sereke de li `webc:i18n:data` guhdarî dike; piştî wergirtina pakêta zimanî, wê di bîra demkî ya xebitandinê de dinivîse û nûvekirina rûpelê dest pê dike
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: di têlê paşxaneyê de li `webc:i18n:load` guhdarî dike, li gorî `lang_map` pakêta JSON-a kompakt a zimanê têkildar dixwaze û wê vedigihîne têlê sereke

### clipWrite

Ji `@webc.site/lynx/clip.js` werbigirin û bi `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` naverokê binivîsin bo pîvana clipboardê ya host.

### scrollBind

Ji `@webc.site/lynx/scroll.js` werbigirin:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: arasteya skrolkirina `scroll-view` diyar dike û şûrên skrolkirina pergalê veşêre; li bûyerên `scroll` û `contentsizechanged` guhdarî dike da ku cih û zelalbûna şûrê skrolkirinê hevdem bike, û `[sync, unmount]` vedigere.
