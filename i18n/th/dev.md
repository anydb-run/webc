# กระบวนการพัฒนาคอมโพเนนต์

สถาปัตยกรรมคอมโพเนนต์แบบ reusable สี่ชั้นกับวงจรการพัฒนาแบบปิด。

## 1. การแบ่งชั้นและรีใช้โค้ดสาธารณะ

- ชั้น primitive แพลตฟอร์ม [pkg/](../../pkg/)：สำหรับเก็บ DOM primitives, reactive, compiler และ build tools ไม่เขียน visual themes หรือ business logic
- ชั้นเครื่องมือ JS ขالص（`ui/<name>/`，ตั้งชื่อแบบ camelCase เล็ก เช่น [key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[pjax](../../ui/pjax/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）：สำหรับเก็บ behavior และ utility logic ของ JS ขالصที่ reusable ข้ามคอมโพเนนต์；ไม่มี `_.styl` และ `demo/` สามารถเข้าร่วมเป็น first-class module ใน `webc add`、CDN single-file import และแสดงในหมวด「เครื่องมือ JS ขالص」บน showcase site
- ชั้นส่วนประกอบสไตล์พื้นฐาน（คลาส `style` ใช้การตั้งชื่อแบบ PascalCase）: เช่น [Lg](../../ui/Lg/)（โทเคนการออกแบบและวัสดุแบบกระจก）、[Bg](../../ui/Bg/)（พื้นหลังผืนผ้าใบไร้รอยต่อ）、[Btn](../../ui/Btn/)（ระบบปุ่มที่เป็นหนึ่งเดียว）、[Badge](../../ui/Badge/)、[DocGrid](../../ui/DocGrid/)、[Load](../../ui/Load/)；ไฟล์ `_.js` ไม่มีการส่งออก JS ใดๆ ทำเพียงนำเข้า `_.styl` ของตัวเองและส่วนประกอบสไตล์พื้นฐานเพื่อผลข้างเคียงเท่านั้น
- ชั้นคอมโพเนนต์ interactive และเนื้อหา（คลาส `ui`，ตั้งชื่อแบบ PascalCase）：reuse คอมโพเนนต์สไตล์พื้นฐานและโมดูลเครื่องมือ JS ขالص，export pure function mount interface และคืนค่า unmount handle หรือ collection ของ control（เมื่อเป็น multiple handle tuple ให้วาง `unmount` ไว้หลังสุด，4 รายการขึ้นไปคืนค่า named object）
- ชั้น showcase site assembly [site/](../../site/)：เก็บ page configuration [site.nt](../../site/site.nt)、Pug skeleton และ entry script ไว้，general interactions、primitives และ layout ทั้งหมด move ลงไป `ui/` หรือ `pkg/`
- layout เดโมส่วนกลาง [ui/_demo/](../../ui/_demo/)：ディレクトรีที่ขึ้นต้นด้วย `_` ใช้เฉพาะให้ `demo/` ของคอมโพเนนต์ reuse common layout styles（เช่น `.DemoRow`、`.DemoCol`、`.DemoMsg`），กระบวนการ compile และ distribute จะ ignore ディレクトรีที่ขึ้นต้นด้วย underscore ให้อัตโนมัติ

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
  - การดำเนินการและ query：`$txt`、`$cls`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - event และ unmount：`$on`、`$esc`、`$root`、`$un`（รวบรวม unmount functions หลายตัวและประกัน idempotent cleanup）
- ห้ามเรียก `document.createElement` โดยตรง；เมื่อ cleanup หรือ replace dynamic list child nodes ให้ใช้ `$rm` หรือ `$clear` อย่าพึ่ง `.textContent = ''` เพื่อประกันพฤติกรรมที่สอดคล้องกันระหว่าง browser และ headless test environment。
- data interface ต้อง decouple จาก backend，data fetching และ state callbacks ส่งผ่าน parameters；คอมโพเนนต์ที่รับ external lists หรือ labels ต้องรองรับ loader แบบ `(lang) => ...` หรือ provide in-place update handles อย่าง `setList`/`setLabels`/`setTitle` เพื่อประกันการ sync changes โดยไม่ refresh เมื่อสลับภาษาและคง user interaction state（ดู [i18n และ docs spec](./i18n.md) โดยละเอียด）。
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
