# @webc.site/lynx

Китобхонаи инкапсулятсияи PAPI-и Element-и поёнии [Lynx](https://lynxjs.org/) ва мусоидии ду-нити мультӣ-забонӣ бе React.

Primitive-ҳои нодагиро бо имзои якхела бо [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) пешниҳод мекунад, ки имконият медиҳад ҳамон коди компонентро бе қабати иҷроии фреймворк бевосита ба `main.lynx.bundle` компил кард.

## Истифода

Намоиш аз [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Дидгоҳи ҳисобкунаки кроссплатформаиро ба нодаи решаи саҳифаи Lynx пайваст кардан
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

Дар оғози нити асосӣ ва нити замина метавон `mtsI18nBind`, `btsI18nBind` ва `eventDispatch`-ро алоҳида пайваст кард, то рендкардан ва гирифтани маълумотро тибқи лозимат иҷро кард:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейс

### Primitive-ҳои нода ва ҳодисаҳо

Нуқтаи воридотии поёнӣ ҷамъбасти primitive-ҳое мебарорад, ки имзояшон бо тарафи Web мувофиқ аст:

- Эҷоди нодаҳо: `$new`, `$div`, `$b`, `$span`, `$a` (барорӣ ба `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ва `$root()`
- Таҷдиди нодаҳо: `$txt(el, text)` (дар дохил бо `WeakMap` нигоҳдорӣи `__CreateText` ва `__CreateRawText`-ро нигоҳ медорад ва ба наворҳои микрокор муттаҳид мекунад), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механизми ҳодисаҳо: `$on(el, evt, fn)` дар асоси токен ва маҷмӯи callback-ҳо `__AddEvent`-ро мультимусарраф мекунад (`click`-ро ба `tap` мегардонад); `eventDispatch(token, evt_data)` аз нуқтаи глобалӣ callback-ҳои бақайдшударо фаъол мекунад
- Мутобиқсозии ҷойгир: `$esc()` функсияи бекоркунандаи амали холӣ мебарад, то ки бизнес шарт-шиканаона истифода барад

### Замони умри саҳифа ва навсозӣ

Аз `@webc.site/lynx/page.js` ворид кардан:

- `pageInit(page)`: нодаи решаи саҳифаро `PAGE` ва рамзи `__GetElementUniqueID`-ро ба қайд мегирад
- `renderFlagSet(flag)`: нишон медиҳад, ки дар марҳалаи рендкардани синхронии қобилаи аввал аст ё не, дар ин давра наворҳои микрокори иловагиро ба қатор намегузорад
- `flushSchedule()` / `flushNow()`: тағйироти бисёр-каратаи primitive-ҳои DOM-ро бо микрокор муттаҳид карда, ягона `__FlushElementTree`-ро меунаванд

### Мусоидии ду-нити бастаи забонӣ

Аз `@webc.site/lynx/bridge.js` ворид кардан (номи доимии `MSG_I18N_LOAD`, `MSG_I18N_DATA` дар `const.js` муайян шудааст):

- `mtsI18nBind(onMessage, i18nApply)`: дар нити асосӣ `webc:i18n:data`-ро гӯш мекунад, бастаи забонӣ гирифта, ба кэш-и иҷроӣ менависад ва навсозии саҳифаро оғоз мекунад
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: дар нити замина `webc:i18n:load`-ро гӯш мекунад, тибқи `lang_map` бастаи фшурдаи JSON-и забони мувофиқро дархост карда, ба нити асосӣ бармегардонад

### clipWrite

Аз `@webc.site/lynx/clip.js` ворид кардан, бо `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` мундариҷаи бахшкунандаро ба мизбон менависад.

### scrollBind

Аз `@webc.site/lynx/scroll.js` ворид кардан:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: самти ҷамои `scroll-view`-ро муайян карда, тӯҳфаки системавиро пинҳон мекунад, ҳодисаҳои `scroll` ва `contentsizechanged`-ро гӯш карда, ҷойгиркунӣ ва шаффофии слайдерро муваззаф карда, `[sync, unmount]`-ро бармегардонад.
