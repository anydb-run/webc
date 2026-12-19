# Hafif sanal katmanlı kaydırma çubuğu kapsayıcısı

Orijinal kaydırma çubuklarını gizleyip hem yatay hem de dikey eksende sürüklenebilir kaydırma halkaları çizer.

## Entegrasyon Anahtar Noktaları

Önce ana kapsayıcıya kaydırılabilir bir yükseklik veya genişlik ayırın, ardından alt içeriği döndürülen `inner` nesnesine bağlayın. İçerik asenkron olarak eklendiğinde, silindiğinde veya gizli durumdan görünür duruma geçtiğinde kaydırma çubuğunu güncellemek için `sync()` çağırın. Kaldırma sırasında önce alt içeriği temizleyin, ardından `unmount()` çağırın.

## Kullanım Örneği

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametreler ve Dönüş Değerleri

- `dom`：Dış sabit yükseklikli veya sabit genişlikli ana düğüm
- `axis`：Kaydırma yönü, `'v'` (dikey) veya `'h'` (yatay)
- `cls` ek stil sınıfı adını belirtir. Açılır menü gibi değişken yükseklikli dikey listeler için `Scroll(container, 'v', 'Fit')` kullanılabilir; kaydırma bileşeninin kök düğümü olan `.Scroll.V.Fit` üzerinde `max-height` ayarlanır. İçerik az olduğunda yükseklik içeriğe göre küçülür, üst sınırı aşıldığında kaydırma çubuğu için otomatik olarak yer açılır.
- `inner, sync, unmount` döndürür: içerik kapsayıcısı, boyutları yeniden hesaplama işlevi ve imha işlevi
- Kaydırma, konumlandırma veya sıfırlama olaylarını izlemeniz gerektiğinde, `scrollView(inner)` adlandırılmış dışa aktarmasını kullanarak gerçek kaydırma düğümünü elde edin.
