# กระบวนการพัฒนาคอมโพเนนต์

สถาปัตยกรรมคอมโพเนนต์แบบ reusable สี่ชั้นกับวงจรการพัฒนาแบบปิด。

## 1. การแบ่งชั้นและรีใช้โค้ดสาธารณะ

- ชั้นพริมิทีฟของแพลตฟอร์ม [pkg/](../../pkg/): สำหรับเก็บคอมไพเลอร์ พริมิทีฟของรันไทม์ และเครื่องมือบิลด์ ไม่เขียนธีมการแสดงผลหรือโลจิกทางธุรกิจ
- ชั้นเครื่องมือ JS ล้วน (`ui/<name>/` ใช้ชื่อแบบ camelCase เช่น [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[router](../../ui/router/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)): สำหรับเก็บพฤติกรรมและโลจิกเครื่องมือแบบ JS ล้วนที่นำกลับมาใช้ซ้ำข้ามคอมโพเนนต์ ไม่มี `_.styl` และ `demo/` สามารถเป็นโมดูลระดับหนึ่งที่ใช้กับ `webc add` หรือนำเข้าแบบไฟล์เดียวผ่าน CDN ในเว็บสาธิตจะถูกจัดหมวดหมู่ตามการใช้งาน เช่น「สคริปต์ล้วน」หรือ「การร้องขอและรูททิง」
- ชั้นส่วนประกอบสไตล์พื้นฐาน（คลาส `style` ใช้การตั้งชื่อแบบ PascalCase）: เช่น [Lg](../../ui/Lg/)（โทเคนการออกแบบและวัสดุแบบกระจก）、[Bg](../../ui/Bg/)（พื้นหลังผืนผ้าใบไร้รอยต่อ）、[Btn](../../ui/Btn/)（ระบบปุ่มที่เป็นหนึ่งเดียว）、[Badge](../../ui/Badge/)、[DocGrid](../../ui/DocGrid/)、[Load](../../ui/Load/)；ไฟล์ `_.js` ไม่มีการส่งออก JS ใดๆ ทำเพียงนำเข้า `_.styl` ของตัวเองและส่วนประกอบสไตล์พื้นฐานเพื่อผลข้างเคียงเท่านั้น
- ชั้นคอมโพเนนต์ interactive และเนื้อหา（คลาส `ui`，ตั้งชื่อแบบ PascalCase）：reuse คอมโพเนนต์สไตล์พื้นฐานและโมดูลเครื่องมือ JS ขالص，export pure function mount interface และคืนค่า unmount handle หรือ collection ของ control（เมื่อเป็น multiple handle tuple ให้วาง `unmount` ไว้หลังสุด，4 รายการขึ้นไปคืนค่า named object）
- ชั้น showcase site assembly [site/](../../site/)：เก็บ page configuration [site.nt](../../site/site.nt)、Pug skeleton และ entry script ไว้，general interactions、primitives และ layout ทั้งหมด move ลงไป `ui/` หรือ `pkg/`
- เลย์เอาต์สาธิตที่ใช้ร่วมกัน [ui/_demo/](../../ui/_demo/): ไดเรกทอรีที่ขึ้นต้นด้วย `_` สำหรับให้ `demo/` ของคอมโพเนนต์นำฟังก์ชันสร้างข้อมูลตัวอย่างและสไตล์เลย์เอาต์ที่ใช้ร่วมกันกลับมาใช้ (เช่น `.DemoRow`、`.DemoCol`、`.DemoMsg`) กระบวนการคอมไพล์และเผยแพร่จะข้ามไดเรกทอรีที่ขึ้นต้นด้วยขีดล่างโดยอัตโนมัติ

## 2. Scaffolding และการวางแผนโครงสร้าง

- ก่อนสร้างใหม่ ให้ดูคอมโพเนนต์ที่มีอยู่แล้วใน [ui/](../../ui/) และ [ดัชนีคอมโพเนนต์](./README.md#内置组件) ก่อน，basic capabilities ที่ reusable ได้ควร prioritize การ reuse หรือขยาย。
- รัน command เพื่อ generate skeleton ของディレクトรี，ชื่อกอมโพเนนต์ใช้ PascalCase（PascalCase）：

```sh
bun new Alert
```

- convention ของโครงสร้างディレクトรี：
  - `ui/<Comp>/_.js`：entry หลักของคอมโพเนนต์
  - `ui/<Comp>/_.styl`：สไตล์ของคอมโพเนนต์
  - `ui/<Comp>/demo/`：preview entry แบบ standalone และ demo entries ใน `demo/i18n/zh/_.nt`（`dl`/`pub` และ `add` จะ ignore ให้อัตโนมัติ）
  - `ui/<Comp>/i18n/zh/_.nt`：รายการภาษาจีนของคอมโพเนนต์（เก็บเฉพาะข้อความที่ตัวคอมโพเนนต์ใช้จริงเท่านั้น）
  - `ui/<Comp>/i18n/zh/README.md`：เอกสารอธิบายภาษาจีนของคอมโพเนนต์
  - `ui/<Comp>/svg/`：ไอคอน SVG ที่คอมโพเนนต์ใช้เอง（สร้างตามความจำเป็น）

## 3. เขียน logic ของคอมโพเนนต์（`ui/<Comp>/_.js`）

- ก่อนพัฒนา อ่าน [JS code convention](../../skill/js.md)（pure functions ไม่ใช้ `class`、arrow functions、รวม `const` declarations、ตัวแปร list สิ้นสุดด้วย `_li`、comment เป็นภาษาอังกฤษ）。
- โหนด การค้นหา และการล้างข้อมูลทั้งหมด นำเข้า primitive จาก [dom](../../ui/dom/)（`../dom/_.js`）:
  - container และ tag：`$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - การดำเนินการและการค้นหา: `$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - เหตุการณ์และการถอนการติดตั้ง: `$on`、`$esc`、`$root`、`$un`（รวมฟังก์ชันการถอนการติดตั้งหลายตัวและรับประกันการทำความสะอาดแบบอิดีโพเทนต์）、`$unPush`（รวบรวมเฉพาะตัวจัดการการถอนการติดตั้งแบบฟังก์ชันที่เป็นตัวเลือก）
- ห้ามเรียก `document.createElement` โดยตรง；เมื่อ cleanup หรือ replace dynamic list child nodes ให้ใช้ `$rm` หรือ `$clear` อย่าพึ่ง `.textContent = ''` เพื่อประกันพฤติกรรมที่สอดคล้องกันระหว่าง browser และ headless test environment。
- คอมโพเนนต์ห้ามส่งคำขอทางธุรกิจโดยตรง อินเทอร์เฟซที่จำเป็นให้ส่งผ่านตำแหน่งที่กำหนดใน `init(load, submit)` Callback ของฟีเจอร์เสริมชุดเดียวกันให้ส่งผ่านตำแหน่งครั้งเดียวใน `setXxx(a, b, c)` สำหรับลงทะเบียนและยกเลิกทั้งชุด การสาธิตใช้ข้อมูลภายในเครื่อง เว็บไซต์จริงให้เรียก `init(url)` ของ [api](https://webc.site/zh/ui/api) HTTP、RPC、รหัสยืนยัน และการล็อกอิน แต่ละส่วนมีค่าผูกเริ่มต้นที่แก้ไขได้ผ่าน `default.js` ดูตัวอย่างฉบับเต็มได้ที่ [คู่มือการพัฒนาคอมโพเนนต์](../../skill/webc.md)
- คอมโพเนนต์ที่รับรายการหรือแท็กจากภายนอกต้องรองรับตัวโหลดแบบ `(lang) => ...` หรือมีตัวจัดการอัปเดตในที่ เช่น `init(title, item_li)` ส่วนสถานะที่แยกต่างกอให้อัปเดตผ่าน `setActive` เพื่อให้แน่ใจว่าเมื่อเปลี่ยนภาษาจะมีการเปลี่ยนแปลงพร้อมกันโดยไม่รีเฟรช และรักษาสถานะการโต้ตอบของผู้ใช้ไว้ (ดูรายละเอียดที่ [ข้อกำหนดด้านหลายภาษาและเอกสาร](./i18n.md))
- cross-component dependencies นำเข้าด้วย relative path โดยตรง（เช่น `import '../Btn/_.js'` หรือ `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../pkg/cli/src/cmd/dl.js) และ `webc add` จะ resolve transitive dependencies ให้อัตโนมัติ。

## 4. เขียนสไตล์และไอคอน（`ui/<Comp>/_.styl`）

- ปฏิบัติตาม [สไตล์และ seamless design spec](./styl.md)，prioritize การ reuse `Lg` variable tokens และ class names `Btn`/`Badge`，ห้าม `@import` ข้ามคอมโพเนนต์。

## 5. เขียนเดโมแบบ standalone และเอกสาร

- demo spec ดู [เดโมและ debugging guide](./demo.md)，entries และ README spec ดู [i18n และ docs spec](./i18n.md)。

## 6. ทดสอบและ visual acceptance

1. เพิ่ม unit tests ของคอมโพเนนต์ใหม่ใน [ui.components.test.js](../../test/ui.components.test.js)；เมื่อมีการเพิ่ม/ลบในディレクトรี `ui/` หรือ cross-component dependency changes ให้ sync updates [site.test.js](../../test/site.test.js)、[dist.test.js](../../test/dist.test.js) และ [cli.test.js](../../test/cli.test.js) พร้อมกัน。
2. รัน `bun test` เพื่อตรวจสอบพฤติกรรมของคอมโพเนนต์ การสร้างแบบสองขั้นตอน (`dl` -> `pub`) การติดตั้ง dependencies แบบ `add` และการสร้างเว็บไซต์สำหรับแสดงตัวอย่าง。
3. รัน `bun dev <Comp>` และ `bun dev` แล้วเปิด `http://127.0.0.1:3000` ในเบราว์เซอร์เพื่อตรวจสอบหน้าเดสก์ท็อป (`1280x800`) และหน้ามือถือ (`390x844`)。

## 7. ทบทวนและแปลหลายภาษา

- ทบทวนโค้ดที่ซ้ำกันและการชนกันของชื่อ class โดยอ้างอิง [มาตรฐานโค้ด JS](../../skill/js.md) และ [แนวทางการออกแบบสไตล์และการออกแบบไร้รอยต่อ](./styl.md)
- เมื่อเอกสารและพจนานุกรมฉบับภาษาจีนได้รับการยืนยันแล้ว ให้รัน `bun run tran` เพื่อสร้างเวอร์ชันภาษาอื่น ๆ
