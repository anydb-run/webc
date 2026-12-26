# NavMenu Duyarlı Üst Navigasyon Menüsü

Masaüstüde birbirinden bağımsız cam kapsül gezinme bağlantıları yatay olarak görüntülenir (`Btn` sınıfının `.BtnP` kısmı yeniden kullanılır; sağdaki `.BtnC` ile aynı yükseklikte ve dokudadır; aktif öğe `.A` ise içe gömülü gölgeyle belirtilir). Görüntüleme alanı genişliği `<= 700px` olduğunda otomatik olarak dairesel bir hamburger düğmesine daralır. İlk tıklamada `ui/Side` kenar çekmece gezinmesi yalnızca ihtiyaç anında yüklenir. Buna ek olarak kademeli hidrasyona dayalı statik işlenmiş HTML `<a>` bağlantı listeleri de desteklenir.

## Entegrasyon noktası

`NavMenu(dom, pop_dom?, onPick?)` çağrılarak bileşen bağlanır ve `[init, setActive, unmount]` döndürülür. `init(items, active?)` ile bağlantılar ve aktif sayfa aynı anda ayarlanır; her öğe için yalnızca `[label, href]` yeterlidir. Aktif sayfa olarak bir bağlantı adresi veya 0'dan başlayan bir indeks iletilebilir; belirtilmezse bir önceki seçim korunur. Yalnızca aktif sayfayı değiştirmek için `setActive(key)` kullanılır.

Masaüstü gezinme ve mobil çekmece, isteğe bağlı `onPick(href, index, label)` işleyicisini ortak olarak kullanır; geri dönüş değeri gerektirmez. Geri arama iletildiğinde yönlendirmeyi uygulama yönetir. Statik gezinmede `navMenuHydrate` çağrılarak mevcut bağlantılar bağlanır; kaldırma sırasında döndürülen temizlik işlevi çağrılır.

## Kullanım

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// İstemci tarafı işleme
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Ana Sayfa', '/zh/'],
  ['Belgeler', '/zh/doc/dev'],
  ['Bileşenler', '/zh/ui/']
], '/zh/')

// SSG statik HTML kademeli hidrasyonu (SEO için doğrudan çıkarılan <a> etiketlerini korur)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Özellikler

- Masaüstü `.NavList > .NavLink.BtnP` ile mobil çekmece `.NavDrawer > .NavLink` aynı durumu paylaşır
- Masaüstü bağlantı stilleri tamamen `.BtnP`'den gelir, ek çerçeve yoktur; sol kenar sayfa içeriği `.PageW` ile aynı hizada olup negatif dış boşluk telafisi gerekmez
- SSG ön işlenmiş doğrudan çıktı ve web istemcisi tarafı işlemeyi destekler

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `NavMenu(dom, pop_dom = null, onPick = null)` dışa aktarılır ve `[init, setActive, unmount]` döndürülür. `pop_dom`, mobil çekmecenin bağlanacağı kapsayıcıdır; belirtilmezse menünün kök düğümü kullanılır.
- `init(items, active = önceki seçim)` ile bağlantı listesi ve aktif öğe ayarlanır. Her öğe `[label, href]` biçimindedir; `active` için bir bağlantı adresi veya sıfırdan başlayan bir indeks iletilebilir.
- `setActive(indexOrHref)` ile aktif öğe güncellenir ve mobil çekmece kapatılır. `onPick(href, index, label)`, masaüstünde veya çekmecede tıklama yapıldığında tetiklenir; tetiklenmeden önce aktif öğe güncellenmiş ve yerel yönlendirme engellenmiştir.
- İsimli dışa aktarım `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: Önceden işlenmiş `.NavMenu`'yu devralır; `pop_dom` varsayılan olarak sayfanın kök düğümüdür ve bir kaldırma işlevi döndürür. Düğme veya liste eksikse boş bir işlev döndürülür.
