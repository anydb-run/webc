# @webc.site/lynx

Reacti-vaba [Lynx](https://lynxjs.org/) alamtliku Element PAPI kapi ja kahelõngelise mitmekeelse sillaühenduse raamatukogu.

Pakub [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) allkirjaga sobivaid sõlmeprimitiive, lubades sama komponentkoodi koondada otse `main.lynx.bundle`-iks ilma raamistiku töökihi vajaduseta.

## Kasutamine

Näide pärineb [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Mounta lõpudevaheliku lugejakuutme vaade Lynx lehe juursõlmel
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

Pealõnga ja taustalõnga käivitamisel saab vastavalt ühendada `mtsI18nBind`, `btsI18nBind` ja `eventDispatch`, et saavutada renderdamine ja vajadusel tõmbamine:

```js
globalThis.__webcEvent = eventDispatch
```

## Liides

### Sõlme- ja sündmusprimitiivid

Vaikimisi sissepääs eksportib Webi allkirjaga sobiva primitiivide hõlma:

- Sõlmeloomine: `$new`, `$div`, `$b`, `$span`, `$a` (kaardistatud `__CreateView` / `__CreateText` / `__CreateElement`-iks), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ja `$root()`
- Sõlmeuuendus: `$txt(el, text)` (siseselt haldab `WeakMap`-i kaudu `__CreateText` ja `__CreateRawText` ning ühendab need mikrotöö värskendusega), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Sündmusemehhanism: `$on(el, evt, fn)` multiplexeerib sildi ja tagasifunktsioonide hõlma alusel `__AddEvent` (kaardistab `click` `tap`-iks); `eventDispatch(token, evt_data)` edastab globaalse sissepääsu kaudu ja käivitab registreeritud tagasifunktsioonid
- Varukoha ühilduvus: `$esc()` tagastab tühitoiminguga lahutamise funktsiooni, mis võimaldab ärikoodil seda tingimusteta kutsuda

### Lehe elutsükkel ja värskendus

Importitakse `@webc.site/lynx/page.js`-st:

- `pageInit(page)`: salvestab lehe juursõlme `PAGE` ja `__GetElementUniqueID` identifikaatori
- `renderFlagSet(flag)`: märgistab, kas on esimese kaadri sünkroonse renderdamise faasis, mille ajal ei lisata mikrotöö värskendust järjekorda
- `flushSchedule()` / `flushNow()`: ühendab mitu DOM-primitiivi muudatust mikrotööna ja kutsub üheselt `__FlushElementTree`

### Kahelõngeline keelpaketti sillaühendus

Importitakse `@webc.site/lynx/bridge.js`-st (konstantide nimed `MSG_I18N_LOAD` ja `MSG_I18N_DATA` on defineeritud `const.js`-s):

- `mtsI18nBind(onMessage, i18nApply)`: pealõngal kuuletab `webc:i18n:data`-t, keelpakki vastuvõtmisel kirjutab ajakirjelduse varustusesse ja käivitab lehe värskendamise
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: taustalõngal kuuletab `webc:i18n:load`-i, taotleb `lang_map` põhjal vastava keele kompaktse JSON-pakki ja edastab tagasi pealõngale

### clipWrite

Importitakse `@webc.site/lynx/clip.js`-st, kirjutab `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` kaudu lõiketalu sisu peremeesse.

### scrollBind

Importitakse `@webc.site/lynx/scroll.js`-st:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: seab `scroll-view` kerimissuuna ja peidab süsteemi kerimisriba, kuuletab `scroll` ja `contentsizechanged` sündmuseid, et sünkroniseerida liuguri asukohta ja läbipaistvust, tagastab `[sync, unmount]`.
