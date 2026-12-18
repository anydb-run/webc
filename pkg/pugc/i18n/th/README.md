# การคอมไพล์ Pug แบบ Isomorphic และการอัปเดต DOM แบบเพิ่มส่วน

คอมไพล์เทมเพลต Pug ให้เป็นฟังก์ชันเรนเดอร์ HTML ฝั่งเซิร์ฟเวอร์และโมดูลอัปเดต DOM แบบละเอียดฝั่งเบราว์เซอร์ ผลลัพธ์ฝั่งเบราว์เซอร์ไม่รวมตัวแยกส่วน Pug พึ่งพารันไทม์ขนาดเล็กเท่านั้น

## การใช้งาน

ตัวอย่างมาจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// เทมเพลต Pug ชุดเดียวกันสร้างทั้ง HTML ฝั่งเซิร์ฟเวอร์และโมดูลอัปเดตแบบเพิ่มส่วนฝั่งเบราว์เซอร์
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['คอมโพเนนต์', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## อินเทอร์เฟซ

### ssrCompile

นำเข้า `ssrCompile` และ `ssrCompileFile` จาก `@webc.site/pugc/ssr.js`

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` คอมไพล์ซอร์สโค้ด Pug คืนค่าฟังก์ชันเรนเดอร์ `(...args) => html` โดย `filename` ใช้แยกส่วน `include` แบบสัมพัทธ์ `basedir` คือไดเรกทอรีฐานของเส้นทางที่รวมอยู่ และ `param_li` ระบุชื่อพารามิเตอร์ของฟังก์ชันเรนเดอร์
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` อ่านและคอมไพล์ไฟล์เทมเพลตโดยตรง หาก `basedir` ว่างเปล่าจะใช้ไดเรกทอรีที่เทมเพลตอยู่
- ค่าเริ่มต้นคือ `['p', 's', 'c', 'h']` ดึงข้อมูลหน้าเพจในเทมเพลตได้ด้วย `- const [...] = p` ข้อความและแอตทริบิวต์แบบไดนามิกถูก escape โดยอัตโนมัติ `!=` แสดงผล HTML ดิบ รองรับแท็ก แอตทริบิวต์ เงื่อนไข `each` และ `include`
- ฟังก์ชันที่สร้างขึ้นพึ่งพาเพียงฟังก์ชันช่วยของรันไทม์ ไม่โหลดโมดูล Pug หากการแยกส่วนเทมเพลตล้มเหลวจะโยน `ERR_PUGC_PARSE` หากพบโหนดประเภทที่ยังไม่รองรับจะโยน `ERR_PUGC_UNSUPPORTED`

### domCompile

นำเข้า `domCompile` และ `domCompileFile` จากเอนทรีเริ่มต้น `@webc.site/pugc`

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` คอมไพล์เป็นสตริงโมดูล ESM แบบอิสระ `filename` และ `basedir` ใช้แยกส่วน `include` `rt_spec` ระบุโมดูลรันไทม์ `param_sig` ระบุลายเซ็นพารามิเตอร์ของฟังก์ชันที่โมดูลส่งออกโดยค่าเริ่มต้น
- โมดูลส่งออกโดยค่าเริ่มต้นเป็น `(p, s, c, h) => [frag, node_li, patch, unmount]` โดย `frag` คือ DocumentFragment ที่แทรกเข้าหน้าได้โดยตรง `node_li` คือโหนดโครงร่างคงที่ `patch(...args)` อัปเดตข้อความ แอตทริบิวต์ เงื่อนไข และรายการในตำแหน่งเดิม ส่วน `unmount()` ล้างโหนดลูก
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` อ่านและคอมไพล์ไฟล์เทมเพลต หาก `basedir` ว่างเปล่าจะใช้ไดเรกทอรีที่เทมเพลตอยู่
- หลังคอมไพล์รายการจะนำโหนดกลับมาใช้ใหม่ตามคีย์ ไม่มี Virtual DOM รันไทม์นำเข้าเพียงฟังก์ชันช่วยเท่านั้น

### pugAstParse และ pugFileParse

นำเข้า `pugAstParse` และ `pugFileParse` จาก `@webc.site/pugc/parse.js`

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` แยกส่วนสตริงซอร์สโค้ดและขยาย `include` ผ่าน `pug-load` คืนค่า Pug AST แบบแบน หากการแยกส่วนล้มเหลวจะโยน `[ERR_PUGC_PARSE, filename, message]`
- `pugFileParse(file_path, basedir = '')` อ่านและแยกส่วนไฟล์เทมเพลต หาก `basedir` ว่างเปล่า `pug-load` จะใช้ไดเรกทอรีที่เทมเพลตอยู่

### ตัวช่วยสำหรับแอตทริบิวต์และเงื่อนไข

นำเข้าจาก `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escape ข้อความและค่าแอตทริบิวต์ HTML
- `attrHtml(name, val)`: สร้างส่วนแอตทริบิวต์ HTML หนึ่งรายการ `null`, `undefined` และ `false` คืนสตริงว่าง `true` แสดงผลเพียงชื่อแอตทริบิวต์ ค่าอื่น escape แล้วใส่ในเครื่องหมายคำพูดคู่
- `attrParts(attr_li = [], strip_key = false)`: แยกแอตทริบิวต์ `{ name, val }` ออกเป็นส่วนคงที่และนิพจน์ไดนามิก คืนค่า `[parts, dynamic_class_li]` คงลำดับแอตทริบิวต์ไว้ หาก `strip_key` เป็น true จะข้ามแอตทริบิวต์ `key`

นำเข้า `condChain(node)` จาก `@webc.site/pugc/analyze.js`: ขยายโหนดเงื่อนไข Pug ที่ซ้อนกันเป็น `[[test, block], ...]` โดยแขนง `else` สุดท้ายใช้สตริงว่างเป็นนิพจน์ทดสอบ

### รันไทม์และค่าคงที่

- `@webc.site/pugc/rt.js` มี `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` และ `$rmBlock` สำหรับผลลัพธ์ที่คอมไพล์แล้ว
- `$tpl(html)` คืนฟังก์ชันโคลน Fragment เมื่อเรียกใช้จะคืนค่า `[frag, node_li]` `$f(node)` กับ `$n(node)` อ่านโหนดลูกตัวแรกและโหนดพี่น้องตัวถัดไป `$t(node, val)` อัปเดตข้อความ `$a(el, key, val)` อัปเดตแอตทริบิวต์ `$cls(...parts)` รวมชื่อคลาส `$c(el, val)` ตั้ง `className` และ `$h(el, html)` ตั้ง HTML ที่เชื่อถือได้
- `$if(anchor, branch_li)` คืนค่า `[update, unmount]` ส่วน `update(index, arg_li)` จะสลับและนำบรานช์เงื่อนไขกลับมาใช้ใหม่ ณ ตำแหน่งเดิม โดยแต่ละรายการใน `branch_li` คือฟังก์ชันที่คืนค่าอินสแตนซ์ที่เรนเดอร์แล้ว `$each(anchor, itemMake, keyFn)` คืนค่า `[update, unmount]` ส่วน `update(list, outer_li)` จะนำรายการลิสต์กลับมาใช้ใหม่ตามคีย์ หากไม่ระบุ `keyFn(item, index)` จะใช้ดัชนีแทน `$rmBlock(node_li, un_li)` จะเรียกใช้ฟังก์ชันทำความสะอาดตามลำดับแล้วลบรายการโหนดออก
- `@webc.site/pugc/const.js` ส่งออก `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` และ `VOID_TAG_SET`
- รหัสคำสั่งคอมไพล์ `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）และ `OP_EACH`（6）ใช้สำหรับส่งต่อการแสดงแทนข้อมูลระหว่างกลางระหว่าง `analyze.js` กับ `dom.js`
