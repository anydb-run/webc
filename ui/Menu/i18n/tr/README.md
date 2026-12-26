# Tavana Yapışan Mat Yan Çubuk Navigasyon Menüsü

Dış gölgesiz, akıcı sıvı cam görünümlü tavan ve yan kenar gezinme paneli; `var(--nav-top, 68px)` aracılığıyla üst gezinme çubuğuyla birlikte akıcı bir şekilde gizlenip gösterilebilir, konumlandırma yapar ve görünür alanın yüksekliğini sınırlar. Dahili başlık ayırma çizgisi, çok seviyeli girinti (`.L3`) ve mevcut durum için sol tarafta mavi bir gösterge çubuğu içerir; CSR dinamik işleme ve SSG kademeli hidratasyonu destekler.

## Erişim noktaları

`[label, href, active, level]` listesini aktarmak bağlantının yerel davranışını korur. Site içi navigasyon gerekiyorsa `onPick(href, index, label)` aktarın; seçili öğe önce güncellenir. Mevcut statik menüler doğrudan `menuHydrate` ile bağlanabilir. Kaldırma sırasında ilgili temizleme fonksiyonunu çağırın.

## Kullanım Örneği

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Belgeler', [
  ['Hızlı Başlangıç', '#start', true],
  ['Dizin Yapısı', '#tree', false, 3]
])

// Kademeli hidratasyonla statik DOM işleme
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametreler ve Dışa Aktarmalar

- `Menu(dom, onPick = null, cls = '')` yan çubuğu bağlar ve `{ root, init, setActive, unmount }` döndürür. `cls`, kök düğümün sınıf adına eklenir.
- `init(title, item_li)` başlığı ve bağlantı listesini senkron olarak günceller. Her öğe `[label, href, active?, level?]` biçimindedir; `level` 2'den büyükse `.L3` gibi girinti sınıfları kullanılır, belirtilmezse birinci seviye öğe olarak işlenir. Başlık boş dize ise başlık çubuğu gizlenir.
- `setActive(indexOrHref)` sıfırdan başlayan bir indekse veya bağlantı adresine göre mevcut öğeyi günceller ve görünür konuma kaydırır.
- `onPick(href, index, label)` aktarıldığında, bağlantıya tıklanmadan önce mevcut öğe güncellenir, yerel yönlendirme engellenir ve geri çağırma yapılır; geri çağırma tamamlandıktan sonra navigasyona uygulama karar verir.
- Adlandırılmış dışa aktarma `menuHydrate(root, onPick = null)`: Önceden işlenmiş `.Menu` düğümünü doğrudan devralır ve `[setActive, unmount]` döndürür. Düğümde `.MenuList` eksikse boş işlem fonksiyonu döndürür.
