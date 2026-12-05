# @webc.site/lynx

Reactсыз [Lynx](https://lynxjs.org/)ның төп дәрәҗәдәге Element PAPI каплауы һәм ике потоклы күптелле бәйләнеш китапханәсе.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) белгесе белән бер үк булган төен примитивларын тәкъдим итегез, шул ук компонент кодын фреймворк эшләү катламыннан башка турыдан-туры `main.lynx.bundle` итеп компиляцияләргә мөмкинлек бирерлек.

## Куллану

Демонстрация [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) файлыннан алынган:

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

// Lynx битенең төп төененә кросс-платформалы санагыч күренешен бәйләү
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

Төп поток белән фон потогы эшләтеп җибәрелгәндә, рендерингны һәм ихтыяҗ буенча йөкләүне тәмамлау өчен аларга тиешенчә `mtsI18nBind`, `btsI18nBind` һәм `eventDispatch` тоташтырыла ала:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейс

### Дәүмәлләр һәм вакыйгалар примитивлары

Түбәндә Web-версиядәге имза белән бер үк булган оригиналь элементлар җыелмасы стандарт керү ноктасыннан чыгарыла:

- Дөге булдыру: `$new`、`$div`、`$b`、`$span`、`$a` (`__CreateView` / `__CreateText` / `__CreateElement` элементларына бәйләнә), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) һәм `$root()`
- Долану яңартуы: `$txt(el, text)` (эчке рәвештә `WeakMap` буенча `__CreateText` һәм `__CreateRawText` тотыла, аннары микро-вазифалар яңартуына берләштерелә), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Вакыйгалар механизмы: `$on(el, evt, fn)` токеннар һәм кире килү җыелмалары нигезендә `__AddEvent` функциясен күп юнәлешле куллануны тәэмин итә (`click`-ны `tap`-ка туры китерә); `eventDispatch(token, evt_data)` исә глобаль кереш ноктасы аша теркәлгән кире килүләрне алга җибәреп, аларны эшкәртә
- Урнаштыру белән ярашлылык: `$esc()` буш гамәлне бәйләнеше бетерү функциясен кайтара, бу бизнеска аны бернинди шартсыз чакырырга мөмкинлек бирә

### Өсләмәнең тормыш циклы һәм яңыртылуы

`@webc.site/lynx/page.js` файлыннан импортлау:

- `pageInit(page)`：битлекнең төп төенен `PAGE` һәм `__GetElementUniqueID` билгесен теркәү
- `renderFlagSet(flag)`：билгеләү, хәзерге вакытның беренче кадрга туры килгән синхрон рендерлау этабында булу-булмавын; бу вакыт эчендә микро-тапшырмаларны яңарту өчен өстәмә чиратка кертү башкарылмый
- `flushSchedule()` / `flushNow()`：DOM-ның берничә башлангыч үзгәрешен микро-вазифа аша берләштереп, бердәм рәвештә `__FlushElementTree` функциясен чакыру

### Ике потоклы тел пакеты күпере

`@webc.site/lynx/bridge.js` файлыннан импортлау (`MSG_I18N_LOAD` һәм `MSG_I18N_DATA` константалары `const.js` файлында билгеләнгән):

- `mtsI18nBind(onMessage, i18nApply)`：төп потокта `webc:i18n:data` хәбәрләрен тыңлый, тел пакеты килгәч, аны эш вакыты кэшына яза һәм сәхифәне яңартуны башлап җибәрә
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：фон потогында `webc:i18n:load` хәбәрләрен күзәтә, `lang_map` буенча тиешле телнең кыскарытылган JSON пакетын сорый һәм аны төп потокка кайтара

### clipWrite

`@webc.site/lynx/clip.js` модуленнән импортлап, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` аша хостка клипборд эчтәлеген язу.

### scrollBind

`@webc.site/lynx/scroll.js` файлыннан импортлау:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：`scroll-view` өчен уату юнәлешен билгели һәм системаның уату тасмасын яшерә, `scroll` һәм `contentsizechanged` вакыйгаларын тыңлап, слайдер урынын һәм үтә күренмәлелеген синхронлаштыра, `[sync, unmount]` кайтара.
