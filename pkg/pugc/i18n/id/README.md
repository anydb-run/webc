# Kompilasi Isomorfik Pug dan Pembaruan DOM Inkremental

Templat Pug dikompilasi menjadi fungsi render HTML sisi server dan modul pembaruan DOM granular sisi browser. Artefak browser tidak menyertakan parser Pug, hanya bergantung pada runtime ringan.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Templat Pug yang sama menghasilkan HTML sisi server sekaligus modul pembaruan inkremental sisi browser
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponen', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Antarmuka

### ssrCompile

Impor `ssrCompile` dan `ssrCompileFile` dari `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` mengompilasi kode sumber Pug dan mengembalikan fungsi render `(...args) => html`. `filename` digunakan untuk memproses `include` relatif, `basedir` adalah direktori dasar jalur inklusi, dan `param_li` menentukan nama parameter fungsi render.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` langsung membaca dan mengompilasi file templat. Jika `basedir` kosong, direktori tempat templat berada akan digunakan.
- Parameter defaultnya adalah `['p', 's', 'c', 'h']`. Dalam templat, gunakan `- const [...] = p` untuk mengambil data halaman. Teks dan atribut dinamis secara otomatis di-escape, sedangkan `!=` menghasilkan HTML mentah. Mendukung tag, atribut, kondisi, `each`, dan `include`.
- Fungsi yang dihasilkan hanya bergantung pada fungsi utilitas runtime dan tidak memuat modul Pug. Kegagalan penguraian templat memicu `ERR_PUGC_PARSE`, sedangkan jenis node yang belum didukung memicu `ERR_PUGC_UNSUPPORTED`.

### domCompile

Impor `domCompile` dan `domCompileFile` dari entri default `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` mengompilasi menjadi string modul ESM mandiri. `filename` dan `basedir` digunakan untuk memproses `include`, `rt_spec` menentukan spesifikasi modul runtime, dan `param_sig` menentukan tanda tangan parameter fungsi default yang diekspor modul.
- Modul secara default mengekspor `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` adalah fragmen dokumen yang dapat langsung disisipkan ke halaman, `node_li` adalah node kerangka statis, `patch(...args)` memperbarui teks, atribut, kondisi, dan daftar secara in-place, sedangkan `unmount()` membersihkan node anak.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` membaca dan mengompilasi file templat. Jika `basedir` kosong, direktori tempat templat berada akan digunakan.
- Setelah dikompilasi, daftar menggunakan kembali node berdasarkan kunci; tidak ada virtual DOM, runtime hanya mengimpor fungsi utilitas.

### pugAstParse dan pugFileParse

Impor `pugAstParse` dan `pugFileParse` dari `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` mengurai string kode sumber dan memperluas `include` melalui `pug-load`, lalu mengembalikan AST Pug yang telah diratakan. Jika penguraian gagal, memicu `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` membaca dan mengurai file templat. Jika `basedir` kosong, `pug-load` akan menggunakan direktori tempat templat berada.

### Utilitas Atribut dan Kondisi

Impor dari `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escape teks dan nilai atribut HTML.
- `attrHtml(name, val)`: Menghasilkan satu fragmen atribut HTML. `null`, `undefined`, dan `false` mengembalikan string kosong; `true` hanya menampilkan nama atribut; nilai lainnya di-escape dan ditulis dalam tanda kutip ganda.
- `attrParts(attr_li = [], strip_key = false)`: Memecah daftar atribut `{ name, val }` menjadi fragmen statis dan ekspresi dinamis, lalu mengembalikan `[parts, dynamic_class_li]` dengan urutan atribut tetap. `strip_key` akan melewatkan atribut `key`.

Impor `condChain(node)` dari `@webc.site/pugc/analyze.js`: Memperluas node kondisi Pug bersarang menjadi `[[test, block], ...]`. Cabang `else` terakhir menggunakan string kosong sebagai ekspresi pengujian.

### Runtime dan Konstanta

- `@webc.site/pugc/rt.js` menyediakan `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each`, dan `$rmBlock` yang digunakan oleh hasil kompilasi.
- `$tpl(html)` mengembalikan fungsi klon fragmen yang saat dipanggil akan mengembalikan `[frag, node_li]`. `$f(node)` dan `$n(node)` masing-masing membaca node anak pertama dan node saudara berikutnya. `$t(node, val)` memperbarui teks, `$a(el, key, val)` memperbarui atribut, `$cls(...parts)` menggabungkan nama kelas, `$c(el, val)` mengatur `className`, dan `$h(el, html)` mengatur HTML tepercaya.
- `$if(anchor, branch_li)` mengembalikan `[update, unmount]`, `update(index, arg_li)` beralih di posisi semula dan menggunakan kembali cabang kondisional, setiap item di `branch_li` adalah fungsi yang mengembalikan instansi render. `$each(anchor, itemMake, keyFn)` mengembalikan `[update, unmount]`, `update(list, outer_li)` menggunakan kembali item daftar berdasarkan kunci, `keyFn(item, index)` menggunakan indeks jika dihilangkan. `$rmBlock(node_li, un_li)` menjalankan fungsi pembersihan secara berurutan dan menghapus daftar node.
- `@webc.site/pugc/const.js` mengekspor `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC`, dan `VOID_TAG_SET`.
- Kode instruksi kompilasi `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）, dan `OP_EACH`（6） digunakan untuk meneruskan representasi perantara antara `analyze.js` dan `dom.js`.
