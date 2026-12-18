# Makale İçindekiler Tablosu Navigasyonu

`Menu` ve `scrollSpy` birleşimine dayalı sağda sabit duran içindekiler tablosu bileşeni; makale kapsayıcısından `id` etiketli başlıkları otomatik olarak tarar, kaydırma ile eş zamanlı vurgulama yapar ve SSG statik içindekiler tablosunu doğrudan su basarak oluşturur.

## Kullanım Örnekleri

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR otomatik tarama ve oluşturma
const [setSource, setTitle, unmount] = Toc(aside, 'İçindekiler', spyScan(article_el))

// SSG statik su basma
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametreler ve Dışa Aktarımlar

- Varsayılan olarak `Toc(dom, title, src, scroll_view = window, offset = 110)` dışa aktarılır: `src` sabit olarak `[[id, label, level, el?], ...]` dizisidir, `spyScan` çıktısıyla aynıdır; `[setSource, setTitle, unmount]` döndürür. Konteynerden tarama gerekiyorsa önce `spyScan(container)` çağrılır.
- İsimli dışa aktarım `tocHydrate(root, scroll_view = window, offset = 110)`: Statik olarak oluşturulmuş `.Menu.Toc` düğümünü devralır ve kaydırma vurgulamasını bağlar; kaldırma işlevi döndürür.
