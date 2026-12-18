# Site içi yenilemesiz engelleme ve harici bağlantıları yeni pencerede açma

Tarayıcı tarafı için saf JS bağlantı sınıflandırma ve tıklama engelleme aracı; aynı kaynak HTML bağlantıları yönlendirme veya PJAX üzerinden yenilemesiz olarak devralınırken, harici bağlantılar otomatik olarak yeni pencerede açılır (yalnızca Web tarafı için geçerlidir).

## Kullanım örnekleri

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Dışa aktarım arayüzleri

- `selfLink(a, e, skip_li)`：Aynı kaynak HTML bağlantılarında varsayılan yönlendirmeyi engeller ve `[url, same_doc, hash]` döndürür (harici bağlantılar için otomatik olarak `target="_blank"` ve `rel="noopener noreferrer"` eklenir ve `null` döndürülür)
- `linkBind(root, onNav, skip_li)`：Konteyner üzerinde `click` olayını vekile gönderir; geri çağırma imzası `(url, same_doc, hash, link)` şeklindedir ve bir kaldırma işlevi döndürür
- `DEFAULT_SKIP_LI`：Varsayılan olarak atlanan statik kaynak önekleri listesi (`/static/`, `/ls/`, `/font/` vb.)
