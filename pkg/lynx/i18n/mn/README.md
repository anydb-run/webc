# @webc.site/lynx

React-гүй [Lynx](https://lynxjs.org/)-ийн доод түвшний Element PAPI бүрхүүл болон хоёр урсалт олон хэлний элбэглэх сан.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)-ийн гарын үсэгтэй нийцсэн зангилааны примитивүүдийг санал болгож, ижил компонентийн кодыг фреймворкийн гүйцэтгэх давхаргагүйгээр шууд `main.lynx.bundle` болгон хураах боломжийг олгоно.

## Хэрэглээ

Үзүүлэн нь [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)-ээс:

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

// Кросс-платформын тоолуурын дүрслэлийг Lynx хуудасны үндсэн зангилаанд холбоно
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

Үндсэн урсгал болон арын урсгал эхлэхэд тус тус `mtsI18nBind`, `btsI18nBind` болон `eventDispatch`-д холбож дүрслэлт болон шаардлагын дагуу татан авахыг гүйцэтгэнэ:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейс

### Зангилаа болон үйл явдлын примитивүүд

Осол оролтын цэгнөөс Web талын гарын үсэгтэй нийцсэн примитивийн багцыг экспортлоно:

- Зангилаа үүсгэх: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` руу харгалзуулна), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) болон `$root()`
- Зангилаа шинэчлэх: `$txt(el, text)` (дотооддоо `WeakMap` ашиглан `__CreateText` болон `__CreateRawText`-ийг хянаж микро даалгаврын шинэчлэлтэд нэгтгэнэ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Үйл явдлын механизм: `$on(el, evt, fn)` нь токен болон хариу функцийн багцад тулгуурлан `__AddEvent`-ийг олон сувгаар хуваарилна (`click`-ийг `tap`-д харгалзуулна); `eventDispatch(token, evt_data)` нь глобал эхлэх цэгээр дамжуулж бүртгэгдсэн хариу функцийг өдөөнө
- Нийцлийн орон зай: `$esc()` нь хоосон үйлдлийн тайлбалдах функцийг буцааж, бизнесийн код нөхцөлгүйгээр дуудаж чадна

### Хуудасны амьдралын мөчлөг болон шинэчлэлт

`@webc.site/lynx/page.js`-ээс импортлоно:

- `pageInit(page)`: хуудасны үндсэн зангилаа `PAGE` болон `__GetElementUniqueID` таних тэмдгийг бүртгэнэ
- `renderFlagSet(flag)`: эхний кадртын синхрон дүрслэх үе шатанд байгаа эсэхийг тэмдэглэнэ; энэ үед микро даалгаврын шинэчлэлтийг нэмэлтээр дараалалд оруулахгүй
- `flushSchedule()` / `flushNow()`: микро даалгавраар олон удаагийн DOM примитивийн өөрчлөлтийг нэгтгэж, `__FlushElementTree`-ийг нэгэн удаа дуудна

### Хоёр урсалтын хэлний багцын элбэглэл

`@webc.site/lynx/bridge.js`-ээс импортлоно (`MSG_I18N_LOAD`, `MSG_I18N_DATA` тогтмолууд `const.js`-д тодорхойлогдсон):

- `mtsI18nBind(onMessage, i18nApply)`: үндсэн урсгалд `webc:i18n:data`-г сонсож, хэлний багц ирэхэд гүйцэтгэх орчны кэш-д бичиж, хуудасны шинэчлэлтийг өдөөнө
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: арын урсгалд `webc:i18n:load`-ыг сонсож, `lang_map`-д заасан хэлний шахсан JSON багцыг хүсэж, үндсэн урсгалд буцаан илгээнэ

### clipWrite

`@webc.site/lynx/clip.js`-ээс импортлож, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ашиглан хост дүүрэгт клипбоордны агуулгыг бичнэ.

### scrollBind

`@webc.site/lynx/scroll.js`-ээс импортлоно:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`-ийн скролл чиглэлийг тохиолгож системийн скролл хавтгайг нууна; `scroll` болон `contentsizechanged` үйл явдлыг сонсож, хөвсгүүрийн байрлал болон тунгалагийг синхрончлох бөгөөд `[sync, unmount]` буцаана.
