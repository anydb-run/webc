# Makale İçindekiler Tablosu Navigasyonu

`Menu` ve `scrollSpy` birleşimine dayalı sağda sabit duran içindekiler tablosu bileşeni; makale kapsayıcısından `id` etiketli başlıkları otomatik olarak tarar, kaydırma ile eş zamanlı vurgulama yapar ve SSG statik içindekiler tablosunu doğrudan su basarak oluşturur.

## Kullanım Örnekleri

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR otomatik tarama ve oluşturma
const [setSource, setTitle, unmount] = Toc(aside, 'İçindekiler', article_el)

// SSG statik su basma
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametreler ve Dışa Aktarımlar

- Varsayılan dışa aktarım `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` bir kapsayıcı öğesini veya `[[label, id, level], ...]` formatını destekler; `[setSource, setTitle, unmount]` döndürür.
- İsimli dışa aktarım `tocHydrate(root, scroll_view = window, offset = 110)`: Statik olarak oluşturulmuş `.Menu.Toc` düğümünü devralır ve kaydırma vurgulamasını bağlar; kaldırma işlevi döndürür.
