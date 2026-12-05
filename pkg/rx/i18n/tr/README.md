# @webc.site/rx

Fonksiyonel bileşenler için tasarlanmış, sınıf örnekleri yerine dizi döndüren hafif bir reaktif ilkel kütüphanesi.

Değişken durum kapsayıcısı `val`, çok kaynaklı türetilmiş değer `calc` ve yan etki bağlaması `bind` sağlar; tamamı yalnızca 30 satırda ve harici bağımlılık olmadan.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) dosyasından alınmıştır:

```js
import { bind, calc, val } from '@webc.site/rx'

// Duyarlı değerler [okuma işlevi, yazma işlevi, abonelik işlevi] ve türetilmiş hesaplama değerleri oluşturun
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Kaynak durumunu güncelle, türetilmiş yeniden hesaplamaları ve bağlama geri çağırmalarını otomatik olarak tetikle
countSet(3)

// Yan etkilerle ilişkili bağlamaları ve türetilmiş dinleyicileri temizle
unBind()
stopCalc()
```

## Arayüz

### val

`val(init)` bir durum kapsayıcısı oluşturur ve `[get, set, sub]` üçlüsünü döndürür:

- `get()`：Mevcut durum değerini okur
- `set(next)`：`Object.is` ile karşılaştırarak yinelenenleri engeller; değer değiştiğinde tüm abone edinenleri bilgilendirir ve yeni değeri döndürür
- `sub(fn)` fonksiyonu, `fn(cur)` değişiklik geri çağırma işlevini kaydeder ve abonelikten çıkma işlevi olan `() => boolean` değerini döndürür.

### calc

`calc(dep_li, fn)` Bağımlılık kaynağı dizisine dayalı olarak salt okunur reaktif bir değer türetir ve `[get, stop, sub]` üçlüsünü döndürür:

- `dep_li`：Bağımlılık durumu listesi, her öğe `[get, ..., sub]` formatında reaktif bir kaynaktır
- `fn(...values)`: Her bir bağımlılığın mevcut değerini alıp türetilmiş sonuçları hesaplayan saf bir fonksiyon
- `stop()`：Tüm üst akış bağımlılıklarına olan abonelikleri tek seferde iptal eder; bileşen kaldırılırken çağrılabilir

### bind

`bind(src, fn)` anında mevcut değerle `fn(src[0]())` fonksiyonunu bir kez çağırır, ardından sonraki değişiklikleri izlemeye başlar.

Abonelik iptal fonksiyonunu döndürür; bileşenin `unmount()` temizleme süreciyle doğrudan birleştirilebilir.
