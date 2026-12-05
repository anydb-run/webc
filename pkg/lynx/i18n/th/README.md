# @webc.site/lynx

ไลบรารีสะพานเชื่อมหลายภาษาแบบสองเธรดที่ห่อหุ้ม Element PAPI ชั้นล่างของ [Lynx](https://lynxjs.org/) โดยไม่ใช้ React。

ให้โหนดพื้นฐานที่มีลายเซ็นสอดคล้องกับ [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ทำให้โค้ดคอมโพเนนต์ชุดเดียวกันคอมไพล์เป็น `main.lynx.bundle` ได้โดยตรงโดยไม่ต้องใช้เลเยอร์รันไทม์ของเฟรมเวิร์ก。

## การใช้งาน

ตัวอย่างสาธิตจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// ฝังมุมมองตัวนับข้ามแพลตฟอร์มเข้ากับโหนดรากของหน้า Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

เมื่อเธรดหลักและเธรดพื้นหลังเริ่มทำงาน สามารถเชื่อมต่อ `mtsI18nBind`、`btsI18nBind` และ `eventDispatch` ได้แยกกันเพื่อเสร็จสิ้นการเรนเดอร์และการดึงข้อมูลตามความต้องการ：

```js
globalThis.__webcEvent = eventDispatch
```

## อินเทอร์เฟซ

### โหนดและเหตุการณ์พื้นฐาน

จุดเข้าใช้งานเริ่มต้นส่งออกชุดพื้นฐานที่มีลายเซ็นสอดคล้องกับฝั่งเว็บ：

- การสร้างโหนด: `$new`、`$div`、`$b`、`$span`、`$a`（แมปไปยัง `__CreateView` / `__CreateText` / `__CreateElement`）、`$img`（`__CreateImage`）、`$scroll`（`__CreateScrollView`）และ `$root()`
- การอัปเดตโหนด: `$txt(el, text)`（ภายในใช้ `WeakMap` ดูแล `__CreateText` และ `__CreateRawText` แล้วรวมเข้ากับการรีเฟรชไมโครทาสก์）、`$cls`、`$attr`、`$style`、`$add`、`$ins`、`$rm`
- กลไกเหตุการณ์: `$on(el, evt, fn)` ใช้โทเค็นและชุดคอลแบ็กเพื่อมัลติเพล็กซ์ `__AddEvent`（แมป `click` เป็น `tap`）；`eventDispatch(token, evt_data)` ส่งต่อจากจุดเข้าใช้งานส่วนกลางเพื่อกระตุ้นคอลแบ็กที่ลงทะเบียนไว้
- ความเข้ากันได้แบบสำรอง: `$esc()` คืนค่าฟังก์ชันยกเลิกการเชื่อมต่อแบบไม่ทำอะไร เพื่อให้ธุรกิจเรียกใช้ได้โดยไม่มีเงื่อนไข

### วัฏจักรชีวิตหน้าและการรีเฟรช

นำเข้าจาก `@webc.site/lynx/page.js`:

- `pageInit(page)`: บันทึกโหนดรากของหน้า `PAGE` และตัวระบุ `__GetElementUniqueID`
- `renderFlagSet(flag)`: ระบุว่าการเรนเดอร์เฟรมแรกแบบซิงโครนัสหรือไม่ โดยระหว่างนี้จะไม่คิวไมโครทาสก์รีเฟรชเพิ่ม
- `flushSchedule()` / `flushNow()`: รวมการเปลี่ยนแปลงโหนดพื้นฐานหลายครั้งผ่านไมโครทาสก์ แล้วเรียก `__FlushElementTree` หนึ่งครั้ง

### สะพานเชื่อมแพ็กเกจภาษาแบบสองเธรด

นำเข้าจาก `@webc.site/lynx/bridge.js`（ชื่อค่าคงที่ `MSG_I18N_LOAD`、`MSG_I18N_DATA` กำหนดไว้ใน `const.js`）：

- `mtsI18nBind(onMessage, i18nApply)`: รับฟัง `webc:i18n:data` ในเธรดหลัก เมื่อได้รับแพ็กเกจภาษาแล้วเขียนลงในแคชรันไทม์และกระตุ้นการรีเฟรชหน้า
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: รับฟัง `webc:i18n:load` ในเธรดพื้นหลัง ขอแพ็กเกจ JSON กระชับของภาษาที่ตรงกันตาม `lang_map` แล้วส่งกลับเธรดหลัก

### clipWrite

นำเข้าจาก `@webc.site/lynx/clip.js` เขียนเนื้อหาลงคลิปบอร์ดของโฮสต์ผ่าน `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`。

### scrollBind

นำเข้าจาก `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: ตั้งค่าทิศทางการเลื่อนของ `scroll-view` และซ่อนแถบเลื่อนของระบบ รับฟังเหตุการณ์ `scroll` และ `contentsizechanged` เพื่อซิงค์ตำแหน่งและความทึบของแถบเลื่อน คืนค่า `[sync, unmount]`。
