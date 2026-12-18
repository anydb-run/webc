# Tavana Yapışan Mat Yan Çubuk Navigasyon Menüsü

Dış gölgesiz, akıcı sıvı cam görünümlü tavan ve yan kenar gezinme paneli; `var(--nav-top, 68px)` aracılığıyla üst gezinme çubuğuyla birlikte akıcı bir şekilde gizlenip gösterilebilir, konumlandırma yapar ve görünür alanın yüksekliğini sınırlar. Dahili başlık ayırma çizgisi, çok seviyeli girinti (`.L3`) ve mevcut durum için sol tarafta mavi bir gösterge çubuğu içerir; CSR dinamik işleme ve SSG kademeli hidratasyonu destekler.

## Kullanım Örneği

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokümantasyon',
  [
    ['Hızlı Başlangıç', '#start', true],
    ['Dizin Yapısı', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Kademeli hidratasyonla statik DOM işleme
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametreler ve Dışa Aktarmalar

- Varsayılan dışa aktarma `Menu(dom, title, item_li, onPick)`: öğeler `[label, href, active, level]` biçimindedir ve `{ setItems, setActive, setTitle, unmount }` döndürür
- İsimli dışa aktarma `menuHydrate(root, onPick)`: Önceden işlenmiş `.Menu` düğümünü doğrudan devralır ve `[setActive, unmount]` döndürür
