# Kompilasi Isomorfik Pug dan Kemas Kini DOM Berperingkat

Kompilasi templat Pug menjadi fungsi pemaparan HTML di bahagian pelayan dan modul kemas kini DOM berbutiran halus di bahagian pelayar. Output pelayar tidak mengandungi penghurai Pug, hanya bergantung pada masa jalan ringan.

## Penggunaan

Demo daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Templat Pug yang sama menjana HTML pelayan dan modul kemas kini berperingkat pelayar secara serentak
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Komponen', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Antara Muka

### ssrCompile

Import `ssrCompile` dan `ssrCompileFile` daripada `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` mengompilasi kod sumber Pug dan mengembalikan fungsi pemaparan `(...args) => html`. `filename` digunakan untuk menghurai `include` relatif, `basedir` ialah direktori asas untuk laluan termasuk, dan `param_li` menentukan nama parameter bagi fungsi pemaparan.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` membaca dan mengompilasi fail templat secara terus. Apabila `basedir` kosong, direktori fail templat akan digunakan.
- Parameter lalai ialah `['p', 's', 'c', 'h']`; data halaman boleh diperoleh dalam templat menggunakan `- const [...] = p`. Teks dan atribut dinamik di-escape secara automatik, manakala `!=` mengeluarkan HTML mentah. Sokongan disediakan untuk tag, atribut, syarat, `each` dan `include`.
- Fungsi yang dijana hanya bergantung pada fungsi bantuan masa jalan dan tidak memuatkan modul Pug. Kegagalan penghuraian templat mencetuskan `ERR_PUGC_PARSE`, manakala jenis nod yang belum disokong mencetuskan `ERR_PUGC_UNSUPPORTED`.

### domCompile

Import `domCompile` dan `domCompileFile` daripada titik masuk lalai `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` mengompilasi menjadi rentetan modul ESM yang berdiri
- Modul ini mengeksport secara lalai `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` ialah cebisan dokumen yang boleh disisip terus ke dalam halaman, `node_li` ialah nod rangka statik, `patch(...args)` mengemas kini teks, atribut, syarat dan senarai secara setempat, manakala `unmount()` membersihkan nod anak.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` membaca dan menyemak imbas fail templat; apabila `basedir` kosong, ia menggunakan direktori tempat templat berada.
- Selepas senarai disemak imbas, nod digunakan semula mengikut kekunci; tiada DOM maya, dan pada masa larasan hanya fungsi bantuan yang diimport.

### pugAstParse dan pugFileParse

Import `pugAstParse` dan `pugFileParse` daripada `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` menghurai rentetan kod sumber dan mengembangkan `include` melalui `pug-load`, lalu mengembalikan AST Pug yang telah diratakan; apabila penghuraian gagal, ia melontarkan `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` membaca dan menghurai fail templat; apabila `basedir` kosong, `pug-load` akan menggunakan direktori tempat templat berada.

### Bantuan atribut dan syarat

Import daripada `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escape teks dan nilai atribut HTML.
- `attrHtml(name, val)`: Menjana satu fragmen atribut HTML. `null`, `undefined` dan `false` mengembalikan rentetan kosong; `true` hanya mengeluarkan nama atribut; nilai lain di-escape dan ditulis dalam tanda petik dua.
- `attrParts(attr_li = [], strip_key = false)`: Memecahkan senarai atribut `{ name, val }` kepada fragmen statik dan ungkapan dinamik, lalu mengembalikan `[parts, dynamic_class_li]` sambil mengekalkan urutan atribut. `strip_key` akan melangkau atribut `key`.

Import `condChain(node)` daripada `@webc.site/pugc/analyze.js`: Mengembangkan nod syarat Pug bersarang kepada `[[test, block], ...]`; cawangan `else` terakhir menggunakan rentetan kosong sebagai ungkapan ujian.

### Masa larasan dan pemalar

- `@webc.site/pugc/rt.js` menyediakan `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` dan `$rmBlock` yang digunakan oleh produk penyemakan imbasan.
- `$tpl(html)` mengembalikan fungsi pengklonan cebisan; selepas dipanggil, ia mengembalikan `[frag, node_li]`. `$f(node)` dan `$n(node)` masing-masing membaca nod anak pertama dan nod saudara seterusnya. `$t(node, val)` mengemas kini teks, `$a(el, key, val)` mengemas kini atribut, `$cls(...parts)` menggabungkan nama kelas, `$c(el, val)` menetapkan `className`, dan `$h(el, html)` menetapkan HTML yang dipercayai.
- `$if(anchor, branch_li)` mengembalikan `[update, unmount]`, `update(index, arg_li)` menukar dan menggunakan semula cabang bersyarat pada kedudukan asal, setiap item dalam `branch_li` ialah fungsi yang mengembalikan contoh paparan. `$each(anchor, itemMake, keyFn)` mengembalikan `[update, unmount]`, `update(list, outer_li)` menggunakan semula item senarai mengikut kunci, `keyFn(item, index)` menggunakan indeks jika tidak dinyatakan. `$rmBlock(node_li, un_li)` melaksanakan fungsi pembersihan secara berurutan dan membuang senarai nod.
- `@webc.site/pugc/const.js` mengeksport `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` dan `VOID_TAG_SET`.
- Kod arahan kompilasi `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) dan `OP_EACH` (6) digunakan untuk menyampaikan representasi perantaraan antara `analyze.js` dan `dom.js`.
