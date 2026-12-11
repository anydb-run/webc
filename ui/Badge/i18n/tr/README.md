# Sayaç Rozetleri ve Durum Pili Stilleri

Saf stilli, minimalist pill rozet (`.Badge`), varsayılan olarak sabit genişlikli rakam yerleşimi; dahili standart, ana renk, başarılı ve uyarı anlamsal varyantları içerir.

## Kullanım Örnekleri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stil Sınıfı Açıklamaları

- `.Badge`: Temel gri renkli, yuvarlak köşeli sayım pili; `tabular-nums` sabit genişlikli rakamlar etkinleştirilir
- `.Badge.Main`: Ana mavi renkli, hafif şeffaf durum etiketi
- `.Badge.Ok`: Yeşil renkli, hafif şeffaf olumlu etiket
- `.Badge.Err`: Kırmızı renkli, hafif şeffaf uyarı etiketi
