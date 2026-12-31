# แคนวาสสามมิติและภาพนิ่งสำรอง

โดยค่าเริ่มต้นจะเริ่ม WebGPU ทันที ไม่เรนเดอร์รูปภาพแทน และไม่ตั้งค่าการรอหมดเวลา เฉพาะเมื่อเปิดโหมดลดการเคลื่อนไหว WebGPU ไม่พร้อมใช้งาน การเริ่มต้นหรือการวาดล้มเหลว หรืออุปกรณ์สูญหาย JS จะฝัง `<img class="StageFallback">` แบบไดนามิก และถอดออกอัตโนมัติเมื่อเฟรมแรกฟื้นตัวแล้ว

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`：ที่อยู่ SVG สำรองแบบ static ที่นำเข้ามาผ่าน JS `import` CSS ไม่ใช้ `::before` หรือ `--stage-image` แล้ว

- `poseMake()`: สร้างแอนิเมชัน state ของอินสแตนซ์นี้
- `render(device, canvas, pose)`: คืนค่า `[draw, stop, drop]` แบบ async — เมื่อส่งเฟรมไม่ได้ `draw(force, rect)` จะคืนค่า `false` ส่วน `drop()` ใช้ปล่อย attachment การเรนเดอร์ชั่วคราวในช่วง idle
- `animate(host, pose, frame, hide, connect)`: ผูก driver loop เข้ากับ input และคืนค่า cleanup function — เมื่อ `frame(force, rect, idle)` คืนค่า falsy เฟรมปัจจุบันจะคืนค่า `SKIP` ส่วนเฟรม idle จะคืนค่า `STOP` และ `hide?.()` ใช้ sync reset เมื่อออกจาก viewport, ซ่อนหน้า หรือลด dynamic effect
- `companion`: companion canvas (ไม่บังคับ) เช่น [โลโก้ 3 มิติ](../../../Word3d/i18n/zh/README.md) รับ `(device, host, pose)` และคืนค่า `[sync, release, reset, connect, rest]` (สองรายการสุดท้ายไม่จำเป็นต้องระบุ) — เมื่อ companion canvas ล้มเหลว active canvas ยังคงทำงานต่อไม่ได้รับผลกระทบ
- ตอน mount ครั้งแรก หากมีการเปิด "ลด dynamic effect" อยู่ component จะไม่ request อุปกรณ์ รอจน restore dynamic effect แล้วจึง initialize — เมื่ออุปกรณ์ใช้ไม่ได้, initialize ล้มเหลว, render ผิดปกติ หรืออุปกรณ์หายไป ให้คงภาพ static ไว้ ไม่ retry อัตโนมัติ
- คืนค่า unmount function แบบ idempotent `unmount()` แม้จะ unmount

## โหลดฉากตามความต้องการ

ในมุมมองหน้าแรก ให้ import `lazyStage` จาก `Stage3d/lazy.js` ย้ายการ import ตัววาด กริด และเชดเดอร์ไปไว้ในโมดูลฉาก export โดยปริยายจะเป็นฟังก์ชัน mount ที่รับคอนเทนเนอร์แล้วคืนฟังก์ชัน unmount มุมมองจะ import สไตล์เลย์เอาต์แบบ static ล่วงหน้า。

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

เมื่อเบราว์เซอร์ไม่รองรับ WebGPU หรือผู้ใช้เปิดการลดทอนเอฟเฟกต์แบบไดนามิก ให้แสดงเฉพาะภาพ fallback เท่านั้น เมื่อกลับมาใช้เอฟเฟกต์แบบไดนามิกให้เริ่มโหลดฉาก หากการ import ล้มเหลว ให้คงภาพ fallback ไว้ การ import ที่เสร็จสมบูรณ์หลัง unmount แล้วจะไม่เริ่มแอนิเมชัน。
