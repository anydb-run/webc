# Sayaç Rozetleri ve Durum Pili Stilleri

Saf stil yarı saydam cam mikro hap rozeti (`.Badge`); açık tonlu zemin, ince kontur ve üstte mikro parlaklık taşır, varsayılan olarak `11px` sabit genişlikli rakam dizgisi kullanır ve Normal, Ana Renk, Başarı, Uyarı ile Hata olmak üzere beş dahili semantik varyant içerir.

## Entegrasyon temel noktaları

Stilleri içe aktardıktan sonra `Badge` bileşenini sayaç düğümüne eklemeniz yeterlidir. Miktarı güncellerken metni doğrudan değiştirin, durumu değiştirirken `Ok`, `Err` gibi sınıfları değiştirin; başlatma veya abonelik gerekmez. Durumu renkle ifade ederken metinsel açıklamayı da koruyun.

## Kullanım Örnekleri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stil Sınıfı Açıklamaları

- `.Badge`: Temel cam sayaç hapı (`20px` yükseklik, `11px` yazı boyutu), `tabular-nums` sabit genişlikli rakamlar etkin
- `.Badge.Main`: Ana renk açık tonlu zemin ve konturlu etiket
- `.Badge.Ok`: Yeşil açık tonlu zemin ve konturlu etiket
- `.Badge.Warn`: Amber açık tonlu zemin ve konturlu etiket
- `.Badge.Err`: Kırmızı açık tonlu zemin ve konturlu etiket
