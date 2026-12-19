# Sayaç Rozetleri ve Durum Pili Stilleri

Saf stilli cam mikro hap rozeti (`.Badge`), `.BtnC`/`.BtnP` ile cam yüzeyi (`--bg-ctl`), ince kenarlık ve yumuşak gölgeyi paylaşır; varsayılan eş genişlikli sayısal dizilim, dahili standart, ana renk, başarı ve uyarı anlamsal varyantları içerir.

## Entegrasyon temel noktaları

Stilleri içe aktardıktan sonra `Badge` bileşenini sayaç düğümüne eklemeniz yeterlidir. Miktarı güncellerken metni doğrudan değiştirin, durumu değiştirirken `Ok`, `Err` gibi sınıfları değiştirin; başlatma veya abonelik gerekmez. Durumu renkle ifade ederken metinsel açıklamayı da koruyun.

## Kullanım Örnekleri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stil Sınıfı Açıklamaları

- `.Badge`: Temel cam sayım hapı (`20px` yükseklik), `tabular-nums` eş genişlikli sayıları etkinleştirir
- `.Badge.Main`: Ana renkte konturlu metin etiketi
- `.Badge.Ok`: Yeşil konturlu metin etiketi
- `.Badge.Err`: Kırmızı konturlu metin etiketi
