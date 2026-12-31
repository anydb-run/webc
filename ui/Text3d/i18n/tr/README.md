# Çok Dilli Üç Boyutlu Yazı

Çeviri ve glif etiketleri eş zamanlı olarak kontür çizimi yapılır. Önce alt taslak katmana çapraz tarama uygulanır; daha kısa dolgu yastıkları ile daha yüksek üst katmandaki boş iskelet yukarı kaldırılır, ardından katı renk alttan üste doğru enjekte edilir. Birleştirme sırasında alt taslak soluklaşır, çapraz tarama yalnızca taslak vuruşlarının iç kısmında görünür, glif boşlukları şeffaf kalır. Tarayıcı yazı tipi, ligatür ve satır sonu kirleme işlemlerini yönetir; çok satırlı metinlerde yükseltme yüksekliği glifin fiili üst kenarıyla sınırlandırılır.

[3B yazı logosu](../../../Word3d/i18n/zh/README.md) yanına yalnızca metin içeren bir `.Brief` koymanız yeterlidir. Tek başına kullanıldığında cihazı, [yazı logosu parametrelerini](../../../wgpu/draft/letter.js) ve kare döngüsünü ana makine sağlar.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Başlatma öncesi, harf gradyanının üç rengini ve yan duvar rengini `pose` alanına yazın. Her karede parametreleri güncelleyip `draw(progress, force)` çağırın; yazı ilerlemesi 0 ile 1 aralığındadır. Boyut, yazı tipi ve çeviri değişiklikleri konakı yeniden yerleştimelemek için uyandırır.
- Tuval gönderildikten sonra orijinal metin düğümü devralınır; ikinci bir metin katmanı gerekmez. Konak görünmez olduğunda veya dinamik etkiler azaltıldığında `hide()` çağırın; kaldırma sırasında `dispose()` çağırın. Boş metin, çok düğümlü içerik ve tuval oluşturulamayan ortamlar orijinal yerleştimelemeye düşer.
- [Çince harf darbeleri](../../js/han.js) yalnızca görünürlük sırasını kontrol eder. Her on altılı rakam çifti sırasıyla yatay ve dikey koordinatı belirtir; boşluk kalemin kaldırıldığını ifade eder. Yapılandırılmamış karakterler okuma sırasına göre glif boyunca açılır; ligatürler ve birleşik işaretler tüm satır yerleştimelemesini korur.
