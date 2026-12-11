# Yangilanmasdan SSG sahifalarining yumshoq o‘tishi va alohida oram hayot sikli

`ui/link` hamda Fetch + DOMParser asosidagi progressiv kuchaytirilgan PJAX dvigateli (faqat veb-versiya uchun): bir xil manbaldagi maqsadli HTML-ni avtomatik yuklaydi, bosh qism uslublarini va zarur modul skriptlarini sinxronlashtiradi, eski sahifa alohida o‘ramini bekor qilib yangi sahifa alohida o‘ramini ulaydi.

## Ishlatish misoli

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksport qilinadigan interfeyslar va konfiguratsiya doimiy qiymatlari

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` ko‘rinishidagi konfiguratsiyani o‘tkazadi (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) va `[go, unmount]` qaytaradi
- `pjaxHook(key, mountFn)`: bir nechta kirish nuqtasiga ega Bundle‘lar o‘rtasida sahifa alohida o‘ramini ulash qaytaruvchi funksiyasini `mountFn(main, url, path, hash) => unmount` idempotent tarzda ro‘yxatga oladi
- `pjaxGo(url)`: sayt ichidagi yangilanmasdan o‘tishni dasturiy tarzda ishga tushiradi
