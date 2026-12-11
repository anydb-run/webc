# ไลบรารีไพรมิทีฟ Web DOM แบบเนทีฟที่มินิมอล

ชุดเครื่องมือสำหรับการจัดการ DOM แบบเนทีฟของเบราว์เซอร์ การผูกอีเวนต์ และการล้างข้อมูลแบบ idempotent โดยไม่มีดีเพนเดนซีจากบุคคลที่สาม แทนที่โค้ดบอยเลอร์เพลตที่เขียนด้วยมือ และรองรับการทดสอบ DOM แบบ headless。

## ตัวอย่างการใช้งาน

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ตกลง')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## อินเทอร์เฟซที่ส่งออก

- การสร้างโหนด：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（ตั้งค่า `type="button"` โดยอัตโนมัติ）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- การอ่านเขียนโหนด：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- การจัดการโครงสร้างต้นไม้：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- เหตุการณ์และการล้างข้อมูล：`$on(el, evt, fn, opt)`（รองรับการแมป `tap -> click` และการดักฟังการเลื่อนแบบพาสซีฟ）、`$hub(target, evt, fn)`（อิงจาก `WeakMap + Set` แชร์ตัวดักฟังเนทีฟตัวเดียวตามเหตุการณ์ของเป้าหมาย และยกเลิกการผูกโดยอัตโนมัติเมื่อจำนวนลดลงเป็นศูนย์）、`$esc(fn)`、`un = $un(un_li, onDone)`
