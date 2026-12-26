# Müştəri tərəfi marşrutlaşdırma və səhifələr arasında keçid

Dörd zəruri funksiya ilə marşrutlaşdırmanı ilkinləşdirin. Seçməli davranışları konfiqurasiya etdikdən sonra `mount(main)` funksiyasını çağıraraq əsas konteynerə bağlayın və sayt daxilindəki keçidlərin qarşısını almağa başlayın.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Dörd zəruri funksiya

- `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]` qaytarır; bunlar müvafiq olaraq dili, səhifə identifikatorunu, ankoru və standartlaşdırılmış yolu ifadə edir.
- `pageLoad(lang, out, signal)` səhifə məlumatlarını əldə edir və `[RT_OK, page_li, side_li?]` qaytarır. Səhifə tapılmadıqda `[RT_NOT_FOUND, page_li]`, şəbəkə xətası baş verdikdə isə `[RT_NET_ERR, err]` qaytarır.
- `viewLoad(page_li, is_nf, signal)` görünüş modulunu yükləyir; `is_nf` 404 səhifəsi olub-olmadığını göstərir.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` görünüşü yerləşdirir və cari səhifənin sökülmə funksiyasını qaytara bilər.

## Seçməli davranışlar

- `setKeepScroll(['ui/index'])` səhifə identifikatoruna əsasən yuvarlanma mövqeyinin yadda saxlanılacağı siyahını müəyyənləşdirir. Səhifədən çıxarkən mövqe yol və sorğu parametrlərinə əsasən saxlanılır; adi keçidlərdə geri qayıdanda görünüş yerləşdirilən kimi mövqe bərpa olunur. Ankorlu keçidlərdə əvvəlcə hədəfə keçilir, brauzerin irəli və geri düymələri ilə qayıdanda isə ayrılarkən saxlanılan mövqe bərpa olunur.
- `setSkip(prefix_li)` keçid edilməli yolların prefikslərini təyin edir. `setHashRoute(true)` oflayn ankor marşrutlaşdırması üçün istifadə olunur. `setCache(false)` və `setPrefetch(false)` müvafiq olaraq səhifə önbellek təmizliyini və siçan üstündə qaldıqda əvvəlcədən yükləməni söndürür.
- `setOnStart(fn)` sorğudan əvvəl `fn(url)` funksiyasını icra edir və yükləməni dayandırmaq üçün göstəriş verən funksiya qaytara bilər. `setInitialCleanup(fn)` ilkin səhifənin sökülmə məntiqini təmin edir.
- `setOnSwap(fn)` görünüş əvəzlənməzdən əvvəl `fn(page_li, side_li, route_li, is_nf, signal)` funksiyasını icra edir. `setOnDone(fn)` tamamlandıqdan sonra `fn(url, canonicalPath, hash, is_nf)` funksiyasını icra edir. `setOnError(fn)` isə `fn(url, err)` qəbul edir.

## Səhifə əməliyyatları

`go(url, force?)` naviqasiyanı başladır; `curState()` cari mövqeni oxuyur, `cacheClear()` isə önbelleyi təmizləyir. Tətbiqdən çıxarkən `unmount()` funksiyasını çağıraraq gözlənilən sorğuları dayandırın, dinləmələri silin və cari səhifəni sökün.
