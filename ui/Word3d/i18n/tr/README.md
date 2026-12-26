# İkonla senkronize 3B logotip

WebGPU cihazı, işaretçi girişi ve kare döngüsünü ana ikonla paylaşır. Logotip ve kısa açıklama eşzamanlı olarak kalem kalem çizilir; önce iki boyutlu taslak üzerine çapraz çizgiler serilir, taslak yerinde kalırken orta katman yastığı ve daha yüksek konumdaki üst katmanın üç boyutlu çerçevesi boş iskelet olarak yukarı kaldırılır, ardından zamanlama farkıyla yavaşça sıvı enjekte edilir. Katı cisimler yerlerine döndüğünde taslak söner. Herhangi bir satırı üzerine gelinmesi veya dokunulmasıyla iki satırın aynı konumları birlikte dalgalanır, ikon da buna göre eğilir.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Anne konteynerde yalnızca `--hero-aspect` (görüntü çerçevesi en-boy oranı) ayarlanır. Logotip SVG kaynak kodu `?raw` ile JS içinde içe aktarılır, renk paleti ve çizgi kalınlığı `theme` parametresi üzerinden iletilir; `--hero-word` artık kullanılmaz. Başlık ve kısa açıklama yerleşimi için bkz. [Hero](../../../Hero/i18n/zh/README.md).

- SVG glif gereksinimleri: Tüm harfler soldan sağa tek bir yola birleştirilir, glif boşlukları dış kontura sıkıca takip eder, yalnızca mutlak koordinatlar `M/L/H/V/Q/Z` kullanılır ve kapatılır; yatay kapsamlar birbirini örtmez. 0%, %55 ve %100 üç renkli dikey gradyan kullanılır; ilk `<use>` `y` ile sıkışıklık kalınlığını ve yan duvar rengini belirtir, ikincisi glif yüzeyini çizer, renkler altı haneli onaltılık ile ifade edilir.
- Senkronize fonksiyon `track(out, pose)`: [İşaret Parametreleri](../../../wgpu/draft/letter.js) tarafından tanımlanan ofsetleri yazar ve [3B Özet](../../../Text3d/i18n/zh/README.md) ilerlemesini (0'dan 1'e) döndürür.
- [Şekillenme İlerlemesi](../../js/form.js) varsayılan olarak `form(out, t)` fonksiyonunu çağırır; burada `t`, 0'dan 1'e olan genel ilerlemedir. Simge montajını veya sökülmesini takip etmeniz gerektiğinde [Montaj Fonksiyonu](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` ve `assembly(out, time, paper, face, written = 1)` çağrılır. `assembly` fonksiyonu `FORM` döndürür ve bu değer özete doğrudan verilerek eşzamanlı yazma sağlanır; `written`, yazılmanın tamamlanma zamanını belirtir.
- `HATCH` alt taslak eğik çizgi ilerlemesini, `GAP` ve `SPACER` orta katman ayraç boşluğunu ve sıvı enjeksiyonunu, `FRAME` eğik çizgisiz üst katman boş iskelet kalınlığını, `FILL` ana sıvı seviyesini, `LAYER` yüzey ile alt taslak arasındaki mesafeyi kontrol eder. [Projeksiyon Parametreleri](../../js/projection.js) içindeki `CLEARANCE` yalnızca ana başlığın asılı yüksekliğini artırır; birimi harf yüksekliğidir.
- `SWEEP` katlanma yüzeyinin yayılmasını kontrol eder. `PULL`, `DUST` ve `CLOCK`, ikonun yakın tarafındaki kuvvet ve tanecikleri kontrol eder; hareketsiz durumda sıfıra döner.
- Logotip ve üç boyutlu kısa açıklama eşzamanlı başlatılmayı destekler, parametreler istikrar kazanınca gönderimler durdurulur; dinamik efektlerin kapatılması, görünüm alanından çıkılması veya cihazın kaybedilmesi durumunda gizli glifler ve tam kısa açıklama geri yüklenir.
