# Yenilənmədən SSG səhifə yumşaq keçidi və tənha adaların həyat dövrü

`ui/link` və Fetch + DOMParser əsasında qradual gücləndirməli PJAX mühərriki (yalnız veb tərəfi üçün): eyni mənşəli hədəf HTML-i avtomatik çəkir, başlıq üslublarını və tələb olunan modul skriptlərini sinxronlaşdırır, köhnə səhifə tənha adasını söküb yeni səhifə tənha adasını quraşdırır.

## İstifadə nümunələri

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## İxrac olunan interfeyslər və konfiqurasiya sabitləri

- `pjaxInit(conf_li)` — `[[PJAX_XXX, val], ...]` formatında konfiqurasiya ötürür (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), qaytarır `[go, unmount]`
- `pjaxHook(key, mountFn)` — bir neçə giriş Bundle-ı arasında səhifə tənha adası quraşdırma geri çağırması `mountFn(main, url, path, hash) => unmount`-ı idempotent şəkildə qeydiyyatdan keçirir
- `pjaxGo(url)` — saytda yenilənmədən keçidi proqramlı şəkildə tetikləyir
