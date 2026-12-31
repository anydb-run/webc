# Sıvı cam tek tip düğme sistemi

`Lg` tasarım jetonlarına dayalı olarak, birleşik standartlara sahip standart düğmeler, ana eylem düğmeleri, uyarı düğmeleri, dairesel araç düğmeleri ve satır içi simge düğmeleri sunar.

## Erişim Noktaları

Bileşen giriş noktasında `./ui/Btn/_.js` dosyasını içe aktarın. Düğme olayları çağırıcı tarafından bağlanır. İstek gönderilirken `button.disabled = true` olarak ayarlayın, işlem tamamlandıktan sonra iş durumuna göre geri yükleyin. Doğrulama kodu geri sayımı hâlâ devam ederken devre dışı bırakılmış halde tutulmalıdır. Simgeli düğmeler için okunabilir bir etiket sağlanmalıdır.

## Kullanım örnekleri

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stil sınıfı açıklamaları

- `.Btn`: Standart cam kapsül düğme; `.Main` (ana mavi), `.Err` (uyarı kırmızısı) ve `.Pill` (yuvarlak sıvı cam hap) değiştiricilerini destekler
- `.Btn.Add`, metnin önünde metin rengine bağlı olarak değişen bir artı işareti gösterir; imleç üzerine gelindiğinde ve basılı tutulduğunda görünür kalır. `.Main` ve `.LgBtn` ile birlikte kullanılabilir.
- `.Btn.Multiline`: Uzun metinler otomatik satır atlar, düğme içeriğe göre yüksekliği artar; dar ekranlarda yan yana yapılan işlemler için uygundur.
- `.BtnC`: `44x44px` dairesel yüzen araç düğmesi; `.Sm` (`28x28px` kompakt küçük yuvarlak düğme) desteği sunar, dahili `.Ico` simge yer tutucusu içerir
- `.BtnP`：`.BtnC` ile aynı cam kapsül tabanlı metin hap buton setini paylaşır (`44px` yükseklik, genişlik otomatik ayarlanır). `.A` mevcut öğeyi belirtir (içe baskı gölge).
- `.BtnIco`: `32x32px` satır içi simge düğmesi (otomatik sıkışma önleme)
