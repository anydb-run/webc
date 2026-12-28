# WebGPU Runtime Primitive เบายก

Primitive ของ WebGPU runtime แบบเบาสำหรับสินทรัพย์ 3D บน WebC โมดูล JS ล้วน ไม่มีการจัดรูปแบบหรือเดโม รองรับ import ตามไฟล์โดยตรงและ tree-shaking โครงสร้างแบ่งตามความรับผิดชอบเป็น 3 ชั้น: รันไทม์หลักของชั้นราก, `geo/` เรขาคณิตและเส้นทาง, `draft/` การวางแบบ โทนสี และชิ้นส่วนเชดเดอร์

## รันไทม์หลัก (ชั้นราก)

- `_.js`: export `mount(host, init)` (จัดการ adapter, device, device loss, async keep-alive, safety net ของ `onLeave` และการ unmount แบบ idempotent) และ `observe(host, onState)` (รับฟัง viewport visibility, page hidden, zoom และ reduced motion effects แบบรวมศูนย์)
- `scope.js`: export resource scope factory แบบ LIFO คืนค่า `[own, slot, dispose, guard]` จัดการ rollback เมื่อ async init ล้มเหลว, replace/release ของ mutable single-resource slot และการทำลาย resource ใหม่ทันทีหลัง unload แบบรวมศูนย์
- `loop.js`: export driver loop และค่าคงที่ `READY`, `SKIP`, `STOP`, `NEXT` จัดการ `requestAnimationFrame`, การปลุกจาก sleep timer, การพักเมื่อ reduced motion (ปิดได้ชัดเจนผ่าน `pause_reduced`) และการสลับสถานะพร้อมใช้งาน แบบรวมศูนย์
- `point.js`: export `pointHost`, `pointDoc`, `ndcOf` และ `pointNdc` ใช้ `dom/point.js` เป็นฐาน เพื่อ reuse global pointer events รวมการอ่าน layout เหลือครั้งเดียวต่อเฟรม และจัดการ blur, leave และการ reset เมื่อ viewport เปลี่ยน แบบรวมศูนย์
- `gpu.js`: ส่งออก `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (เมื่อรับค่าขนาดไบต์จะจัดสรรหน่วยความจำเท่านั้น เมื่อรับข้อมูลจะอัปโหลดข้อมูลไปพร้อมกัน), `frameMake` (แชร์การผูก uniform ช่อง 0 และการส่งข้อมูลครั้งเดียว), `attachMake`, `textureMake` (หากอัปโหลดล้มเหลวจะทำลาย texture โดยอัตโนมัติ), `canvasRelease` (ล้างค่า canvas 2 มิติชั่วคราวเป็นศูนย์เพื่อให้ WebKit ปล่อยหน่วยความจำได้ทันท่วงที), `pixelScale`, `dirtySync`, `canvasSize` และ `contextInit`
- `pipeline.js`: ส่งออก `ADDITIVE`, `solidPipeline` (pipeline วัดความลึกแบบ multiple sampling), `flatPipeline` (pipeline ระนาบแบบ single sampling ที่ไม่มี buffer) และ `quadPipeline` (pipeline สำหรับ particle/triangle strip เต็มหน้าจอแบบ single sampling โดยส่งค่า false สำหรับ output แบบทึบเพื่อปิดการผสมสี)
- `solid.js`: encapsulate single-index mesh (รวมเป็น `GPUBuffer` เดียว) กับ render pass แบบ multisample ของ single uniform block ภายในใช้ `scope.js` เพื่อรองรับ rollback init และ release แบบ idempotent คืนค่า `[draw, stop, drop]`
- `target.js`: สำหรับ canvas 2 มิติล้วนใช้ `flatTarget` โดยไม่จัดสรร depth attachment ส่วน canvas 3 มิติจะจัดการ color และ depth attachment ที่นำกลับมาใช้ใหม่ได้ เมื่อใช้ single sampling จะเขียนลง canvas โดยตรงและจัดสรรเฉพาะ depth attachment เท่านั้น เมื่อเข้าสู่ขั้นตอนระนาบหรือขนาดเปลี่ยน จะ release และสร้างใหม่อัตโนมัติ หากจัดสรรล้มเหลวจะย้อนคืน attachment ที่สร้างไว้แล้วโดยอัตโนมัติ
- การรับฟังรวม `onDetach` และ `onLeave` สำหรับ node offscreen และ page unload ดู `detach.js` ใน [dom](../../../dom/i18n/zh/README.md)

## เรขาคณิตและเส้นทาง (`geo/`)

- `geo/strip.js`: ประกอบ triangle strip ด้วย degenerate triangle เพื่อหลีกเลี่ยงปัญหาที่ Safari จะ discard draw call ทั้งตัวเมื่อพบ index restart ที่ `0xffff`
- `geo/svgPath.js`: export `strokePath`, `tracePath`, `contourSpans` และ `extrudeRibs` สำหรับ reuse การ stroke contour และ extrusion lines ใน 3D wireframe overlay
- `geo/pen.js`: export การโปรเจกต์เส้นทาง stroke order แบบ hex 16×16 และการคำนวณช่วงทับซ้อนของ stroke ข้างเคียง `writingSpan(from, to)`

## การวางแบบและชิ้นส่วนเชดเดอร์ (`draft/`)

- `draft/_.js`: ส่งออกตัวแปรส่วนร่วม ได้แก่ ระยะเวลาการร่างแบบร่วม `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, เส้นโค้ง extrude ร่วม (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), คลื่นผิวน้ำ meniscus (`MENISCUS`), เส้นทแยง sub-pixel (`HATCH`), การขึ้นสีชั้น spacer บาง (`SPACER`), เส้นขอบ pen (`PEN`), ช่วงวิเคราะห์ segment (`SEGMENT`), แกนพิกัดกากบาท (`AXES`), กริดวิศวกรรม (`GRID`), การเติมสีผิวน้ำ (`LIQUID_FILL`), เงาสัมผัส contact shadow (`CONTACT_SHADOW`) และขอบจางแคบแบบแนบสนิท (`SEAM_FADE`)
- `draft/stack.js`: export pure calculation function `stackPress` คำนวณ `[lower, upper, cap, impact]` net spacing และ damped contact impact ในลำดับบนลงล่าง สำหรับ reuse ใน 3D badge และ text press
- `draft/letter.js`: รวม parameter offset ของโลโก้ตัวอักษรและ 3D text (`YAW` ถึง `PALETTE`), `paramsMake()`, `wordTheme()` และ `themeApply()` รวมถึงค่าคงที่ของ wave, focus และ stagger
- `draft/enamel.js`: export shared WGSL snippets สำหรับ glyph face shading, cross-section lines และ elevation ให้ [3D word logo](../../../Word3d/i18n/zh/README.md) และ [3D text](../../../Text3d/i18n/zh/README.md) reuse
- `draft/wgsl.js`: export shared shader snippets `ROTATE` และ `BAND`
- ค่าความคืบหน้าแอนิเมชัน ค่าคงที่เรเดียน และฟังก์ชันติดตาม ดูที่ [ease](../../../ease/i18n/zh/README.md) นำเข้าจาก `../ease/_.js` ตามที่จำเป็น
