# @webc.site/lynx

Reactsiz [Lynx](https://lynxjs.org/): uning pastki darajadagi Element PAPI qadoqlanishi va ikki tarmoqli ko‘p tilli ko‘prik kutubxonasi.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) bilan imzosi mos keladigan tugun primitivlarini taqdim eting, shunda bir xil komponent kodini framework ishlaydigan qatlamisiz bevosita `main.lynx.bundle` ga kompilyatsiya qilish mumkin.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) dan olingan:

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

// Ko‘p platformali hisoblagich ko‘rinishini Lynx sahifasining ildiz tuguniga ulash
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

Asosiy oqim va fon oqimi ishga tushirilganda mos ravishda `mtsI18nBind`, `btsI18nBind` hamda `eventDispatch` ga ulanib, renderlash va zarur bo‘lganda ma’lumotlarni olishni amalga oshirish mumkin:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfeys

### 1. Düğümlar va voqealar primitivlari

Standart kirish nuqtasidan Web tomonidagi imzo bilan bir xil bo‘lgan original ma’lumotlar to‘plamini eksport qilish:

- Тугунларни яратиш: `$new`、`$div`、`$b`、`$span`、`$a` (`__CreateView` / `__CreateText` / `__CreateElement` га мослаштирилади)、`$img` (`__CreateImage`)、`$scroll` (`__CreateScrollView`) ва `$root()`
- Тугун янгиланиши: `$txt(el, text)` (ичкида `WeakMap` асосида `__CreateText` ва `__CreateRawText` сақланади ҳамда микровазифа янгиланишига бирлаштирилади), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Voqealar mexanizmi: `$on(el, evt, fn)` token va callbacklar to‘plamiga asoslanib `__AddEvent` orqali ko‘p kanallik uzatmani amalga oshiradi (`click` ni `tap` ga akslantiradi); `eventDispatch(token, evt_data)` esa global kirish nuqtasi orqali ro‘yxatga olingan callbacklarni ishga tushiradi.
- Оринбосар мослиги: `$esc()` шартсиз чақириш учун mos keladigan bo‘sh operatsiya bekor qilish funksiyasini qaytaraди

### Sahifa hayot sikli va yangilanishi

`@webc.site/lynx/page.js` dan import qilish:

- `pageInit(page)`: sahifa ildiz tugunini `PAGE` hamda `__GetElementUniqueID` identifikatorini qayd etadi
- `renderFlagSet(flag)`: birinchi kadrni sinxron renderlash bosqichida ekanligini belgilaydi; bu davrda yangilanish uchun qo‘shimcha mikrotopshiriqlar navbatga qo‘shilmaydi
- `flushSchedule()` / `flushNow()`: mikrotopshiriqlar orqali DOM elementlariga oid ko‘plab o‘zgarishlarni birlashtirib, `__FlushElementTree` funksiyasini yagona tarzda chaqiradi

### Икки потокли тил пакетлари кўприги

`@webc.site/lynx/bridge.js` dan import qilish (`MSG_I18N_LOAD` va `MSG_I18N_DATA` konstantalari `const.js` da ta’riflangan):

- `mtsI18nBind(onMessage, i18nApply)`：асосiy oqimda `webc:i18n:data` xabarlarini kuzatadi, til paketi kelib tushgach uni ish vaqti keshiga yozadi va sahifani yangilashni boshlab beradi
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：фоний ишчи ўрамада `webc:i18n:load` воқеасини кузатиб, `lang_map` га мувофиқ тегишли тилнинг ихчам JSON-пакетини сўраб, уни асосий ўрамага қайтариб юборади

### clipWrite

`@webc.site/lynx/clip.js` dan import qilinadi va `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` orqali hostga clipboard mazmuni yoziladi.

### scrollBind

`@webc.site/lynx/scroll.js` dan import qilish:

- `scrollBind(root, view, _inner, bar, si, is_h = false)` — `scroll-view` ning aylantirish yo‘nalishini sozlaydi va tizim aylantirish panelini yashiradi, `scroll` hamda `contentsizechanged` voqealarini kuzatib, slayderning o‘rnini va shaffofligini sinxronlaydi, `[sync, unmount]` ni qaytaradi.
