# @webc.site/lynx

Нізкаўзроўневая абгортка Element PAPI і двухпаточная шматмоўная бібліятэка-мост для [Lynx](https://lynxjs.org/) без React.

Прадастаўляе прымітывы вузлоў з сігнатурай, адпаведнай [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), дзякуючы чаму той жа код кампанентаў можна кампіляваць непасрэдна ў `main.lynx.bundle` без слоя выканання фреймворка.

## Выкарыстанне

Дэманстрацыя ўзята з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Прымацаваць міжплатформны вугляд лічыльніка да кораня старонкі Lynx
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

Пры запуску асноўнага і фонавага патокаў можна адпаведна падключыць `mtsI18nBind`, `btsI18nBind` і `eventDispatch` для рэндэрынгу і загрузкі па патрэбе:

```js
globalThis.__webcEvent = eventDispatch
```

## Інтэрфейсы

### Прымітывы вузлоў і падзей

Па змаўчанні з кропкі ўваходу экспартуецца набор прымітываў з сігнатурай, адпаведнай вэб-версіі:

- Стварэнне вузлоў: `$new`, `$div`, `$b`, `$span`, `$a` (мапуюцца на `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) і `$root()`
- Абнаўленне вузлоў: `$txt(el, text)` (унутраным чынам падтрымлівае `__CreateText` і `__CreateRawText` праз `WeakMap` і аб'ядноўвае ў мікразадачным абнаўленні), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механізм падзей: `$on(el, evt, fn)` на аснове токенаў і набору зваротных функцый рэзервуе `__AddEvent` у шматканальным рэжыме (мапуе `click` у `tap`); `eventDispatch(token, evt_data)` праз глабальную кропку ўваходу перасылае падзею для выкліку зарэгістраваных зваротных функцый
- Заглушка сумяшчальнасці: `$esc()` вяртае пустую функцыю адвязаццы, што дазваляе безумоўна выклікаць яе ў бакавым кодзе

### Жыццёвы цыкл старонкі і абнаўленне

Імпартаваць з `@webc.site/lynx/page.js`:

- `pageInit(page)`: фіксуе кораневы вузел старонкі `PAGE` і ідэнтыфікатар `__GetElementUniqueID`
- `renderFlagSet(flag)`: пазначае, ці знаходзіцца старонка на этапе сінхроннага рэндэрынгу першага кадра; падчас гэтага этапу дадатковае мікразадачнае абнаўленне ў чаргу не ставіцца
- `flushSchedule()` / `flushNow()`: аб'ядноўвае некалькі змяненняў прымітываў DOM у мікразадачы і выконвае адзіны выклік `__FlushElementTree`

### Двухпаточны мост моўных пакетаў

Імпартаваць з `@webc.site/lynx/bridge.js` (канстанты `MSG_I18N_LOAD` і `MSG_I18N_DATA` вызначаны ў `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: у асноўным патоку слухае `webc:i18n:data`, пасля атрымання моўнага пакета запісвае яго ў выканальны кэш і запускае абнаўленне старонкі
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: у фонавым патоку слухае `webc:i18n:load`, запітвае сціснуты JSON-пакет для адпаведнай мовы па `lang_map` і перасылае яго ў асноўны паток

### clipWrite

Імпартаваць з `@webc.site/lynx/clip.js`, праз `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` запісваць змест буфера абмену ў хост.

### scrollBind

Імпартаваць з `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: задае напрамак пракручвання `scroll-view` і хавае сістэмную паласу пракручвання, слухае падзеі `scroll` і `contentsizechanged` для сінхронізацыі становішча і празрыстасці індыкатара і вяртае `[sync, unmount]`.
