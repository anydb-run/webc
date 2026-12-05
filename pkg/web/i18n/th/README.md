# @webc.site/web

ไลบรารีพริมิทิฟสำหรับจัดการ DOM ของเบราว์เซอร์โดยตรงแบบเรียบง่ายสุดๆ ไม่มีค่าใช้จ่ายจาก Virtual DOM และการวิเคราะห์เทมเพลตขณะทำงาน

อินเทอร์เฟซทั้งหมดในโหมดการสร้างของ [Lynx](https://lynxjs.org/) สามารถถูกแมปโดยอัตโนมัติไปยังโหนดพื้นฐานที่เทียบเท่ากันของ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ผ่าน [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ได้

## ใช้

ตัวอย่างมาจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ติดตั้งแถบสถานะที่มีฟังก์ชันคัดลอกเมื่อคลิก และคืนค่าฟังก์ชันถอนการติดตั้ง
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## อินเทอร์เฟซ

### การสร้างโหนด

ฟังก์ชันต่อไปนี้จะสร้างองค์ประกอบแท็กที่สอดคล้องกัน และตั้งค่า `className` เมื่อมีการส่ง `cls` ที่ไม่ใช่ค่าว่างเข้ามา:

- `$new(tag, cls)`：สร้างองค์ประกอบตามชื่อแท็กใด ๆ
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：สร้างโหนดตามความหมายที่ใช้บ่อย
- `$scroll(cls)`：สร้างองค์ประกอบคอนเทนเนอร์แบบเลื่อน
- `$root()`：คืนค่า `document.body`

### การดำเนินการกับโหนด

- `$txt(el, text)`：ตั้งค่า `textContent` หากส่ง `null` หรือ `undefined` เข้ามา จะเปลี่ยนเป็นสตริงว่าง
- `$cls(el, cls)`：เขียนทับ `className` ขององค์ประกอบ
- `$attr(el, key, val)`：เขียนค่าแอตทริบิวต์; เมื่อ `val` เป็น `true` จะเขียนแอตทริบิวต์แบบไม่มีค่า เมื่อเป็น `false`, `null` หรือ `undefined` จะลบแอตทริบิวต์ออก
- `$style(el, style_obj)`：รองรับทั้งสตริงสไตล์แบบอินไลน์หรือการรวมอ็อบเจกต์สไตล์โดยตรง
- `$add(parent, ...child_li)`：เพิ่มโหนดลูกแบบกลุ่มที่ท้ายสุด
- `$ins(parent, child, ref)`: แทรกโหนดลูกไว้ก่อนโหนด `ref` (หากไม่ระบุ `ref` จะถูกเพิ่มท้ายสุด)
- `$rm(parent, child)`：ลบโหนดลูกที่ระบุออกจากโหนดแม่

### การติดตามเหตุการณ์

- `$on(el, evt, fn)`：ผูกตัวฟังเหตุการณ์และคืนค่าฟังก์ชันสำหรับยกเลิกการผูก; เพื่อให้ทำงานได้แบบเดียวกันในทุกแพลตฟอร์ม ชื่อเหตุการณ์ `tap` จะถูกแมปเป็น `click` ของเบราว์เซอร์โดยอัตโนมัติ
- `$esc(fn)`：ติดตามการกดปุ่ม `Escape` ในเหตุการณ์ `keyup` บน `document.body` หากโฟกัสปัจจุบันอยู่ภายใน `INPUT` หรือ `TEXTAREA` จะทำการปล่อยโฟกัสก่อน มิฉะนั้นจะเรียกใช้ `fn()` และคืนค่าฟังก์ชันสำหรับยกเลิกการติดตาม

### css และ cssLoad

นำเข้าจาก `@webc.site/web/css.js` เพื่อให้แพ็กเกจอิสระและส่วนประกอบที่นำเข้าผ่าน URL ออนไลน์สามารถติดตั้งและกำจัดสไตล์ที่ซ้ำซ้อนโดยอัตโนมัติ:

- `css(txt, root = document)`：กำจัดข้อมูลซ้ำซ้อนใน `root` ตามเนื้อหาข้อความ โดยจะพยายามแทรกผ่าน `CSSStyleSheet` และ `adoptedStyleSheets` ก่อน หากไม่รองรับจะเปลี่ยนไปเขียนลงในโหนด `<style>` แทน
- `cssLoad(url, doc = document)`: กำจัดค่าซ้ำตาม URL ที่ถูก normalize และเพิ่ม `<link rel="stylesheet">` เข้าใน `document.head`

### clipWrite

นำเข้าจาก `@webc.site/web/clip.js` โดยเรียกใช้ `navigator.clipboard.writeText(text)` ของเบราว์เซอร์เพื่อบันทึกข้อความ。

### scrollBind

จาก `@webc.site/web/scroll.js` นำเข้า:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：ผูกแถบเลื่อนเสมือนแบบลาก (hover-drag) `bar` / สไลเดอร์ `si` เข้ากับ `view` และ `inner` ซิงก์ขนาดอัตโนมัติผ่าน `ResizeObserver` และไมโครทาสก์ คืนค่า control tuple `[sync, unmount]`
