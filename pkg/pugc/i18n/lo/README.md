# ການແກ້ໄຂ Pug ແບບ Isomorphic ແລະ ການອັບເດດ DOM ແບບ Incremental

ແກ້ໄຂແມ່ແບບ Pug ໃຫ້ເປັນຟັງຊັນການແກ້ໄຂ HTML ຢູ່ຝັ່ງເຊີບເວີ ແລະ ໜ່ວຍຍ່ອຍການອັບເດດ DOM ຢ່າງລະອຽດຢູ່ຝັ່ງເບຣາວເຊີ. ຜົນຜະລິດສຳລັບເບຣາວເຊີຈະບໍ່ລວມຕົວແກ້ໄຂ Pug, ແລະ ອາໄສພຽງແຕ່ runtime ທີ່ມີຂະໜາດນ້ອຍເທົ່ານັ້ນ.

## ການນຳໃຊ້

ຕົວຢ່າງສະແດງຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// ແມ່ແບບ Pug ດຽວກັນຖືກນຳໃຊ້ສ້າງທັງ HTML ຢູ່ຝັ່ງເຊີບເວີ ແລະ ໜ່ວຍຍ່ອຍການອັບເດດແບບ incremental ຢູ່ຝັ່ງເບຣາວເຊີ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['ສ່ວນປະກອບ', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ໃບໜ້າຕ່າງໆ

### ssrCompile

ນຳເຂົ້າ `ssrCompile` ແລະ `ssrCompileFile` ຈາກ `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` ແກ້ໄຂຊຳພວກ Pug, ແລະ ສົ່ງຄືນຟັງຊັນການແກ້ໄຂ `(...args) => html`. `filename` ຖືກນຳໃຊ້ເພື່ອແກ້ໄຂ `include` ແບບສຳພັດ, `basedir` ເປັນໄດເຣັກທໍີພື້ນຖານສຳລັບ path ທີ່ລວມຢູ່, ແລະ `param_li` ກຳນົດຊື່ພາລາມິເຕີຂອງຟັງຊັນການແກ້ໄຂ.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` ອ່ານໄຟລ໌ແມ່ແບບໂດຍກົງເພື່ອແກ້ໄຂ, ເມື່ອ `basedir` ເປັນຄ່າຫວ່າງຈະໃຊ້ໄດເຣັກທໍີທີ່ແມ່ແບບຢູ່.
- ພາລາມິເຕີເລີ່ມຕົ້ນແມ່ນ `['p', 's', 'c', 'h']`, ເຊິ່ງສາມາດດຶງຂໍ້ມູນຂອງໜ້າອອກມາໃນແມ່ແບບໄດ້ດ້ວຍ `- const [...] = p`. ຂໍ້ຄວາມ ແລະ ສົມບັດແບບໄດນາມິກຈະຖືກ escape ໂດຍອັດຕະໂນມັດ, ແລະ `!=` ຈະສົ່ງອອກ HTML ດັ້ງເດີມ. ຮອງຮັບ tag, ສົມບັດ, ເງື່ອນໄຂ, `each` ແລະ `include`.
- ຟັງຊັນທີ່ສ້າງຂຶ້ນອາໄສພຽງແຕ່ຟັງຊັນຊ່ວຍເຫຼືອຂອງ runtime, ໂດຍບໍ່ໄດ້ໂຫຼດໂມດູນ Pug. ຖ້າການແກ້ໄຂແມ່ແບບລົ້ມເຫຼວຈະເປີດເຜີຍ `ERR_PUGC_PARSE`, ແລະ ຖ້າພົບປະກົດການ node ທີ່ຍັງບໍ່ຮອງຮັບຈະເປີດເຜີຍ `ERR_PUGC_UNSUPPORTED`.

### domCompile

ນຳເຂົ້າ `domCompile` ແລະ `domCompileFile` ຈາກຈຸດເຂົ້າໂດຍປົກກະຕິ `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ແກ້ໄຂເປັນສາຍຕົວອັກສອນໂມດູນ ESM ທີ່ເປັນເອກະລາດ. `filename` ແລະ `basedir` ຖືກນຳໃຊ້ເພື່ອແກ້ໄຂ `include`, `rt_spec` ກຳນົດຜູ້ລະບຸໂມດູນ runtime, ແລະ `param_sig` ກຳນົດ signature ຂອງພາລາມິເຕີສຳລັບຟັງຊັນທີ່ສົ່ງອອກໂດຍປົກກະຕິຂອງໂມດູນ.
- ໂມດູນຈະສົ່ງອອກໂດຍປົກກະຕິເປັນ `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` ເປັນ document fragment ທີ່ສາມາດແຊກເຂົ້າໜ້າໄດ້ໂດຍກົງ, `node_li` ເປັນ static skeleton node, `patch(...args)` ອັບເດດຂໍ້ຄວາມ, ສົມບັດ, ເງື່ອນໄຂ ແລະ ລິສຕ໌ຢູ່ກັບທີ່, ແລະ `unmount()` ລ້າງ node ລູກ.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ອ່ານໄຟລ໌ແມ່ແບບເພ�
- ຫຼັງຈາກ compile ລາຍການແລ້ວ ໂນດຈະຖືກນຳໃຊ້ຄືນໂດຍອີງຕາມ key; ບໍ່ມີ virtual DOM, ຕອນ runtime ນຳເຂົ້າພຽງຟັງຊັນຊ່ວຍເສນໄວ້.

