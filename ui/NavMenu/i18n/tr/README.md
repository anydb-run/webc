# NavMenu Duyarlı Üst Navigasyon Menüsü

Masaüstünde cam kapsül navigasyon bağlantılarını yatay olarak görüntüler (aktif öğe, `.A` sınıfıyla çift çizgili vurgu taşır); ekran genişliği `<= 700px` olduğunda otomatik olarak dairesel hamburger düğmesine daralır, tıklandığında `ui/Side` yan çekmece navigasyonu açılır. Ayrıca kademeli hidrasyonlu statik işlenmiş HTML `<a>` bağlantı listelerini de destekler.

## Kullanım

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// İstemci tarafı işleme
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Ana Sayfa', '/zh/', true],
    ['Dokümantasyon', '/zh/doc/dev', false],
    ['Bileşenler', '/zh/ui/', false]
  ],
  document.body
)

// SSG statik HTML kademeli hidrasyonu (SEO için doğrudan çıkarılan <a> etiketlerini korur)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Özellikler

- Masaüstündeki `.NavList > .NavLink` ile mobil çekmece içindeki `.NavDrawer > .NavLink` aynı durumu paylaşır
- Aktif durum `.A`, cam benzeri bir görünüm ve `3px double` çift kenarlık dokusu kullanır
- SSG ön işlenmiş doğrudan çıktı ve web istemcisi tarafı işlemeyi destekler
