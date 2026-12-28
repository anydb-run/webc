# @webc.site/3d

ตัวบีบอัด WGSL, โหลดเดอร์ Rspack และเครื่องมือ CLI สำหรับเบนมาร์กการตรวจสอบ WebGPU สำหรับสินทรัพย์ 3D ของ WebC ไม่มีความขึ้นต่อกันในขณะทำงาน เบราว์เซอร์ไม่ต้องถอดรหัส。

ส่วนประกอบตัวอย่างและการสร้างไซต์ใช้ตรรกะการบีบอัดเชดเดอร์ร่วมกัน จุดเข้าถึงตัวอย่างจะถูกสร้างขึ้นในหน่วยความจำโดยไม่เขียนสคริปต์ชั่วคราว สคริปต์ใช้ตัวบีบอัดผ่านการส่งออกเริ่มต้น `import pack from '@webc.site/3d'`

## การติดตั้งและการบีบอัดอัตโนมัติ

ติดตั้งในฐานะ dependency สำหรับการพัฒนาแบบไม่บังคับ：

```sh
bun i -D @webc.site/3d
```

เมื่อโครงการติดตั้ง `@webc.site/3d` แล้ว `@webc.site/rsbuild` จะใช้ `@webc.site/3d/loader.js` อัตโนมัติในการ build เพื่อ production เพื่อบีบอัดไฟล์ `*.wgsl.js` ทั้งหมด; เว็บไซต์ที่ไม่ได้ติดตั้งแพ็กเกจนี้ไม่ได้รับผลกระทบใดๆ。

## คำสั่งบรรทัด

- `webc-3d mesh <ไดเรกทอรีแอสเซต...>`: ตรวจสอบ index ที่สร้าง, boundary การแบ่ง segment และความเข้ากันได้กับ Safari โดยไม่ต้องเปิดเบราว์เซอร์
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：บีบอัดเช็ดเดอร์และแสดงขนาด raw / gzip / Brotli พร้อมอัตราส่วนการบีบอัด。
- `webc-3d check <shader.wgsl.js...>`：เลือกเบราว์เซอร์ด้วย `--browser chrome|webkit|safari|both|all` (ค่าเริ่มต้น `chrome` โดย `both` คือ headless `chrome` ร่วมกับ offscreen `webkit`) คอมไพล์ทั้งรูปแบบ expanded และ minified พร้อมกัน หากมี error หรือ warning จะออกด้วย exit code ไม่เป็นศูนย์
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：อ่าน `bench.js` ในไดเรกทอรี assets วัดขนาด shader เวลา init เวลา CPU และ WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：ส่งออก screenshot แต่ละเฟสตาม `bench.js` เมื่อระบุ `--diff` จะพิมพ์สถิติ pixel error
- `webc-3d preview <assetDir> [-p 3200]`：เปิดบริการ preview แบบเรียลไทม์พร้อมการสลับพื้นหลังเข้ม/อ่อนและการแสดงเฟรมเรต。
- `webc-3d audit <target>`：ตรวจสอบไดเรกทอรี build หรือ URL; ค่าเริ่มต้นใช้ headless `chrome` ใช้ `--browser webkit` สำหรับ offscreen WebKit บน macOS หรือ `--browser both` สำหรับ headless dual-engine; ใช้ `--paths` ระบุหน้า `--viewports` ระบุ viewport `--wait` ระบุเวลาพักคอยหลัง ready (ms); หน้าแรกที่มี stereo title จะตรวจสอบ glyph contrast หลังสิ้นสุด outlining (โหมด URL ไม่สามารถจับ error ช่วงโหลดเริ่มต้นได้)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ตรวจสอบคอมโพเน็นต์โดยตรงโดยข้ามการสร้างไซต์และการตรวจสอบหน้าเว็บ หากต้องการดูแอนิเมชันแยกต่างหาก สามารถรันคำสั่ง `webc-3d preview ui/Captcha3d` แล้วคลิกที่หน้าจอเพื่อเล่นซ้ำได้ สำหรับไฟล์ `bench.js` ของคอมโพเน็นต์ สามารถระบุความสูงผ่าน `cssHeight` และใช้ `fixture()` เพื่อสร้างไบต์ตัวอย่างใน Bun จากนั้น `poseMake(data)` ในเบราว์เซอร์จะรับข้อมูลตัวอย่างดังกล่าว
- `webc-3d verify <buildDir> <assetDir...> -o <outputDir>`：ตรวจสอบ mesh shader benchmark keyframe และหน้าจริงก่อนส่งมอบ ทุกรอบ reuse เบราว์เซอร์ headless หรือ Safari automation window เพียงหนึ่งชุด และ release เมื่อเสร็จ มี error หรือได้รับ interrupt signal; ค่าเริ่มต้นใช้ headless dual-engine `both` (`chrome` + offscreen `webkit`) เปิดหน้าต่าง Safari จริงเฉพาะเมื่อระบุ `--browser safari` หรือ `all` รองรับ `WEBC_SAFARI_DRIVER=mcp` สำหรับเรียก MCP driver ของระบบ และ `WEBC_SAFARI_DRIVER=tp` สำหรับ validate technical preview แยกเฉพาะ คืน exit code ไม่เป็นศูนย์เมื่อ fail
- โค้ดแหล่งของ offscreen `webkit` driver อยู่ที่ `native/webkit/` การรันครั้งแรกจะคอมไพล์อัตโนมัติด้วย `zig cc` (fallback เป็น `/usr/bin/clang`) และ cache ที่ `.cache/webkit-runner`
- เมื่อ Safari automation ยังไม่ได้รับอนุญาต เครื่องมือจะลองขอสิทธิ์แบบ non-interactive เท่านั้น; หากขาดสิทธิ์หรือต้องกรอกรหัสผ่าน จะ report error โดยตรง

## ข้อจำกัดของเช็ดเดอร์

- ใช้เฉพาะตัวระบุภาษาอังกฤษ ค่าคงที่ float แบบทศนิยม และคอมเมนต์แบบบรรทัด; คอมเมนต์แบบบล็อกจะทำให้การบีบอัดล้มเหลว；
- คงชื่อ entry point (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), ชื่อ property และองค์ประกอบเวกเตอร์
- หลังจากแก้ไขกฎการบีบอัด ให้ใช้ `webc-3d check` และ `webc-3d shot --diff` เพื่อตรวจสอบการคอมไพล์และความเท่าเทียมของภาพ
