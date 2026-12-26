# WebGPU Runtime Primitive เบายก

Primitive ของ WebGPU runtime แบบเบาสำหรับสินทรัพย์ 3D บน WebC โมดูล JS ล้วน ไม่มีการจัดรูปแบบหรือเดโม รองรับ import ตามไฟล์โดยตรงและ tree-shaking โครงสร้างแบ่งตามความรับผิดชอบเป็น 3 ชั้น: รันไทม์หลักของชั้นราก, `geo/` เรขาคณิตและเส้นทาง, `draft/` การวางแบบ โทนสี และชิ้นส่วนเชดเดอร์

## รันไทม์หลัก (ชั้นราก)

- `_.js`: export `mount(host, init)` (จัดการ adapter, device, device loss, async keep-alive, safety net ของ `onLeave` และการ unmount แบบ idempotent) และ `observe(host, onState)` (รับฟัง viewport visibility, page hidden, zoom และ reduced motion effects แบบรวมศูนย์)
- `scope.js`: export resource scope factory แบบ LIFO คืนค่า `[own, slot, dispose, guard]` จัดการ rollback เมื่อ async init ล้มเหลว, replace/release ของ mutable single-resource slot และการทำลาย resource ใหม่ทันทีหลัง unload แบบรวมศูนย์
- `loop.js`: export driver loop และค่าคงที่ `READY`, `SKIP`, `STOP`, `NEXT` จัดการ `requestAnimationFrame`, การปลุกจาก sleep timer, การพักเมื่อ reduced motion (ปิดได้ชัดเจนผ่าน `pause_reduced`) และการสลับสถานะพร้อมใช้งาน แบบรวมศูนย์
- `point.js`: export `pointHost`, `pointDoc`, `ndcOf` และ `pointNdc` ใช้ `dom/point.js` เป็นฐาน เพื่อ reuse global pointer events รวมการอ่าน layout เหลือครั้งเดียวต่อเฟรม และจัดการ blur, leave และการ reset เมื่อ viewport เปลี่ยน แบบรวมศูนย์
- `gpu.js`: export `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (ทำลาย texture อัตโนมัติเมื่อ upload ล้มเหลว), `canvasRelease` (คืนค่า canvas 2D ชั่วคราวเป็นศูนย์เพื่อให้ WebKit รีไซเคิลทัน), `pixelScale`, `dirtySync`, `canvasSize` และ `contextInit`
- `pipeline.js`: ส่งออก `ADDITIVE`, `solidPipeline` (พามป์ความลึกหลายตัวอย่าง), `flatPipeline` (พามป์ระนาบตัวอย่างเดียวไร้บัฟเฟอร์) และ `quadPipeline` (พามป์พาร์ทิเคิล/เต็มจอสามเหลี่ยมสายพานตัวอย่างเดียว)
- `solid.js`: encapsulate single-index mesh (รวมเป็น `GPUBuffer` เดียว) กับ render pass แบบ multisample ของ single uniform block ภายในใช้ `scope.js` เพื่อรองรับ rollback init และ release แบบ idempotent คืนค่า `[draw, stop, drop]`
- `target.js`: จัดการ color/depth attachment แบบ multisample ที่ reuse ได้ เมื่อเข้าสู่ flat stage หรือขนาดเปลี่ยนจะ release/rebuild อัตโนมัติ หาก allocation ล้มเหลวจะ rollback attachment ที่สร้างแล้วอัตโนมัติ
- การรับฟังรวม `onDetach` และ `onLeave` สำหรับ node offscreen และ page unload ดู `detach.js` ใน [dom](../../../dom/i18n/zh/README.md)

## เรขาคณิตและเส้นทาง (`geo/`)

- `geo/strip.js`: ประกอบ triangle strip ด้วย degenerate triangle เพื่อหลีกเลี่ยงปัญหาที่ Safari จะ discard draw call ทั้งตัวเมื่อพบ index restart ที่ `0xffff`
- `geo/svgPath.js`: export `strokePath`, `tracePath`, `contourSpans` และ `extrudeRibs` สำหรับ reuse การ stroke contour และ extrusion lines ใน 3D wireframe overlay
- `geo/pen.js`: export การโปรเจกต์เส้นทาง stroke order แบบ hex 16×16 และการคำนวณช่วงทับซ้อนของ stroke ข้างเคียง `writingSpan(from, to)`

## การวางแบบและชิ้นส่วนเชดเดอร์ (`draft/`)

- `draft/_.js`: export รวม draft duration ที่ share เช่น `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniscus ripple (`MENISCUS`), sub-pixel hatching (`HATCH`), thin spacer shading (`SPACER`), pen stroke (`PEN`), analysis segment (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) และ narrow seam fade (`SEAM_FADE`)
- `draft/stack.js`: export pure calculation function `stackPress` คำนวณ `[lower, upper, cap, impact]` net spacing และ damped contact impact ในลำดับบนลงล่าง สำหรับ reuse ใน 3D badge และ text press
- `draft/letter.js`: รวม parameter offset ของโลโก้ตัวอักษรและ 3D text (`YAW` ถึง `PALETTE`), `paramsMake()`, `wordTheme()` และ `themeApply()` รวมถึงค่าคงที่ของ wave, focus และ stagger
- `draft/enamel.js`: export shared WGSL snippets สำหรับ glyph face shading, cross-section lines และ elevation ให้ [3D word logo](../../../Word3d/i18n/zh/README.md) และ [3D text](../../../Text3d/i18n/zh/README.md) reuse
- `draft/wgsl.js`: export shared shader snippets `ROTATE` และ `BAND`
- ค่าความคืบหน้าแอนิเมชัน ค่าคงที่เรเดียน และฟังก์ชันติดตาม ดูที่ [ease](../../../ease/i18n/zh/README.md) นำเข้าจาก `../ease/_.js` ตามที่จำเป็น
