# Шинэчлэлгүй SSG хуудасны зөөлөн шилжилт ба арлын амьдралын мөчлөг

`ui/link` болон Fetch + DOMParser дээр суурилсан аажим сайжруулалттай PJAX хөдөлгүүр (зөвхөн Web талд): ижил гаралтай зорилтот HTML-ийг автоматаар татаж, толгойн загвар болон шаардлагатай модулийн скриптийг синхрончилж, хуучин хуудсын арлыг унтрааж шинэ арлыг холбоно.

## Хэрэглээний жишээ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Гадагшах интерфейс ба тохиргооны тогтмолууд

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` хэлбэрээр тохиргоо дамжуулна (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` буцаана
- `pjaxHook(key, mountFn)`: олон оролтын Bundle-уудын хооронд хуудсын арлыг холбох `mountFn(main, url, path, hash) => unmount` callback-ийг ижил үр дүнтэйгээр бүртгэнэ
- `pjaxGo(url)`: програм хангамжаар хуудас дотоодын шинэчлэлгүй шилжилтийг үүсгэнэ
