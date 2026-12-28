# Yıl bazlı tarih kartı zaman çizelgesi navigasyonu

Blog yazısı listeleri ve sürüm günlükleri için yıl bazında gruplanmış tarih kartı listesi; masaüstünde sabitlenmiş yan çubuk olarak görüntülenir, dar ekranlarda (`<= 860px`) sayfa genişliğinde normal bir listeye düşer, CSR işleme ve SSG statik hidrasyonu destekler.

## Erişim Noktaları

Zaman çizelgesi veri kaynağı olarak gruplanmış listeyi kullanır. `onPick(href, name)` iletilirse yönlendirmeyi uygulama ele alır. `init(title, group_li)` başlığı, yıl gruplarını ve toplam sayıyı eşzamanlı olarak günceller. `setActive(indexOrHref)` yalnızca geçerli öğeyi günceller. Statik sayfaların etiket filtrelemesini devralması için yalnızca `timelineHydrate(root)` çağırması yeterlidir.

## Kullanım örneği

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Motor Sürümü', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Aşamalı hidrasyonlu statik DOM (etiket açılır menü filtrelemesini bağlar)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametreler ve dışa aktarımlar

- `Timeline(dom, onPick = null, extraRender = null)` bir `[init, setActive, unmount]` döndürür.
- `init(title, group_li)` başlığı, grupları ve sayıyı günceller. Her grup `[Yıl, Yazı Listesi]` biçimindedir; her yazı `[Başlık, Tarih, Bağlantı, Seçili mi, ISO Tarihi]` biçimindedir. Bağlantı varsayılan olarak boş dizedir, seçili durumu varsayılan olarak yanlıştır; ISO tarihi atlandığında görüntülenen tarih metni kullanılır.
- `setActive(indexOrHref)` geçerli öğeyi sıfırdan başlayan indekse veya bağlantı adresine göre günceller. `onPick(href, name)` iletilirse karta tıklandığında yerel yönlendirme engellenir ve geri çağrılır; geri çağırma döndükten sonra gezinmeye uygulama karar verir.
- `extraRender(act)` ilk bağlanma sırasında işlem alanı düğümünü alır; düğme veya bileşen ekleyebilir ve temizleme işlevi döndürür.
- Adlandırılmış dışa aktarım `timelineHydrate(root)`: SSR ile doğrudan çıkarılan `.TagFilter` açılır menüsünü `ui/TagFilter` olarak hidratlar, kartların `data-tag` değerine göre eşleşmeyen kartları ve boş yılları gizler, kaldırma işlevi döndürür.
