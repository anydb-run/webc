# Kartu dan Daftar Kaca Buram Mulus

Kartu tautan/operasi bertekstur kaca semi-transparan serta daftar grid adaptif; saat di-hover, panah tipis muncul di sisi kanan dan mendukung penyorotan status aktif.

## Poin-poin integrasi

Gunakan `Card(dom)` untuk memasang, lalu gunakan `init(item_li, index?)` untuk menampilkan tautan biasa; browser akan menangani pengalihan. Setelah meneruskan `onPick(item, index)`, klik akan terlebih dahulu mengubah item yang dipilih, kemudian meneruskan entri asli dan indeksnya ke callback untuk ditangani oleh aplikasi. Gunakan `setActive(-1)` untuk menghapus sorotan, dan panggil `unmount()` saat meninggalkan halaman.

## Contoh Penggunaan

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponen salin sekali klik', '/Copy']], 0)
```

## Parameter dan Ekspor

- `Card(dom, onPick?)` mengembalikan `[init, setActive, unmount]`. Setiap item berbentuk `[name, brief, href?]`. Jika indeks tidak disertakan saat memanggil `init`, posisi pilihan yang masih valid akan tetap dipertahankan.
- Ekspor bernama `cardOne(dom, name, brief, href, onTap)`: memasang satu kartu dan mengembalikan `unmount()`
- `.Card > .Name` menggunakan tata letak fleksibel horizontal dan mengizinkan baris baru, agar label status dapat ditampilkan berdampingan di sebelah judul
- `.Card.Draft`: varian status draf, menggunakan garis tepi tipis putus-putus berwarna amber dan latar kaca hangat terang, untuk membedakan item yang belum dipublikasikan dalam mode pengembangan
