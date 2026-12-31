# Site içi yenilemesiz engelleme ve harici bağlantıları yeni pencerede açma

Tarayıcı tarafı için saf JS tabanlı bağlantı sınıflandırma ve tıklama yakalama aracı. Aynı kaynaklı HTML bağlantıları yönlendirme tarafından devralınır, dış bağlantılar otomatik olarak yeni pencerede açılır (yalnızca web tarafı için geçerlidir).

## Entegrasyon Noktaları

Konteyner içinde birden fazla dinamik bağlantı varsa `linkBind(root, onNav)` yalnızca bir kez bağlanır. `onNav`, hedef adresi, aynı sayfa olup olmadığını, çapraz işareti ve orijinal bağlantıyı alır. Zaten [yönlendirme](https://webc.site/zh/ui/router) tarafından devralınan sayfaların tekrar bağlanmasına gerek yoktur. Konteyner kaldırıldığında döndürülen ayrıştırma fonksiyonu çalıştırılır.

## Kullanım örnekleri

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Dışa aktarım arayüzleri

- `selfLink(a, e, skip_li?, local?)`: Aynı kaynaklı HTML bağlantılarının varsayılan yönlendirmesini engeller ve `[url, same_doc, hash]` döndürür (dış bağlantılar için `target="_blank"` ve `rel="noopener noreferrer"` otomatik olarak eklenir ve `null` döndürülür)
- `linkBind(root, onNav, skip_li?, local?)`: Konteyner üzerinde `click` olayını vekilleştirir, geri çağırma imzası `(url, same_doc, hash, link)` şeklindedir, kaldırma fonksiyonu döndürür
- `DEFAULT_SKIP_LI`：Varsayılan olarak atlanan statik kaynak önekleri listesi (`/static/`, `/ls/`, `/font/` vb.)
- `local` varsayılan olarak `false`'tur. Yerel dosya önizlemelerinde `true` değeri geçirildiğinde, aynı protokolden kök yol ve çapraz işaretli bağlantılar yakalanır.
