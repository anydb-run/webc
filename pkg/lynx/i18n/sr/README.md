# @webc.site/lynx

Ниска-нивојна омотача Елемент ПАПИ и двонитни вишејезички мост за [Lynx](https://lynxjs.org/), без React-а.

Пружа чворне примитиве са потписима у складу са [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), што омогућава истом компонентном коду да се директно компајлира у `main.lynx.bundle` без оквира за извршење.

## Корисћење

Пример из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Монтáža крос-платформног бројача на корену чвор Lynx стране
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

Главни и позадински нит могу се при покретању појединачно повезати са `mtsI18nBind`, `btsI18nBind` и `eventDispatch` ради рендерисања и преузимања по потреби:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфејс

### Чворне и догађајне примитиве

Подразумевани улаз експортише скуп примитива са потписима у складу са Веб страном:

- Креирање чворова: `$new`, `$div`, `$b`, `$span`, `$a` (мапирају се на `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) и `$root()`
- Ажурирање чворова: `$txt(el, text)` (унутрашње одржава `__CreateText` и `__CreateRawText` путем `WeakMap`-а и групише у микро-задатак освежавања), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механизам догађаја: `$on(el, evt, fn)` заснован на токену и скупу кобек-функција мултиплексује `__AddEvent` (мапира `click` у `tap`); `eventDispatch(token, evt_data)` са глобалног улаза прослеђује и покреће регистроване кобек-функције
- Компатибилност плейсхолдера: `$esc()` враћа но-оп функцију одјављивања, омогућавајући неусловно позивање из апликационог кода

### Животни циклус стране и освежавање

Уvoz из `@webc.site/lynx/page.js`:

- `pageInit(page)`: забележава корену чвор стране `PAGE` и `__GetElementUniqueID` идентификатор
- `renderFlagSet(flag)`: означава да ли се налазимо у фази синхроног рендерисања првог фрејма, током које се не додају додатна микро-задатака за освежавање
- `flushSchedule()` / `flushNow()`: групише вишеструке промене ДОМ примитива путем микро-задатака и јединствено позива `__FlushElementTree`

### Мост за језичке пакете на два нита

Уvoz из `@webc.site/lynx/bridge.js` (константе `MSG_I18N_LOAD`, `MSG_I18N_DATA` дефинисане у `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: на главном ниту прати `webc:i18n:data`, по пријему језичког пакета уписује у рантајм кеш и покреће освежавање стране
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: на позадинском ниту прати `webc:i18n:load`, према `lang_map` захтева компактни JSON пакет за одговарајући језик и враћа га главном ниту

### clipWrite

Уvoz из `@webc.site/lynx/clip.js`, уписује садржај у клипборд на хост путем `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Уvoz из `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: поставља смер скроловања `scroll-view`-а и сакрива системску скрол траку, прати `scroll` и `contentsizechanged` догађаје ради синхронизације позиције и транспарентности клизача, враћа `[sync, unmount]`.
