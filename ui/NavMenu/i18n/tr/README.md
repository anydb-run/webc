# NavMenu Duyarlı Üst Navigasyon Menüsü

Masaüstünde birbirinden bağımsız cam kapsül navigasyon bağlantıları yatay olarak sergilenir (`Btn`'nin `.BtnP` öğesi yeniden kullanılır; sağdaki `.BtnC` ile aynı yükseklik ve dokuya sahiptir, aktif öğe `.A` içe gölge ile işaretlenir); görünüm alanı genişliği `<= 700px` olduğunda otomatik olarak yuvarlak hamburger düğmesine katlanır, tıklanınca `ui/Side` yan çekmece navigasyonu açılır ve aynı zamanda aşamalı hidrasyon ile statik render edilmiş HTML `<a>` bağlantı listesini destekler.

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

- Masaüstü `.NavList > .NavLink.BtnP` ile mobil çekmece `.NavDrawer > .NavLink` aynı durumu paylaşır
- Masaüstü bağlantı stilleri tamamen `.BtnP`'den gelir, ek çerçeve yoktur; sol kenar sayfa içeriği `.PageW` ile aynı hizada olup negatif dış boşluk telafisi gerekmez
- SSG ön işlenmiş doğrudan çıktı ve web istemcisi tarafı işlemeyi destekler
