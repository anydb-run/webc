# @webc.site/lynx

Undirbyggingarhlýning Element PAPI fyrir [Lynx](https://lynxjs.org/) án React ásamt tvíþræðri fjöltyngju-brú.

Veitir hnútafrumefni með sömu undirskriftum og [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), þannig að sama íhlutakóðinn má þýða beint í `main.lynx.bundle` án rammaskýringarslags.

## Notkun

Sýnidæmið er úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Festir fjölenda teljara-sýn við rót Lynx-síðunnar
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

Við ræsingu meginþráðar og bakgrunnsþráðar má tengja `mtsI18nBind`, `btsI18nBind` og `eventDispatch` til að klára endurgerð og sóta efni að þörfum:

```js
globalThis.__webcEvent = eventDispatch
```

## Viðmót

### Hnúta- og atburðarfrumefni

Sjálfgefinur inngangur flýtir út safni frumefna með sömu undirskriftum og vefhlið:

- Hnútasköpun: `$new`, `$div`, `$b`, `$span`, `$a` (samsvarar `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) og `$root()`
- Hnútauppfærsla: `$txt(el, text)` (viðheldur `__CreateText` og `__CreateRawText` með `WeakMap` inni og sameinar í örfyrirbærisuppfærslu), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Atburðakerfi: `$on(el, evt, fn)` notar auðkenni og safn afturkölla til margfaldunar á `__AddEvent` (skiptir `click` í `tap`); `eventDispatch(token, evt_data)` miðlar frá heildarinngangi og virkjar skráð afturköll
- Staðgengla-samhæfni: `$esc()` skilar tómri afskiptafalli, sem auðveldar óskilyrðislegar beiðnir í viðskiptakóða.

### Lífsferill síðu og uppfærsla

Flytjið úr `@webc.site/lynx/page.js`:

- `pageInit(page)`: skráir rót-hnúta síðunnar `PAGE` og auðkennið `__GetElementUniqueID`
- `renderFlagSet(flag)`: merkir hvort í fyrstu rammu-samhæfðri endurgerð sé, og á þeim tíma eru engar viðbótarörfyrirbærisuppfærslur settar í bið
- `flushSchedule()` / `flushNow()`: sameinar margar DOM-frumefnabreytingar í örfyrirbæri og kallar `__FlushElementTree` í einu lagi

### Tvíþræð tungumálapakka-brú

Flytjið úr `@webc.site/lynx/bridge.js` (fastanöfnin `MSG_I18N_LOAD` og `MSG_I18N_DATA` eru skilgreindar í `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: hlustar á `webc:i18n:data` í meginþráðinum, skrifar tungumálapakka í keyrslugeymslu þegar hann berast og virkjar uppfærslu á síðunni
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: hlustar á `webc:i18n:load` í bakgrunnsþráðinum, sóttir samþjappaðan JSON-pakka fyrir viðeigandi tungumál samkvæmt `lang_map` og sendir hann aftur í meginþráðinn

### clipWrite

Flytjið úr `@webc.site/lynx/clip.js` og skrifið efni í útskurðarspjall hýsisins með `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Flytjið úr `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: stillir skrunrás `scroll-view` og fólir kerfis skrunbálka, hlustar á atburðina `scroll` og `contentsizechanged` til að samstilla staðsetningu og gegnsæi skrunbálka og skilar `[sync, unmount]`.
