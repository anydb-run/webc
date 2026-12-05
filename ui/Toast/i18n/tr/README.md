# Yığılan Hafif Mesaj Bildirim Çubuğu (Normal ve Hata Durumu Desteği)

Ekranın sağ üst köşesinde yığılan şekilde, manuel kapatılabilir veya otomatik kaybolabilen mesaj bildirim çubuklarını görüntüler; Web ve Lynx ile uyumludur.

## Kullanım Örneği

```js
import { toast, toastErr } from './Toast/_.js'

toast('Değişiklikler kaydedildi', 3)
toastErr('Ağ isteği başarısız oldu')
```

## Parametreler ve Dışa Aktarım

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Bildirim çubuğunu görüntüler ve `close()` kapatma fonksiyonunu döndürür; `timeout_s = 0` ise otomatik olarak kapatılmaz
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Kırmızı hata stilli bildirim çubuğunu görüntüler
- Varsayılan dışa aktarım `toast` ile aynıdır
