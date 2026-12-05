# Hafif Çift Uçlu Sanal Üst Üste Kaydırma Çubuğu Konteyneri

Yerel kaydırma çubuklarını gizler; dikey ve yatay eksenlerde yüzen sürüklenebilir tutamaçlar çizer. Web ve Lynx `scroll-view` ile uyumludur.

## Kullanım Örneği

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametreler ve Dönüş Değerleri

- `dom`：Dış sabit yükseklikli veya sabit genişlikli ana düğüm
- `axis`：Kaydırma yönü, `'v'` (dikey) veya `'h'` (yatay)
- `cls`：Ek stil sınıf adı
- Dönüş `[inner, unmount, sync]`：İçerik konteyneri, kaldırma fonksiyonu ve boyut yeniden hesaplama fonksiyonu
