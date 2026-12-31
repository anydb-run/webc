# Pustaka primitif DOM Web native yang minimalis

Kumpulan alat operasi DOM native peramban, pengikatan peristiwa, dan pembersihan idempoten tanpa dependensi pihak ketiga, menggantikan kode boilerplate buatan tangan dan kompatibel dengan pengujian DOM headless.

## Poin-poin Integrasi

Setelah membuat node, simpan fungsi unbind untuk setiap event dengan `$on`. Gunakan `$un(un_li, onDone)` untuk menggabungkannya menjadi satu fungsi uninstalasi; saat dieksekusi, fungsi-fungsi tersebut dilepaskan secara terbalik, lalu `onDone` dipanggil. Jika perlu mengganti tampilan lokal, `$unClear(un_li)` hanya mengosongkan daftar saat ini, dan pengumpulan masih dapat dilanjutkan setelahnya.

## Contoh penggunaan

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Konfirmasi')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Antarmuka yang diekspor

- Pembuatan node: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (mengatur `type="button"` secara otomatis), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Operasi baca-tulis node: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operasi pohon: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Peristiwa dan pembersihan: `$on(el, evt, fn, opt)` (mendukung pemetaan `tap -> click` dan pendengaran guliran pasif), `$hub(target, evt, fn)` (berbasis `WeakMap + Set` untuk berbagi satu pendengar native per peristiwa berdasarkan target dan otomatis melepas ikatan saat kembali ke nol), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` mengembalikan fungsi uninstalasi yang dapat dipanggil berulang kali. Pada uninstalasi pertama, fungsi pembersihan dieksekusi secara terbalik terlebih dahulu, lalu node root dihapus.
- `$trimChildren(el, count)` mempertahankan `count` elemen anak pertama dan menghapus elemen berlebih di bagian akhir. Setelah daftar diperbarui, node yang sudah ada dapat digunakan kembali.
- `$onEsc(el, close, enabled?)` mencegah propagasi saat tombol Esc dilepas dan memanggil `close()`; diabaikan selama pengguna sedang mengetik di input method. Jika fungsi pengecekan diteruskan, penanganan hanya dilakukan saat `enabled()` bernilai true; selain itu, lapisan luar tetap dapat merespons. Mengembalikan fungsi unbind.
- `resizeBind` diimpor secara default dari `dom/resize.js`. `resizeBind(resize, ...el_li)` menggunakan satu `ResizeObserver` yang sama untuk memantau beberapa node, dan mengembalikan fungsi untuk menghentikan pemantauan.
- Impor bernama `watchLayout` dari `dom/resize.js`. `watchLayout(onChange, ...el_li)` memantau perubahan ukuran elemen sekaligus peristiwa selesai memuat `document.fonts`, dan mengembalikan fungsi pembersihan idempoten.
- Impor bernama `onDetach` dan `onLeave` dari `dom/detach.js`. `onDetach(el, onRemove)` memanggil callback sekali melalui `MutationObserver` bersama yang dimuat secara lazy ketika node terpasang terlepas dari dokumen; `onLeave(el, onRemove)` menggabungkan unmount node dan `pagehide` halaman non-BFCache, menjamin hanya dipicu sekali.

## Gulir, Tunggu, dan Penutupan Berlapis

- Import default `pointOn` dari `dom/point.js`. `pointOn(document, fn)` berlangganan pergerakan pointer di seluruh halaman. Mengganti `document` dengan elemen tertentu memungkinkan penerimaan hanya pergerakan pada elemen tersebut dan node turunannya. Seluruh halaman berbagi sumber input yang sama. Saat event pointer native didukung, pendengaran hanya dilakukan sekali; di lingkungan lain, lapisan bersama mengonversi input mouse dan sentuhan secara seragam. Callback membaca koordinat, ID pointer, tipe, dan elemen target yang sama. Fungsi yang dikembalikan dari pemanggilan untuk berhenti berlangganan, dan listener dilepaskan ketika pelanggan terakhir keluar.
- `$lang(el)` membaca tag bahasa dari elemen itu sendiri atau nenek moyang terdekat. Mengembalikan `undefined` jika tidak ada deklarasi atau tag kosong, cocok untuk diteruskan ke tokenizer.
- `$pointX(rect, event, width = 1)` dan `$pointY(rect, event, height = 1)` langsung menggunakan rect yang sudah diukur, mengembalikan koordinat horizontal atau vertikal secara terpisah tanpa membaca ulang layout.
- `$point(el, event, width = 1, height = 1)` mengubah posisi kursor menjadi `[x, y]` di dalam elemen. Secara default mengembalikan posisi relatif; jika lebar dan tinggi gambar asli diteruskan, diperoleh koordinat gambar. Nilai desimal dan posisi yang melewati batas tetap dipertahankan agar perhitungan saat menyeret dapat berjalan berkelanjutan.
- `$motionReduce()` mengembalikan objek media query untuk preferensi sistem "kurangi efek dinamis". Baca `.matches` untuk mengetahui pengaturan saat ini, dan dengarkan `change` untuk merespons perubahan. Jika lingkungan tidak menyediakan `matchMedia`, fungsi ini mengembalikan `undefined`.
- `$reveal(view, item, block = 'nearest')` hanya menggulir kontainer vertikal yang ditentukan agar opsi saat ini masuk ke area pandang. Jika `'center'` diteruskan, opsi akan diposisikan di tengah. Cocok untuk menu, hasil pencarian, dan daftar drop-down.
- `$busy(el, active)` mengatur atau menghapus `aria-busy`. `$loadBox(host, target?)` menambahkan animasi tunggu [Load](https://webc.site/zh/ui/Load) di dalam host dan mengembalikan node placeholder. Secara default, node placeholder ditandai sebagai sibuk; jika `target` diteruskan, yang ditandai adalah kontainer tersebut. Setelah pemuatan selesai, node placeholder dihapus dan status kontainer luar dibersihkan dengan `$busy(target, false)`.
- `$loadWait(task, signal)` menampilkan `Load` mengambang saat menunggu modul pop-up dan mengembalikan hasil tugas asli. Sebelum digunakan, impor `../Load/_.js`. Animasi dihapus saat tugas selesai atau saat sinyal pembatalan diterima. Impor dinamis tetap akan selesai; sebelum dipasang, periksa `signal.aborted`.
- `layerBind` diimpor secara default dari `dom/layer.js`. Saat lapisan mengambang dibuka, panggil `layerBind(mask, close)`; saat ditutup atau di-uninstalasi, jalankan fungsi pembersihan yang dikembalikan. [Box](https://webc.site/zh/ui/Box) dan [Side](https://webc.site/zh/ui/Side) berbagi urutan penutupan yang sama; tombol Esc hanya menangani lapisan mengambang yang terakhir dibuka setiap kali. Jika `close` dihilangkan, lapisan tersebut terkunci agar tidak menutup lapisan di bawahnya secara tidak sengaja.
