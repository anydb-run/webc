# Klavye giriş durumu tespiti ve erişilebilirlik tetikleyicisi

Düzenlenebilir giriş öğelerinin tespiti ile Enter / Space klavye etkinleştirme bağlamaları sağlar; özel düğmeler ve genel kısayollar için kullanılır.

## Erişim noktaları

Özel bir denetimi klavye etkinleştirmesine bağlarken, Enter ve Boşluk tuşlarını bağlamak için `onKeyTap(el, fn)` kullanın; kaldırmak için ise döndürülen bağlama kaldırma işlevini yürütün. Yerel düğmeler zaten klavye etkinleştirme davranışına sahiptir. Sayfa kısayolları için metin girişlerini öncelikle `isEditable(event.target)` ile hariç tutabilirsiniz.

## Kullanım örnekleri

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Dışa aktarılan arayüzler

- `isEditable(el)`：Bir düğümün `INPUT`, `TEXTAREA`, `SELECT` veya düzenlenebilir bir alan olup olmadığını belirler
- `onKeyTap(el, fn)`：Yerel olmayan düğme düğümlerine `Enter` ve `Space` tuşu tetikleyicilerini bağlar ve ayrılma işlevini döndürür

## Liste, ızgara ve sekme sayfaları

- `verticalStep(event)` yukarı ok tuşuna basıldığında `-1`, aşağı ok tuşuna basıldığında ise `1` döndürür.
- `horizontalStep(event, root?)` ok tuşlarını okuma yönüne göre işler. Varsayılan olarak belge yönünü kullanır; bir kapsayıcı aktarıldığında ise kapsayıcının gerçek düzen yönüne göre karar verir.
- Bu iki işlev yalnızca ilgili yön tuşlarının varsayılan davranışını engeller. Diğer tuşlar, IME kompozisyonu sırasında basılan tuşlar ve zaten işlenmiş olaylar için `0` döndürür.
- `cycleIndex(index, delta, size)` listeyi `1` veya `-1` adımla başlangıç ile son arasında döngüsel olarak değiştirir. Seçim yapılmamışsa ilk veya son öğeden başlar; boş liste için `-1` döndürür.
