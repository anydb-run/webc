# WebC · เฟรมเวิร์กคอมโพเนนต์เว็บ

ระบบคอมโพเนนต์เว็บเชิงฟังก์ชันแบบไร้เฟรมเวิร์กที่เรียบง่าย พร้อม toolchain สร้างเว็บสแตติกมัลติแลนก์

แต่ละโมดูลเก็บซอร์สโค้ด สไตล์ รายการคำ i18n และจุดเริ่มต้นสำหรับดูตัวอย่างไว้ในไดเรกทอรีแยก สามารถ build เป็น ESM native ที่ไม่ต้องพึ่งพา npm เลย ดาวน์โหลดและแก้ไขได้โดยตรง หรือนำเข้าผ่าน URL ออนไลน์ก็ได้

คอมไพเลอร์ใช้ [Yuku](https://www.npmjs.com/package/yuku) ระบุและเขียนทับการเรียกใช้ `$i18n` ในโหมดพัฒนาจะดึงคำจากคีย์ แต่ในโหมดเผยแพร่จะดึงคำจากดัชนี และเมื่อสลับภาษาจะอัปเดตข้อความบนหน้าจอในตำแหน่งเดิม

## เริ่มต้นใช้งาน

ติดตั้ง CLI ระดับ global (ต้องติดตั้ง [Bun](https://bun.sh/) ก่อน):

```sh
bun i -g @webc.site/cli
```

init site สร้างคอมโพเนนต์ preview ในเครื่อง import คอมโพเนนต์สาธารณะตามต้องการ และ build เว็บสแตติก:

```sh
# เริ่มต้นใช้งานไซต์ใหม่ในไดเรกทอรีเวิร์กสเปซ (คลอน/อัปเดต webc และ skill พร้อมกัน พร้อมสร้าง symbolic link เชิงสัมพัทธ์อัตโนมัติ)
webc init my-site

# สร้างสเกอโฟลด์คอมโพเนนต์ใหม่
webc new Alert

# เปิด site สาธิตหรือ preview คอมโพเนนต์เดียว (เข้าที่ http://127.0.0.1:3000)
webc dev
webc dev Copy

# ดาวน์โหลดคอมโพเนนต์สาธารณะและ dependencies ไป ext/webc (ไม่แก้ package.json)
webc add Copy Toast

# build แพ็กคอมโพเนนต์ standalone สองขั้นตอน (dist/dl ดาวน์โหลดซอร์สโค้ดได้, dist/pub import ออนไลน์และ npm package)
webc dl
webc pub

# build และ preview เว็บสแตติก
webc site --preview
```

หรือ import ผลลัพธ์ build ขั้นตอนที่ 2 ได้โดยตรงในเบราว์เซอร์หรือโค้ดฝั่ง front-end (คอมโพเนนต์ที่ pure style อย่างเดียว import เป็น side effect เท่านั้น):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

ตอน develop ใน repo ซอร์ส WebC:

```sh
bun i
bun dev
bun test
```

## การนำทางเอกสาร

เริ่มต้นเร็ว:

- [สร้างและ develop site](./start/init.md): ติดตั้งเครื่องมือ init site หน้าที่ของไดเรกทอรี และคำสั่ง develop ในเครื่อง
- [ตั้งค่า site และจัดระเบียบเอกสาร](./start/site.md): routing ใน `site.nt` จัดกลุ่มด้วย `index.nt` และ `name.md` รวมถึง template override
- [นำคอมโพเนนต์กลับมาใช้และการจัดการ symlink](./start/add.md): ใช้ `webc add` symlink นำคอมโพเนนต์สาธารณะและ transitive dependencies กลับมาใช้

การ develop คอมโพเนนต์:

- [ขั้นตอน develop คอมโพเนนต์](./guide/dev.md): สถาปัตยกรรมการ reuse 4 ชั้น scaffold creation เขียน logic และขั้นตอน acceptance
- [สไตล์และเกณฑ์การออกแบบไร้รอยต่อ](./guide/styl.md): ระบบพื้นฐาน `Lg`/`Bg`/`Btn` ป้องกัน class name ชน และเกณฑ์ Liquid Glass
- [แนวทางเขียนและ debug demo](./guide/demo.md): preview ไร้ back-end รองรับมัลติแลนก์ตามต้องการ hot reload และรายการตรวจสอบใน browser
- [i18n ในขั้นตอน compile และเกณฑ์เอกสาร](./guide/i18n.md): รูปแบบ entry, macro `$i18n`, อัปเดต data source แบบ dynamic และ auto-translate ด้วย `webc tran`
- [หน้าคอมโพเนนต์](../../ui/): ดู module ที่ publish ทั้งหมดพร้อม interactive demo แบบ real-time

Build และ collaboration:

- [แจกจ่ายคอมโพเนนต์สองขั้นตอนและ import ออนไลน์](./ship/pack.md): `webc dl`, `webc pub`, import ผ่าน URL ออนไลน์ และ compile entry แยกต่างหาก
- [build และ deploy เว็บสแตติก](./ship/deploy.md): สามโหมด `page` `s3` `app` สร้าง index และ pre-commit gate
- [Collaboration กับ AI และเกณฑ์ Skill](./ship/skill.md): auto-onboard ด้วย `webc.skill` รายการเกณฑ์ และ workflow collaboration ครบวงจร

## โครงสร้างแพ็กเกจและไดเรกทอรี

- [@webc.site/3d](../../pkg/3d/): WGSL shader minifier, Rspack loader และเครื่องมือ validate WebGPU ดูรายละเอียดที่[เอกสารเครื่องมือ 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): scaffold debug translate แจกจ่ายสองขั้นตอน ดาวน์โหลดคอมโพเนนต์ และ CLI สร้างเว็บ ดูรายละเอียดที่[เอกสาร CLI](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): AST compiler ของ `$i18n`, dependency scanner และ validator สำหรับ language pack `.nt`
- [@webc.site/pugc](../../pkg/pugc/): isomorphic template compiler ของ Pug สร้าง HTML ฝั่ง server และ incremental DOM module ฝั่ง browser
- [@webc.site/rsbuild](../../pkg/rsbuild/): ปลั๊กอิน [Rsbuild](https://rsbuild.dev/) ที่รวม Stylus validator, bootstrap generator และ `$i18n` compile transform
- [@webc.site/site](../../pkg/site/): เอนจินสำหรับเว็บสแตติกและการแบ่งแพ็กเกจหลายภาษาโดยใช้ Pug และ Markdown ดูรายละเอียดเพิ่มเติมได้ที่[อินเทอร์เฟซการสร้างไซต์](../../pkg/site/i18n/zh/README.md)

หน้าที่ของไดเรกทอรี:

- `ui/<ชื่อโมดูล>/`: ทุก first-class module ที่ import และ download แยกได้ แบ่งเป็นเครื่องมือ JS ล้วน (ตั้งชื่อ camelCase), สไตล์พื้นฐาน (PascalCase pure style side-effect entry) และคอมโพเนนต์ interactive/typography/3D (PascalCase มี `demo/` และ `i18n/<ภาษา>/`) ดูรายการทั้งหมดที่[หน้าคอมโพเนนต์](../../ui/)
- `site/`: ชั้นประกอบ site สาธิต ใช้ [site.nt](../../site/site.nt) และ Pug template ประกอบ skeleton และ interactive island ของทั้ง site

## เกณฑ์ Skill สำหรับ AI

คลังเก็บข้อมูลมาตรฐานที่ใช้ร่วมกัน `webc.skill` บันทึกกฎที่กลั่นกรองแล้วสำหรับเอเจนต์เขียนโปรแกรม การรัน `webc init my-site` หรือรัน `bun i` ในไซต์ย่อย (ซึ่งจะกระตุ้น `webc hook install`) จะดำเนินการโคลนหรืออัปเดตไดเรกทอรีระดับบน `../webc` และ `../skill` พร้อมกัน และสร้างลิงก์แบบสัมพัทธ์โดยอัตโนมัติ สำหรับรายการมาตรฐานฉบับสมบูรณ์และขั้นตอนการทำงานร่วมกัน ดู[มาตรฐานการทำงานร่วมกันด้าน AI และ Skill](./ship/skill.md) ก่อนเริ่มพัฒนา ให้รัน [`./misc/compList.js`](../../misc/compList.js) ในไดเรกทอรีรากของ WebC เพื่อดูคอมโพเนนต์ที่มีอยู่

## การทดสอบและตรวจสอบความถูกต้อง

รัน `bun test` และ `bun run check` ที่ root ของ repo ครอบคลุม `$i18n` compile-time rewrite dependency boundary isolation headless component runtime ตัว parse Markdown/MathML build แจกจ่ายสองขั้นตอน และ build เว็บสแตติก วิธีใช้ translate และ deploy ดูที่[i18n ในขั้นตอน compile และเกณฑ์เอกสาร](./guide/i18n.md) [build และ deploy เว็บสแตติก](./ship/deploy.md) และ[เอกสาร CLI](../../pkg/cli/i18n/zh/README.md)
