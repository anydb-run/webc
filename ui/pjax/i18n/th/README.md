# การสลับหน้าแบบ Soft Jump สำหรับ SSG โดยไม่รีเฟรชและวงจรชีวิตของ Island

เอนจิน PJAX แบบ Progressive Enhancement ที่ใช้ `ui/link` ร่วมกับ Fetch + DOMParser (ใช้ได้กับฝั่ง Web เท่านั้น): ดึง HTML เป้าหมายจากโดเมนเดียวกันโดยอัตโนมัติ ซิงค์สไตล์ส่วนหัวและสคริปต์โมดูลตามการใช้งาน ถอนหน้า Island เก่าและติดตั้งหน้า Island ใหม่

## ตัวอย่างการใช้งาน

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## อินเทอร์เฟซที่ส่งออกและค่าคงที่การกำหนดค่า

- `pjaxInit(conf_li)`: รับค่ากำหนดในรูปแบบ `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) คืนค่า `[go, unmount]`
- `pjaxHook(key, mountFn)`: ลงทะเบียน callback ติดตั้งหน้า Island แบบ Idempotent ข้ามหลาย Entry Bundle `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: กระตุ้นการสลับหน้าภายในเว็บไซต์แบบไม่รีเฟรชผ่านโปรแกรม
