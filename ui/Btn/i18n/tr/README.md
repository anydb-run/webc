# Sıvı cam tek tip düğme sistemi

`Lg` tasarım jetonlarına dayalı olarak, birleşik standartlara sahip standart düğmeler, ana eylem düğmeleri, uyarı düğmeleri, dairesel araç düğmeleri ve satır içi simge düğmeleri sunar.

## Kullanım örnekleri

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stil sınıfı açıklamaları

- `.Btn`: Standart cam kapsül düğme; `.Main` (ana mavi), `.Err` (uyarı kırmızısı) ve `.Pill` (yuvarlak sıvı cam hap) değiştiricilerini destekler
- `.BtnC`: `44x44px` dairesel yüzen araç düğmesi; `.Sm` (`28x28px` kompakt küçük yuvarlak düğme) desteği sunar, dahili `.Ico` simge yer tutucusu içerir
- `.BtnP`：`.BtnC` ile aynı cam kapsül tabanlı metin hap buton setini paylaşır (`44px` yükseklik, genişlik otomatik ayarlanır). `.A` mevcut öğeyi belirtir (içe baskı gölge).
- `.BtnIco`: `32x32px` satır içi simge düğmesi (otomatik sıkışma önleme)
