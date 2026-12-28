# Etiketlere Göre Kartları Filtrelemek İçin Açılır Liste Seçici

Sunucudan doğrudan döndürülen `.TagFilter` açılır listesini (`ui/Select` DOM yapısı) etkileşimli bir `Select` olarak hydration eder. Bir etiket seçildiğinde scope içindeki eşleşmeyen `.TlCard` öğeleri ve görünür kartı bulunmayan `.TlYear` öğeleri gizlenir.

## Erişim noktaları

`tagFilter(scope)` fonksiyonuna hem filtreleme çubuğunu hem de zaman çizelgesi kartlarını içeren kök düğümü geçirin. Filtreleme yalnızca bu kapsayıcıyı etkiler. Ana çubuk ve çekmece her biri bir kez bağlanır; yok edildiğinde kendi temizleme fonksiyonları ayrı ayrı çağrılır. İsteğe bağlı ikinci parametreyle başlangıçta seçili olacak etiket değeri belirtilebilir; belirtilmezse tüm etiketler seçili olur.

## Kullanım Örneği

```js
// Sayfadan doğrudan döndürülen veya kopyalanan scope içinde .TagFilter ve .TlCard[data-tag] bulunur
const un = tagFilter(scope)
```

## Kurallar

- Seçenek düğümleri `.Opt[data-val]` şeklindedir; boş `data-val` tümünü ifade eder. `.OptTxt` etiket adını, isteğe bağlı `.OptMeta` ise gönderi sayısını belirtir.
- Kartlar `.TlCard[data-tag]` formatındadır ve aralarında boşluk bulunan etiket slug'larını içerir.
- Ayrılma (unmount) fonksiyonu döndürülür; kopyalanan çekmece içeriği için fonksiyon tekrar çağrılabilir ve her biri bağımsız olarak filtreleme yapar.
