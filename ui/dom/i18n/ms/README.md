# Pustaka primitif DOM Web asli yang minimal

Set alat operasi DOM asli pelayar, pengikatan peristiwa dan pembersihan idempoten tanpa kebergantungan pihak ketiga, menggantikan kod boilerplate tulisan tangan dan serasi dengan ujian DOM tanpa kepala.

## Perkara Penting untuk Sambungan

Setelah nod dicipta, gunakan `$on` untuk menyimpan fungsi nyahikat bagi setiap peristiwa. Gunakan `$un(un_li, onDone)` untuk menggabungkannya menjadi satu fungsi nyahpasang; apabila dilaksanakan, ia dilepaskan mengikut urutan terbalik, kemudian panggil `onDone`. Apabila paparan setempat perlu diganti, `$unClear(un_li)` hanya mengosongkan senarai semasa, dan pengumpulan masih boleh diteruskan.

## Contoh penggunaan

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Sahkan')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Antara muka eksport

- Ciptaan nod: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (tetapan automatik `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Bacaan dan penulisan nod: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operasi pepapan: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Peristiwa dan pembersihan: `$on(el, evt, fn, opt)` (menyokong pemetaan `tap -> click` dan pendengaran tatalan pasif), `$hub(target, evt, fn)` (berdasarkan `WeakMap + Set` untuk berkongsi satu pendengar asli tunggal bagi peristiwa mengikut sasaran dan menyahikat secara automatik apabila kiraan kembali sifar), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` mengembalikan fungsi nyahpasang yang boleh dipanggil berulang kali. Semasa nyahpasang kali pertama, fungsi pembersihan dilaksanakan mengikut urutan terbalik terlebih dahulu, kemudian nod akar dialih keluar.
- `$trimChildren(el, count)` mengekalkan `count` subelemen pertama dan mengalih keluar elemen berlebihan di hujung. Selepas senarai dikemas kini, nod sedia ada boleh digunakan semula.
- `$onEsc(el, close, enabled?)` menghalang gelembung dan memanggil `close()` apabila Esc dilepaskan, tetapi mengabaikannya semasa kaedah input sedang membentuk aksara. Apabila fungsi penentu dihantar, ia hanya diproses jika `enabled()` bernilai benar; jika tidak, lapisan luar terus bertindak balas. Mengembalikan fungsi nyahikat.
- Import lalai `resizeBind` daripada `dom/resize.js`. `resizeBind(resize, ...el_li)` menggunakan satu `ResizeObserver` yang sama untuk memantau beberapa nod, dan mengembalikan fungsi untuk memutuskan pemantauan.
- Impor berstruktur `watchLayout` dari `dom/resize.js`. `watchLayout(onChange, ...el_li)` memantau perubahan saiz elemen dan peristiwa selesai memuatkan `document.fonts` secara serentak, serta mengembalikan fungsi pembersihan idempoten.
- Import bernama `onDetach` dan `onLeave` dari `dom/detach.js`. `onDetach(el, onRemove)` memanggil semula sekali sahaja melalui `MutationObserver` bersama yang dimuatkan secara malas apabila nod yang telah dipasang terlepas daripada dokumen; `onLeave(el, onRemove)` menggabungkan penanggalan nod dan `pagehide` halaman bukan BFCache, memastikan ia hanya dipicu sekali.

## Skrol, Penantian, dan Penutupan Berperingkat

- Dari `dom/point.js`, import lalai `pointOn`. `pointOn(document, fn)` melanggan pergerakan pointer seluruh halaman. Melewatkan elemen sebagai pengganti `document` hanya menerima pergerakan pada elemen tersebut dan node anak. Seluruh halaman berkongsi sumber input yang sama. Apabila pemakluman pointer asal disokong, pendengaran dilakukan hanya sekali; dalam persekitaran lain, lapisan bersama menukarkan input tetikus dan sentuhan secara seragam. Callback membaca set koordinat, nombor pointer, jenis, dan elemen sasaran yang sama. Fungsi yang dipulangkan oleh panggilan membatalkan langganan; apabila pelanggan terakhir keluar, pendengaran dilepaskan.
- `$lang(el)` membaca label bahasa bagi elemen itu sendiri atau elemen induk terdekat. Apabila tiada pengisytiharan atau label kosong, nilai yang dikembalikan ialah `undefined`, sesuai dihantar kepada pembahagi token.
- `$pointX(rect, event, width = 1)` dan `$pointY(rect, event, height = 1)` menggunakan petak yang telah diukur secara langsung dan mengembalikan koordinat mendatar atau menegak secara berasingan, tanpa membaca semula susun atur.
- `$point(el, event, width = 1, height = 1)` menukar kedudukan penunjuk kepada `[x, y]` dalam elemen. Secara lalai, ia mengembalikan kedudukan relatif; dengan menghantar lebar dan tinggi imej asal, koordinat imej boleh diperoleh. Nilai perpuluhan dan nilai melebihi had dikekalkan untuk memudahkan pengiraan berterusan semasa diseret.
- `$motionReduce()` mengembalikan objek pertanyaan media bagi tetapan sistem "kurangkan kesan pergerakan". Baca `.matches` untuk mendapatkan tetapan semasa, dan dengar `change` untuk bertindak balas terhadap perubahan. Jika persekitaran tidak mempunyai `matchMedia`, ia mengembalikan `undefined`.
- `$reveal(view, item, block = 'nearest')` hanya menggilir bekas menegak yang ditentukan untuk membawa pilihan semasa ke kawasan boleh lihat. Hantar `'center'` untuk menengahkan pilihan tersebut. Sesuai untuk menu, hasil carian, dan senarai juntai bawah.
- `$busy(el, active)` menetapkan atau membuang `aria-busy`. `$loadBox(host, target?)` menambah animasi penantian [Load](https://webc.site/zh/ui/Load) di dalam hos dan mengembalikan nod pemegang tempat. Secara lalai, nod pemegang tempat ditandakan sebagai sibuk; apabila `target` dihantar, bekas tersebut yang ditandakan. Apabila pemuatan selesai, nod pemegang tempat dialih keluar dan `$busy(target, false)` digunakan untuk membersihkan keadaan bekas luar.
- `$loadWait(task, signal)` memaparkan `Load` terapung semasa menunggu modul tetingkap timbul, dan mengembalikan hasil tugas asal. Sebelum digunakan, import `../Load/_.js`. Animasi dialih keluar apabila tugas selesai atau isyarat pembatalan diterima. Import dinamik tetap akan selesai; sebelum dipasang, periksa `signal.aborted`.
- Import lalai `layerBind` daripada `dom/layer.js`. Apabila lapisan terapung dibuka, panggil `layerBind(mask, close)`; apabila ditutup atau dinyahpasang, laksanakan fungsi pembersihan yang dikembalikan. [Box](https://webc.site/zh/ui/Box) dan [Side](https://webc.site/zh/ui/Side) berkongsi urutan penutupan yang sama; setiap kali Esc ditekan, hanya lapisan terapung yang terakhir dibuka akan diproses. Jika `close` dikecualikan, lapisan tersebut dikunci supaya lapisan di bawah tidak tertutup secara tidak sengaja.
