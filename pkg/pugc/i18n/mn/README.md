# Pug-ийн изоморф компиллэц ба инкремент DOM шинэчлэлт

Pug загварыг сервер талын HTML рендер функц болон хөргөгч талын нарийн хэмжээтэй DOM шинэчлэлтийн модуль болгон компиллэнэ. Хөргөгчийн гаралт нь Pug тайллагчийг агуулахгүй, зөвхөн хөнгөн runtime-д хамаарна.

## Хэрэглээ

Дүндлэл [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)-ээс:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Нэгэн Pug загвар сервер талын HTML болон хуудасны нэмэлт шинэчлэлтийн модулийг зэрэг үүсгэнэ
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Компонент', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Интерфейс

### ssrCompile

`@webc.site/pugc/ssr.js`-ээс `ssrCompile`, `ssrCompileFile`-ийг импортол.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug эх кодыг компилчиж, `(...args) => html` дүрслэх функцийг буцаана. `filename` харьцааных `include`-ийг задаргаад, `basedir` суурь заавалын байрлал, `param_li` дүрслэх функцэд ашиглах параметрийн нэрийг заана.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` загвар файлыг шууд уншиж компилчилна; `basedir` хоосон үед загвар байрлах директорийг ашиглана.
- Дефолт параметр нь `['p', 's', 'c', 'h']` бөгөөд загвар дахь `- const [...] = p` ашиглан хуудасны өгөгдлийг гаргаж болно. Динамик текст ба атрибут автоматаар тайлбарлагдана, `!=` нь эх HTML-ийг гаргана. Тег, атрибут, нөхцөл, `each` ба `include`-ийг дэмжинэ.
- Үүсгэгч функц зөвхөн хөдөлгөөний үеийн дэмжлэг функцүүдэд хамаарч, Pug модулийг ачаалахгүй. Загвар задаргаад амжилтгүй бол `ERR_PUGC_PARSE`, дэмжихгүй нүхий төрлийг олдвол `ERR_PUGC_UNSUPPORTED` алдаа гарна.

### domCompile

Дефолт оролтын цэг `@webc.site/pugc`-ээс `domCompile`, `domCompileFile`-ийг импортол.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` үл хамааралтай ESM модулийн мөр хэлбэрээр компилчилна. `filename` болон `basedir` нь `include`-ийг задаргаад, `rt_spec` хөдөлгөөний үеийн модулийн тодорхойлогчийг, `param_sig` модулийн дефолт экспортын функцэд параметрийн дүрсэлт заана.
- Модуль дефолт экспортоор `(p, s, c, h) => [frag, node_li, patch, unmount]` гаргана. `frag` нь хуудсанд шууд оруулж болох бичвэрийн фрагмент, `node_li` нь статик оройн нүхүүд, `patch(...args)` текст, атрибут, нөхцөл, жагслыг газар дээр нь шинэчилнэ, `unmount()` охин нүхүүдийг цэвэрлэнэ.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` загвар файлыг уншиж компилчилна; `basedir` хоосон үед загвар байрлах директорийг ашиглана.
- Жагс компилчлогдсон дараа түлхүүрээр нүхийг дахин ашиглах; виртуал DOM байхгүй, хөдөлгөөний үед зөвхөн дэмжлэг функцүүдийг импортолно.

### pugAstParse ба pugFileParse

`@webc.site/pugc/parse.js`-ээс `pugAstParse`, `pugFileParse`-ийг импортол.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` эх кодын мөрийг задаргаж, `pug-load`-аар `include`-ийг таларгаад, тэгшитгэсэн Pug AST-ийг буцаана; задаргаад амжилтгүй бол `[ERR_PUGC_PARSE, filename, message]` гарна.
- `pugFileParse(file_path, basedir = '')` загвар файлыг уншиж задаргана; `basedir` хоосон үед `pug-load` загвар байрлах директорийг ашиглана.

### Атрибут ба нөхцөлийн дэмжлэг

`@webc.site/pugc/attr.js`-ээс импортол:

- `htmlEsc(val)`: HTML текст ба атрибутын ууг тайлбарлална.
- `attrHtml(name, val)`: нэгэн HTML атрибутын фрагмент үүсгэнэ. `null`, `undefined` болон `false` хоосон мөр буцана, `true` зөвхөн атрибутын нэгийг гаргана, бусад ууд тайлбарлаад дугуй инч дотор бичнэ.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` атрибутын жагслыг статик фрагмент ба динамик илэрхийлэлд хуваана, `[parts, dynamic_class_li]` буцаана, атрибутын дарааллыг хадгална. `strip_key` нь `key` атрибутыг цээжлэнэ.

`@webc.site/pugc/analyze.js`-ээс `condChain(node)`-ийг импортол: нүдэглэгдсэн Pug нөхцөл нүхийг `[[test, block], ...]` хэлбэрт таларгаана, сүүлийн `else` салбар хос мөрийг шалгах илэрхийлэлээр ашиглана.

### Хөдөлгөөний үе ба тогтмолууд

- `@webc.site/pugc/rt.js` компилчилсан бүтээгдэхүүнд ашиглах `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` болон `$rmBlock`-ийг хангана.
- `$tpl(html)` фрагментийг дахин зохиох функцийг буцаана, дуудсаны дараа `[frag, node_li]` буцаана. `$f(node)` болон `$n(node)` эхний охин нүх болон дараагийн эгч нүхийг уншнэ. `$t(node, val)` текстуудыг шинэчилнэ, `$a(el, key, val)` атрибутыг шинэчилнэ, `$cls(...parts)` классын нэрийг нэгтгэнэ, `$c(el, val)` `className`-ыг тохируулна, `$h(el, html)` итгэмжлэгдсэн HTML-ийг тохируулна.
- `$if(anchor, branch_li)` нь `[update, unmount]` буцаана, `update(index, arg_li)` нь анхны байрлал дээр нөхцөлт салааг солилцож дахин ашиглана, `branch_li`-ийн элемент бүр нь рендерийн инстанс буцаах функц юм. `$each(anchor, itemMake, keyFn)` нь `[update, unmount]` буцаана, `update(list, outer_li)` нь түлхүүрээр жагсаалтын элементүүдийг дахин ашиглана, `keyFn(item, index)`-ийг хасвал индексийг ашиглана. `$rmBlock(node_li, un_li)` нь цэвэрлэх функцүүдийг дараалан гүйцэтгэж, зангилааны жагсаалтыг устгана.
- `@webc.site/pugc/const.js` нь `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` болон `VOID_TAG_SET`-ийг экспортлоно.
- Компиляцийн зааврын код `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） болон `OP_EACH`（6） нь `analyze.js` ба `dom.js` хооронд дундын дүрслэл дамжуулахад ашиглагдана.
