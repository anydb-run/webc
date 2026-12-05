# @webc.site/lynx

React-сыз [Lynx](https://lynxjs.org/) төменгі деңгейлі Element PAPI қапшығы мен екі ағынды көп тілдік көпірлік кітапхана.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) пакетімен қолтаңбасы сәйкес түйіндік примитивтерді ұсынады, бірдей компонент кодын фреймворктың орындалу қабатсыз тікелей `main.lynx.bundle` файлына компиляциялауға мүмкіндік береді.

## Қолдану

Демонстрация [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) файлынан:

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

// Кросс-платформалық санағыш көрінісін Lynx бетінің түп түйініне бекіту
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

Негізгі ағын мен фондық ағын іске қосылғанда, рендерлеуді және қажет болғанда деректерді жүктеуді орындау үшін тиісінше `mtsI18nBind`, `btsI18nBind` және `eventDispatch` қосылады:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейстер

### Түйіндер мен оқиғалар примитивтері

Әдепкі кіру нүктесі Web нұсқасымен қолтаңбасы сәйкес примитивтер жиынын экспорттайды:

- Түйіндерді құру: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` элементтеріне сәйкестендіріледі), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) және `$root()`
- Түйіндерді жаңарту: `$txt(el, text)` (ішінде `WeakMap` арқылы `__CreateText` пен `__CreateRawText` элементтерін сақтап, микротапсырма жаңартуына біріктіреді), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Оқиғалар механизмі: `$on(el, evt, fn)` токендер мен коллбектер жиыны негізінде `__AddEvent` функциясын көп арналы мультиплекстейді (`click` оқиғасын `tap`-қа сәйкестендіреді); `eventDispatch(token, evt_data)` глобалды кіру нүктесі арқылы тіркелген коллбектерді іске қосады
- Заемді үйлесімділік: `$esc()` бос операциялық ажырату функциясын қайтарады, бизнес-кодтың оны шартсыз шақыруына мүмкіндік береді

### Беттің өмірлік циклі мен жаңарту

`@webc.site/lynx/page.js` файлынан импорттау:

- `pageInit(page)`: беттің түп түйінін `PAGE` және `__GetElementUniqueID` идентификаторын тіркейді
- `renderFlagSet(flag)`: бірінші кадрдың синхронды рендерлеу кезеңінде екенін белгілейді; бұл кезеңде қосымша микротапсырма жаңартулары кезекке қойылмайды
- `flushSchedule()` / `flushNow()`: бірнеше DOM примитивінің өзгерістерін микротапсырма арқылы біріктіріп, `__FlushElementTree` функциясын бірыңғай түрде шақырады

### Екі ағынды тіл пакеттерінің көпірлік байланысы

`@webc.site/lynx/bridge.js` файлынан импорттау (`MSG_I18N_LOAD`, `MSG_I18N_DATA` тұрақтылары `const.js` файлында анықталған):

- `mtsI18nBind(onMessage, i18nApply)`: негізгі ағында `webc:i18n:data` оқиғасын тыңдап, тіл пакеті келгеннен кейін орындалу кэшіне жазып, бетті жаңартуды іске қосады
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: фондық ағында `webc:i18n:load` оқиғасын тыңдап, `lang_map` бойынша тиісті тілдің ықшам JSON пакетін сұрап, оны негізгі ағынға қайтарады

### clipWrite

`@webc.site/lynx/clip.js` файлынан импорттап, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` арқылы хосттың клипбордына мазмұн жазу.

### scrollBind

`@webc.site/lynx/scroll.js` файлынан импорттау:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` элементінің жылжу бағытын баптап, жүйелік жылжу жолақтарын жояды; `scroll` және `contentsizechanged` оқиғаларын тыңдап, жылжытқыштың орнын әрі әзілдігін синхрондайды және `[sync, unmount]` массивін қайтарады.
