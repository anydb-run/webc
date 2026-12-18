# Etiketlere Göre Kartları Filtrelemek İçin Açılır Liste Seçici

Sunucudan doğrudan döndürülen `.TagFilter` açılır listesini (`ui/Select` DOM yapısı) etkileşimli bir `Select` olarak hydration eder. Bir etiket seçildiğinde scope içindeki eşleşmeyen `.TlCard` öğeleri ve görünür kartı bulunmayan `.TlYear` öğeleri gizlenir.

## Kullanım Örneği

```js
// Sayfadan doğrudan döndürülen veya kopyalanan scope içinde .TagFilter ve .TlCard[data-tag] bulunur
const un = tagFilter(scope)
```

## Kurallar

- Seçenek düğümleri `.Opt[data-val]` şeklindedir; boş `data-val` tümünü ifade eder. `.OptTxt` etiket adını, isteğe bağlı `.OptMeta` ise gönderi sayısını belirtir.
- Kartlar `.TlCard[data-tag]` formatındadır ve aralarında boşluk bulunan etiket slug'larını içerir.
- Ayrılma (unmount) fonksiyonu döndürülür; kopyalanan çekmece içeriği için fonksiyon tekrar çağrılabilir ve her biri bağımsız olarak filtreleme yapar.
