# Resmi Web Sitesi Ana Sayfası Üç Boyutlu Logo

Düz kontur tarama, eğik kesit, seramik katmanlı sıvı enjeksiyon renklendirmesi, 3B tel kafes çekme ve ana yüzey sıvı enjeksiyon renklendirmesi; ardından gelen eğik kayarak giriş, sekmeli bekleme ve tıklama ile yeniden oynatma özelliklerine sahip 3B logosunu destekler. [Stage3d](../../../Stage3d/i18n/zh/README.md) ile statik görüntü ve tuval arasında geçiş yapılır; [wgpu](../../../wgpu/i18n/zh/README.md) tabanlı WebGPU renderlama kullanılır. Cihaz kullanılamadığında ya da hareket azaltma etkinleştirildiğinde yerleşik SVG gösterilir.

Konteyner hem `Stage3d` hem de `Logo3d` bildirmeli, tuval ilk alt öğe olarak yerleştirilmeli ve konteyner genişliği stillerle belirlenmelidir. Yedek SVG, JS `import` yoluyla [Stage3d](../../../Stage3d/i18n/zh/README.md) bileşenine aktarılır ve yalnızca dinamik etki azaltılmışsa, WebGPU kullanılamıyorsa veya hata oluşursa bağlanır.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// İsteğe bağlı: üç boyutlu yazı logosunu eşzamanlı sürmek
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` tuval içeren kapsayıcıdır, `companion` isteğe bağlı eşlik eden bileşendir (örneğin [Üç Boyutlu Yazı Logosu](../../../Word3d/i18n/zh/README.md)).
- Logotip eşzamanlı olarak aktarıldığında ana başlık ve tanıtım aynı anda çizilmeye başlar, içi boş referans çizgisi yazımla birlikte uzar. Alt zemin orijinal konumunda eğik çizgilerle kaplanır; ardından daha kısa orta katman ara parçası ile daha yüksek eğiksiz içi boş üst katman iskeleti kaldırılır, kademeli sıvı enjeksiyonu yapılarak alt zemine geri düşülür. İkonu tıklayarak yeniden oynatın. Toplam metin süresi, [Animasyon Zaman Tablosu](../../js/timing.js) içindeki `TITLE_DRAW` ile ayarlanır; ikonun uçuş hızı değişmez.
- Idempotent kaldırma fonksiyonu `unmount()` döndürülür; çağrıldığında döngü durdurulur, işaretçiler ayrılır ve GPU kaynakları serbest bırakılır.
