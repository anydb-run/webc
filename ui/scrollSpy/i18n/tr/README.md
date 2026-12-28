# Kaydırma çapraz bağlantı vurgulama takibi

Hafif, saf JS tabanlı bir kaydırma dinleyicisi; görünüm alanı veya kaydırma konteyneri içinde o an okunan başlığın dizinini gerçek zamanlı olarak hesaplayarak yan menüdeki dizinin otomatik olarak vurgulanmasını sağlar; ayrıca `spyScan` adlı otomatik başlık tarama aracını da sunar.

## Entegrasyonun Temel Noktaları

Okuma sırasına göre dizilmiş başlık düğümlerini ve `onActive(index, el)` fonksiyonunu iletin. Bağlama sırasında mevcut öğeyle anında senkronize edilir; sonrasında yalnızca etkin öğe değiştiğinde geri çağırma yapılır. Gövde yeniden oluşturulduktan sonra önce eski dinleyiciler kaldırılır, ardından yeni başlık listesiyle yeniden bağlama yapılır.

## Kullanım örnekleri

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` fonksiyonu dışa aktarılır: `target_li` sabit olarak bir eleman dizisidir, `scroll_view` kaydırma olayını dinler ve hedeflenen elemanın indeksi değiştiğinde `onActive(idx, el)` geri çağırma fonksiyonunu tetikler; ayrıca `unmount()` temizleme fonksiyonunu döndürür.
- Adlandırılmış dışa aktarım `spyScan(container, sel = 'h2[id], h3[id]')`: Konteyner içinde `id` özniteliğine sahip başlık öğelerini tarar ve `[[id, text, level, el], ...]` formatında bir dizi döndürür
