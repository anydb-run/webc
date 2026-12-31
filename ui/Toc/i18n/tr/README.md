# Makale İçindekiler Tablosu Navigasyonu

`Menu` ve `scrollSpy` birleşimine dayalı sağda sabit duran içindekiler tablosu bileşeni; makale kapsayıcısından `id` etiketli başlıkları otomatik olarak tarar, kaydırma ile eş zamanlı vurgulama yapar ve SSG statik içindekiler tablosunu doğrudan su basarak oluşturur.

## Erişim Noktaları

Önce gövdeyi bağlayın, ardından `spyScan(article)` sonucunu içindekiler dizinine iletin. Makale değiştirildikten sonra `init(title, src)` çağırın; bileşen eski kaydırma dinleyicisini değiştirir. Özel bir kaydırma kapsayıcısı kullanıyorsanız aynı kapsayıcıyı dizine iletin. Kaldırırken `unmount()` çağırın.

## Kullanım Örnekleri

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR otomatik tarama ve oluşturma
const [init, unmount] = Toc(aside)
init('İçindekiler', spyScan(article_el))

// SSG statik su basma
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametreler ve Dışa Aktarımlar

- `Toc(dom, scroll_view = window, offset = 110)` `[init, unmount]` döndürür.
- `init(title, src)` başlığı ve dizini eşzamanlı olarak günceller. `src`, `spyScan` çıktısıyla tutarlı bir `[[id, label, level, el?], ...]` dizisidir.
- İsimli dışa aktarım `tocHydrate(root, scroll_view = window, offset = 110)`: Statik olarak oluşturulmuş `.Menu.Toc` düğümünü devralır ve kaydırma vurgulamasını bağlar; kaldırma işlevi döndürür.
