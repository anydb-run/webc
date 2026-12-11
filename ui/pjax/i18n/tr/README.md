# Sıfır yenilemeli SSG sayfası yumuşak geçişi ve ada yaşam döngüsü

`ui/link` ile Fetch + DOMParser tabanlı, kademeli olarak geliştirilebilen PJAX motoru (yalnızca Web tarafı için geçerlidir): aynı kökenden hedef HTML'i otomatik olarak çeker, başlık stillerini ve isteğe bağlı modül betiklerini senkronize eder, eski sayfa adasını kaldırır ve yeni sayfa adasını bağlar.

## Kullanım örnekleri

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Dışa aktarılan arayüzler ve yapılandırma sabitleri

- `pjaxInit(conf_li)`：`[[PJAX_XXX, val], ...]` formatında yapılandırma aktarır (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` döndürür
- `pjaxHook(key, mountFn)`：Birden çok giriş Bundle'ı arasında sayfa adası bağlama geri çağırma fonksiyonu `mountFn(main, url, path, hash) => unmount`'u idempotent bir şekilde kaydeder
- `pjaxGo(url)`：Site içi yenilemesiz geçişi programatik olarak tetikler
