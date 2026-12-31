# Şeffaf, yüzen tavan navigasyon çubuğu

Şeffaf ve çerçevesiz, iki yanı yuvalı gezinme çubuğu; altındaki içerikle yatay olarak hizalanmak üzere `Lg` düzen belirteçleri `--w-max` ve `--pad-x`'i paylaşır; kaydırma kapsayıcısıyla birlikte aşağı kaydırıldığında otomatik olarak gizlenmeyi, yukarı kaydırıldığında ise ortaya çıkmayı destekler ve `rx.hook(true)` tabanlı `[onNav, navEmit]`'i dışa aktararak tüm sayfanın `--nav-top` gibi harici durumlarla bağlantılı çalışmasını sağlar.

## Entegrasyon için önemli noktalar

`dom` navigasyon için kullanılır, `scroll_view` ise kaydırmanın gerçekleştiği asıl konteynerdir. Sol ve sağdaki içeriği, geri döndürülen iki düğüm üzerine ayrı ayrı bağlayın. İsteğe bağlı `onState(hidden, floated)`, gizli/görünür ve yüzen durumları alır. Sayfa kaldırıldığında alt bileşenler, harici abonelikler ve navigasyon ayrı ayrı temizlenir.

## Kullanım örneği

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametreler ve Dışa Aktarımlar

- Varsayılan dışa aktarım `Nav(dom, scroll_view, onState)`: sol ve sağ yuvaları ve kaydırmayla görünürlük dinleyicisini bağlar, `[left, right, unmount]` döndürür
- Adlandırılmış dışa aktarımlar `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: mevcut gezinme düğümünü bağlar ve görünürlük durumu bildirimlerini paylaşır
