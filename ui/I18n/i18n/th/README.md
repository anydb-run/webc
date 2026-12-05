# ปุ่มสลับภาษาและหน้าต่างป๊อปอัปสำหรับเลือกการเลื่อนเสมือน

ผสานรวมรายการภาษาจาก `@i18n.site/lang` เข้ากับ `Box` และ `Scroll` เพื่อมอบประสบการณ์การสลับภาษาแบบไม่รีเฟรชหน้าเว็บ

## ตัวอย่างการใช้งาน

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## คำอธิบายอินเทอร์เฟซ

- ส่งออกโดยค่าเริ่มต้น `I18n(dom, code_li, pop_dom, onPick)`: โหลดปุ่มไอคอนภาษาและคืนค่า `unmount()`
- ส่งออกโดยชื่อ `i18nOpen(pop_dom, code_li, onPick, onClose)`: แสดงหน้าต่างเลือกภาษาทันที
