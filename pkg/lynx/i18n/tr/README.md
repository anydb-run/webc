# @webc.site/lynx

React gerektirmeyen [Lynx](https://lynxjs.org/) alt katman Element PAPI sarmalayıcısı ve çift iş parçacıklı çok dilli köprü kütüphanesi.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ile aynı imzaya sahip düğüm primizlerini sunarak, aynı bileşen kodunun çerçeve çalışma zamanı katmanı gerektirmeden doğrudan `main.lynx.bundle` olarak derlenmesini sağlar.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) içinden:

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

// Lynx sayfa kök düğümüne platformlar arası sayaç görünümünü bağlayın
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

Ana iş parçacığı ve arka plan iş parçacığı başlatıldığında sırasıyla `mtsI18nBind`, `btsI18nBind` ve `eventDispatch` bağlanarak render ve isteğe bağlı veri çekme sağlanabilir:

```js
globalThis.__webcEvent = eventDispatch
```

## Arayüz

### Düğüm ve Olay Primizleri

Varsayılan giriş noktası, Web tarafıyla aynı imzaya sahip primiz kümesini dışa aktarır:

- Düğüm oluşturma: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` olarak eşlenir), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ve `$root()`
- Düğüm güncelleme: `$txt(el, text)` (içeriden `WeakMap` üzerinden `__CreateText` ve `__CreateRawText` yönetilir, mikro görev yenilemesine birleştirilir), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Olay mekanizması: `$on(el, evt, fn)`, belirteç ve geri çağırım kümesine dayanarak `__AddEvent`'i çoklu yol üzerinden sarmalar (`click` → `tap` eşlemesi); `eventDispatch(token, evt_data)` global giriş noktasından yönlendirilerek kayıtlı geri çağrımları tetikler
- Yer tutucu uyumluluk: `$esc()`, no-op bir bağ kaldırma işlevi döndürür; iş mantığının koşulsuzca çağırabilmesi için uygundur

### Sayfa Yaşam Döngüsü ve Yenileme

`@webc.site/lynx/page.js` içinden içe aktarım:

- `pageInit(page)`: Sayfa kök düğümü `PAGE` ve `__GetElementUniqueID` tanımlayıcısını kaydeder
- `renderFlagSet(flag)`: İlk kare senkron render aşamasında olup olmadığını işaretler; bu sırada ek mikro görev yenilemesi kuyruğa alınmaz
- `flushSchedule()` / `flushNow()`: Mikro görev üzerinden birden fazla DOM primiz değişimini birleştirir ve `__FlushElementTree`'i toplu çağırır

### Çift İş Parçacıklı Dil Paketi Köprüsü

`@webc.site/lynx/bridge.js` içinden içe aktarım (sabit adları `MSG_I18N_LOAD` ve `MSG_I18N_DATA`, `const.js` içinde tanımlı):

- `mtsI18nBind(onMessage, i18nApply)`: Ana iş parçacığında `webc:i18n:data` dinler; dil paketi alındığında çalışma zamanı önbelleğine yazar ve sayfa yenilemesini tetikler
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Arka plan iş parçacığında `webc:i18n:load` dinler; `lang_map`'a göre ilgili dilin sıkıştırılmış JSON paketini ister ve ana iş parçacığına geri iletir

### clipWrite

`@webc.site/lynx/clip.js` içinden içe aktarılır; `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` üzerinden ana uygulamaya pano içeriği yazılır.

### scrollBind

`@webc.site/lynx/scroll.js` içinden içe aktarım:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` kaydırma yönünü ayarlar ve sistem kaydırma çubuğunu gizler; `scroll` ve `contentsizechanged` olaylarını dinleyerek kaydırıcı konumunu ve şeffaflığını senkronize eder, `[sync, unmount]` döndürür.
