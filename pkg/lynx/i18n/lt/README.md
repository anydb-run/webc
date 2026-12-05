# @webc.site/lynx

[Lynx](https://lynxjs.org/) be React žemo lygio Element PAPI apvalkalas ir dviejų gijų daugiakalbė tarpininkavimo biblioteka.

Suteikia mazgų primityvus, kurių signatūros sutampa su [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), todėl tas pats komponento kodas be karkaso vykdymo sluoksnio gali būti tiesiogiai sukompiliuotas į `main.lynx.bundle`.

## Naudojimas

Demonstracija iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Prijunkite kelių platformų skaitiklio vaizdą prie Lynx puslapio šakninio mazgo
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

Paleidžiant pagrindinę ir foninę gijas, galima atskirai prijungti `mtsI18nBind`, `btsI18nBind` ir `eventDispatch`, kad būtų užbaigtas atvaizdavimas ir duomenys būtų įkeliami pagal poreikį:

```js
globalThis.__webcEvent = eventDispatch
```

## Sąsajos

### Mazgų ir įvykių primityvai

Numatytasis įėjimas eksportuoja primityvų rinkinį, kurio signatūros sutampa su Web versija:

- Mazgų kūrimas: `$new`, `$div`, `$b`, `$span`, `$a` (susiejama su `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ir `$root()`
- Mazgų atnaujinimas: `$txt(el, text)` (viduje pagal `WeakMap` tvarko `__CreateText` ir `__CreateRawText` ir įtraukia į mikroužduočių atnaujinimą), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Įvykių mechanizmas: `$on(el, evt, fn)` remiasi žetonais ir grąžinamųjų kvietimų rinkiniais, multipleksuodamas `__AddEvent` (`click` susiejamas su `tap`); `eventDispatch(token, evt_data)` per globalų įėjimą persiunčia ir suaktyvina užregistruotus grąžinamuosius kvietimus
- Vietos užpildymo suderinamumas: `$esc()` grąžina tuščią atjungimo funkciją, kad verslo kodas galėtų ją kviesti be sąlygų

### Puslapio gyvavimo ciklas ir atnaujinimas

Importuokite iš `@webc.site/lynx/page.js`:

- `pageInit(page)`: įrašo puslapio šakninį mazgą `PAGE` ir `__GetElementUniqueID` identifikatorių
- `renderFlagSet(flag)`: pažymi, ar vykdomas pirmojo kadro sinchroninio atvaizdavimo etapas; per jį papildomos mikroužduotys atnaujinimui į eilę nestatomos
- `flushSchedule()` / `flushNow()`: mikroužduotimi sujungia kelis DOM primityvų pakeitimus ir kartu iškviečia `__FlushElementTree`

### Dviejų gijų kalbų paketų tarpininkavimas

Importuokite iš `@webc.site/lynx/bridge.js` (konstantų pavadinimai `MSG_I18N_LOAD` ir `MSG_I18N_DATA` apibrėžti `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: pagrindinėje gijoje klausosi `webc:i18n:data`; gavus kalbų paketą, įrašo jį į vykdymo metu naudojamą talpyklą ir suaktyvina puslapio atnaujinimą
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: foninėje gijoje klausosi `webc:i18n:load`, pagal `lang_map` paprašo atitinkamos kalbos kompaktiško JSON paketo ir perduoda jį pagrindinei gijai

### clipWrite

Importuokite iš `@webc.site/lynx/clip.js` ir per `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` įrašykite iškarpinės turinį į priimančiąją sistemą.

### scrollBind

Importuokite iš `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: nustato `scroll-view` slinkimo kryptį ir paslepia sistemos slinkimo juostą, klausosi `scroll` ir `contentsizechanged` įvykių, kad sinchroniškai atnaujintų slankiklio padėtį ir skaidrumą, ir grąžina `[sync, unmount]`.
