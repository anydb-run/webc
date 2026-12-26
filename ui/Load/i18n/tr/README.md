# Saf CSS yükleme animasyonu

Yalnızca `Load` bileşenini eklemek döngüsel yükleme animasyonunun görüntülenmesi için yeterlidir. Sayfada `Lg` zaten dahil edilmişse onun renk şeması ve cam arka planı devralınır; ayrıca `--c-load` ile döngünün rengi ayarlanabilir. Bileşen, dinamik efektleri azaltan sistem ayarlarına otomatik uyum sağlar ve JS çalışma zamanı gerektirmez.

## Entegrasyon noktaları

`Load` düğümünü bekleyen alana yerleştirin; istek başladığında kapsayıcının `aria-busy` durumunu belirleyin, bittikten sonra göstergesini kaldırıp durumu eski haline getirin. Düğme içinde `Load Sm` kullanın ve aynı anda yerel `disabled` durumunu ayarlayın; ne zaman geri alınacağı çağırıcı tarafından kontrol edilir.

## Kullanım örneği

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stil sınıfı açıklamaları

- `.Load`: Varsayılan `24x24px` halka biçimli yükleme göstergesi
- `.Load.Sm`: Kompakt `16x16px` satır içi veya düğme boyutunda gösterge
- `.Load.Big`: `36x36px` dikkat çekici yükleme göstergesi
- `.LoadBox`, yükleme animasyonunu içerik alanının ortasında görüntüler ve varsayılan minimum yüksekliği `120px`'tir.
- `.LoadBox.LoadFloat`, yükleme animasyonunu görünür alanın ortasında görüntüler; açılır pencere kodu henüz indirilmediğinde ya da sayfada henüz bir açılır pencere kapsayıcısı bulunmadığı aşamalar için uygundur. Tıklamaları engellemez.
