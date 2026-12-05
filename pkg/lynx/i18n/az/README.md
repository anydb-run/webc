# @webc.site/lynx

React-sız [Lynx](https://lynxjs.org/) aşağı səviyyəli Element PAPI qablaşdırması və iki cərəyanlı çoxdilli körpü kitabxanası.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ilə eyni imzaya malik element primitivlərini təqdim edir; eyni komponent kodu çərçivənin işləmə qatı olmadan birbaşa `main.lynx.bundle` şəklində kompilyasiya olunur.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) faylındandır:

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

// Çoxplatformalı sayğac görünüşünü Lynx səhifəsinin kök elementinə quraşdırın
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

Baş cərəyan və arxa plan cərəyanı başlanğıcda müvafiq şəkildə `mtsI18nBind`, `btsI18nBind` və `eventDispatch`-ə qoşularaq renderləmə və tələb üzrə yükləməni tamamlaya bilər:

```js
globalThis.__webcEvent = eventDispatch
```

## Arayüz

### Element və hadisə primitivləri

Əsas giriş nöqtəsi Web versiyası ilə eyni imzaya malik primitivlər dəstini ixrac edir:

- Elementlərin yaradılması: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement`-ə uyğunlaşdırılır), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) və `$root()`
- Elementlərin yenilənməsi: `$txt(el, text)` (daxildə `WeakMap` vasitəsilə `__CreateText` və `__CreateRawText` saxlanılır və mikrotapşırıq yeniləməsinə birləşdirilir), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Hadisə mexanizmi: `$on(el, evt, fn)` token və geri çağırma dəsti əsasında `__AddEvent`-i çoxyollu şəkildə işlədir (`click`-i `tap`-a uyğunlaşdırır); `eventDispatch(token, evt_data)` qlobal giriş nöqtəsi vasitəsilə qeydə alınmış geri çağırma funksiyalarını işə salır
- Yer tutan uyğunlaşdırma: `$esc()` heç bir əməliyyat aparmayan ayırma funksiyasını qaytarır ki, tətbiq kodu bunu şərtsiz çağıra bilsin

### Səhifənin həyat dövrü və yenilənmə

`@webc.site/lynx/page.js` faylından idxal edin:

- `pageInit(page)`: səhifənin kök elementini `PAGE` kimi qeydə alır və `__GetElementUniqueID` identifikatorunu müəyyənləşdirir
- `renderFlagSet(flag)`: səhifənin ilk kadr sinxron renderləmə mərhələsində olub-olmadığını işarələyir; bu müddətdə əlavə mikrotapşırıq yeniləməsi növbəyə əlavə edilmir
- `flushSchedule()` / `flushNow()`: bir neçə DOM primitivi dəyişikliyini mikrotapşırıq vasitəsilə birləşdirərək vahid şəkildə `__FlushElementTree`-i çağırır

### İki cərəyanlı dil paketi körpüsü

`@webc.site/lynx/bridge.js` faylından idxal edin (sabit adları `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js` faylında təyin olunub):

- `mtsI18nBind(onMessage, i18nApply)`: baş cərəyanda `webc:i18n:data` hadisəsini dinləyir; dil paketi alındıqda onu işləmə zamanı yaddaşına yazır və səhifənin yenilənməsini tetikləyir
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: arxa plan cərəyanında `webc:i18n:load` hadisəsini dinləyir, `lang_map` əsasında müvafiq dilin yığcam JSON paketini yükləyir və baş cərəyana qaytarır

### clipWrite

`@webc.site/lynx/clip.js` faylından idxal edin və `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` vasitəsilə ana tətbiqə kəssəmə sahəsi məzmununu yazın.

### scrollBind

`@webc.site/lynx/scroll.js` faylından idxal edin:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` elementinin sürüşdürmə istiqamətini təyin edir və sistem sürüşdürmə çubuğunu gizlədir; `scroll` və `contentsizechanged` hadisələrini dinləyərək sürüşdürmə elementinin mövqeyini və şəffaflığını sinxronlaşdırır və `[sync, unmount]` cütünü qaytarır.
