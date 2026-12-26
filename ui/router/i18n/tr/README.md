# İstemci yönlendirmesi ve sayfa geçişi

Dört zorunlu fonksiyonla yönlendirmeyi başlatın. İsteğe bağlı davranışları yapılandırdıktan sonra, ana kapsayıcıya bağlamak ve site içi bağlantıları engellemeye başlamak için `mount(main)` çağırın.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Dört zorunlu fonksiyon

- `routeParse(pathname, hash)` sırasıyla dil, sayfa kimliği, çapa ve standart yolu içeren `[lang, out, hash, canonicalPath?]` dizesini döndürür.
- `pageLoad(lang, out, signal)` sayfa verilerini alır ve `[RT_OK, page_li, side_li?]` döndürür. Sayfa bulunamazsa `[RT_NOT_FOUND, page_li]`, ağ hatası durumunda `[RT_NET_ERR, err]` döndürür.
- `viewLoad(page_li, is_nf, signal)` görünüm modülünü yükler; `is_nf`, 404 sayfası olup olmadığını belirtir.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` görünümü bağlar; gerekirse bu sayfanın kaldırma fonksiyonunu döndürür.

## İsteğe bağlı davranışlar

- `setKeepScroll(['ui/index'])` kaydırma konumunun hatırlanacağı sayfa kimliklerini içeren bir liste belirtir. Sayfadan ayrılırken konum, yol ve sorgu parametrelerine göre kaydedilir; normal bağlantılarla geri dönüldüğünde görünüm bağlandıktan hemen sonra konum geri yüklenir. Çapalı bağlantılarda öncelik hedefe gitmeye verilir, ancak tarayıcının ileri-geri düğmeleriyle dönüldüğünde ayrılırkenki konum korunur.
- `setSkip(prefix_li)` atlanacak yol öneklerini ayarlar. `setHashRoute(true)` çevrimdışı çapa yönlendirmesi için kullanılır. `setCache(false)` ve `setPrefetch(false)` sırasıyla sayfa önbelleğini ve üzerine gelindiğinde ön yükleme özelliğini devre dışı bırakır.
- `setOnStart(fn)` istek öncesinde `fn(url)` çalıştırır; yükleme işlemini durduran bir fonksiyon döndürebilir. `setInitialCleanup(fn)` başlangıç sayfasının kaldırma mantığını sağlar.
- `setOnSwap(fn)` görünüm değiştirilmeden önce `fn(page_li, side_li, route_li, is_nf, signal)` çalıştırır. `setOnDone(fn)` tamamlandıktan sonra `fn(url, canonicalPath, hash, is_nf)` çalıştırır. `setOnError(fn)` `fn(url, err)` alır.

## Sayfa işlemleri

`go(url, force?)` gezinme işlemini başlatır. `curState()` mevcut konumu okur, `cacheClear()` önbelleği temizler. Uygulamadan ayrılırken `unmount()` çağrılarak devam eden istekler durdurulur, dinleyiciler kaldırılır ve mevcut sayfa sonlandırılır.
