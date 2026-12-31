# Üç Boyutlu Tuval ve Statik Yedek Görsel

Varsayılan olarak WebGPU doğrudan başlatılır; yer tutucu görsel işlenmez, zaman aşımı beklemesi de yapılmaz. Yalnızca dinamik efektler azaltıldığında, WebGPU kullanılamadığında, başlatma veya çizim başarısız olduğunda ve cihaz kaybolduğunda, JS tarafından `<img class="StageFallback">` dinamik olarak eklenir; ilk kare kurtarıldıktan sonra otomatik olarak kaldırılır.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: JS `import` ile içe aktarılan statik yedek SVG adresi. CSS artık `::before` veya `--stage-image` kullanmaz.

- `poseMake()`: Bu örnek için animasyon durumunu oluşturur.
- `render(device, canvas, pose)`: Asenkron olarak `[draw, stop, drop]` döndürür. Görüntü sunulamadığında `draw(force, rect)` `false` döndürür; `drop()`, hareketsizlik döneminde geçici işleme eklentilerini serbest bırakabilir.
- `animate(host, pose, frame, hide, connect)`: Sürücü döngüsünü ve girdileri bağlayıp temizlik işlevi döndürür. `frame(force, rect, idle)` sahte değer döndürdüğünde bu kare `SKIP`, hareketsiz kare `STOP` döndürülür; `hide?.()`, görünüm alanından ayrılma, sayfa gizleme veya hareket azaltma tercihlerinde eşzamanlı sıfırlama için kullanılır.
- `companion`: İsteğe bağlı eşlikçi tuval (ör. [üç boyutlu logo](../../../Word3d/i18n/zh/README.md)), `(device, host, pose)` alır ve `[sync, release, reset, connect, rest]` döndürür (son iki madde isteğe bağlı). Eşlikçi tuvalda hata oluşması ana tuvalin çalışmasını etkilemez.
- İlk eklemede hareket azaltma tercihi etkinse bileşen cihaz talep etmez; dinamik etkiler normale dönene kadar başlatma ertelenir. Cihaz kullanılamıyorsa, başlatma başarısız olursa, çizim hatası oluşursa veya cihaz kaybolursa statik görsel korunur, otomatik yeniden deneme yapılmaz.
- Tekrarlanabilir kaldırma işlevi `unmount()` döndürür; asenkron başlatma sırasında kaldırma yapılsa bile döngü yeniden başlatılmaz.

## Senaryoyu isteğe bağlı olarak yükle

Ana sayfa görünümünde `Stage3d/lazy.js` içinden `lazyStage`'yi içe aktarın. Çizici, ağ ve gölgelendirici içe aktarmalarını senaryo modülüne taşıyın; kapsayıcıyı alıp kaldırma işlevini döndüren varsayılan dışa aktarım olarak bir bağlama işlevi tanımlayın. Görünüm, statik düzen stillerini önceden içe aktarır.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Tarayıcı WebGPU sunmuyorsa ya da kullanıcı azaltılmış dinamik efektleri etkinleştirmişse yalnızca yedek görsel gösterilir. Dinamik efektler geri yüklendikten sonra senaryo yüklemesi başlar. İçe aktarma başarısız olursa yedek görsel korunur; kaldırma işleminden sonra tamamlanan bir içe aktarma animasyonu başlatmaz.