### pugAstParse ແລະ pugFileParse

ນຳເຂົ້າ `pugAstParse`, `pugFileParse` ຈາກ `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ແກ້ໄຂສາຍຕົວອັກສອນ source ແລະຂະຫຍາຍ `include` ຜ່ານ `pug-load`, ສົ່ງຄືນ Pug AST ທີ່ແຜ່ແລ້ວ; ຖ້າການແກ້ໄຂລົ້ມເຫຼວ ຈະ throw `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` ອ່ານແລະແກ້ໄຂໄຟລ໌ template, ເມື່ອ `basedir` ເປັນຄ່າຫວ່າງ `pug-load` ຈະໃຊ້ໄດເຣັກທໍີທີ່ template ຕັ້ງຢູ່.

### ຊ່ວຍເສນດ້ານ attribute ແລະ ເງື່ອນໄຂ

ນຳເຂົ້າຈາກ `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: ເອສເຄບຂໍ້ຄວາມ HTML ແລະຄ່າ attribute.
- `attrHtml(name, val)`: ສ້າງສ່ວນຂອງ HTML attribute ໜຶ່ງອັນ. `null`, `undefined` ແລະ `false` ຈະສົ່ງຄືນສາຍຕົວອັກສອນຫວ່າງ, `true` ຈະສະແດງພຽງຊື່ attribute, ຄ່າອື່ນໆຈະຖືກເອສເຄບແລ້ວຂຽນລົງໃນຄາວເຫຼັກຄູ່.
- `attrParts(attr_li = [], strip_key = false)`: ແຍກລາຍການ attribute `{ name, val }` ໃຫ້ເປັນສ່ວນ static ແລະສຳນວນ dynamic, ສົ່ງຄືນ `[parts, dynamic_class_li]` ໂດຍຍັງຮັກສາລຳດັບຂອງ attribute ໄວ້. `strip_key` ຈະຂ້າມ attribute `key`.

ນຳເຂົ້າ `condChain(node)` ຈາກ `@webc.site/pugc/analyze.js`: ຂະຫຍາຍໂນດເງື່ອນໄຂ Pug ທີ່ແຊກຊ້ອນກັນໃຫ້ເປັນ `[[test, block], ...]`, ກິ່ງ `else` ສຸດທ້າຍຈະໃຊ້ສາຍຕົວອັກສອນຫວ່າງເປັນສຳນວນກວດສອບ.

### Runtime ແລະ ຄ່າຄົງທີ່

- `@webc.site/pugc/rt.js` ສະໜອງ `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ແລະ `$rmBlock` ທີ່ໃຊ້ໃນຜົນຜະລິດການຄອມປ໌ເລ.
- `$tpl(html)` ສົ່ງຄືນຟັງຊັນຄລອນຊິ້ນສ່ວນ, ເມື່ອເອີ້ນແລ້ວຈະສົ່ງຄືນ `[frag, node_li]`. `$f(node)` ແລະ `$n(node)` ອ່ານໂນດລູກໂຕທຳອິດ ແລະ ໂນດອ້າຍນ້ອງຕໍ່ໄປ. `$t(node, val)` ປັບປຸງຂໍ້ຄວາມ, `$a(el, key, val)` ປັບປຸງແອທຣິບູດ, `$cls(...parts)` ລວມຊື່ຄລາສ, `$c(el, val)` ຕັ້ງຄ່າ `className`, `$h(el, html)` ຕັ້ງຄ່າ HTML ທີ່ເຊື່ອຖືໄດ້.
- `$if(anchor, branch_li)` ສົ່ງຄືນ `[update, unmount]`, `update(index, arg_li)` ສະຫຼັບແລະນຳໃຊ້ຄືນສາຂາເງື່ອນໄຂຢູ່ຕຳແໜ່ງເດີມ, ແຕ່ລະໂຕໃນ `branch_li` ແມ່ນຟັງຊັນທີ່ສົ່ງຄືນອິນສະແຕນຊ໌ການແຣນເດີ. `$each(anchor, itemMake, keyFn)` ສົ່ງຄືນ `[update, unmount]`, `update(list, outer_li)` ນຳໃຊ້ຄືນແຕ່ລະໂຕໃນລິສຕ໌ຕາມກີ, ແລະຖ້າລະເລີຍ `keyFn(item, index)` ກໍຈະໃຊ້ດັດຊະນີແທນ. `$rmBlock(node_li, un_li)` ດຳເນີນຟັງຊັນກຳຈັດຕາມລຳດັບ ແລະລຶບລິສຕ໌ໂນດອອກ.
- `@webc.site/pugc/const.js` ສົ່ງອອກ `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` ແລະ `VOID_TAG_SET`.
- ລະຫັດຄຳສັ່ງແປງ `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） ແລະ `OP_EACH`（6） ໃຊ້ສຳລັບການສົ່ງຕໍ່ຕົວແທນກາງລະຫວ່າງ `analyze.js` ແລະ `dom.js`.
