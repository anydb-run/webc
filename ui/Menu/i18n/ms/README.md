# Menu navigasi panel sisi kabur jenis siling

Panel navigasi atas-sisi kaca cecair lancar (tanpa bayang luar), melalui `var(--nav-top, 68px)` ia terpadu dengan lancar untuk mengecil/menunjuk bar navigasi atas, menetapkan kedudukan dan mengehadkan ketinggian kawasan paparan; ia dilengkapi dengan garisan pemisah tajuk, inden berbilang peringkat (`.L3`) dan bar penunjuk biru di sebelah kiri untuk status semasa, serta menyokong pemaparan dinamik CSR dan penghidratan progresif SSG.

## Perkara Penting Integrasi

Hantar senarai `[label, href, active, level]` untuk mengekalkan kelakuan asal pautan. Untuk navigasi dalam tapak, hantar `onPick(href, index, label)`; item yang dipilih akan dikemas kini terlebih dahulu. Menu statik sedia ada boleh diikat terus menggunakan `menuHydrate`. Apabila dinyahpasang, panggil fungsi pembersihan yang sepadan.

## Contoh penggunaan

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumen', [
  ['Permulaan Pantas', '#start', true],
  ['Struktur Direktori', '#tree', false, 3]
])

// Pemaparan DOM statik dengan penghidratan progresif
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameter dan eksport

- `Menu(dom, onPick = null, cls = '')` memasang bar sisi dan mengembalikan `{ root, init, setActive, unmount }`. `cls` ditambah pada nama kelas nod akar.
- `init(title, item_li)` mengemas kini tajuk dan senarai pautan secara serentak. Setiap item ialah `[label, href, active?, level?]`. Jika `level` lebih besar daripada 2, kelas inden seperti `.L3` akan digunakan; jika ditinggalkan, ia dianggap sebagai item tahap pertama. Jika tajuk ialah rentetan kosong, bar tajuk akan disembunyikan.
- `setActive(indexOrHref)` mengemas kini item semasa berdasarkan indeks yang bermula dari sifar atau alamat pautan, kemudian menatal ke kedudukan yang boleh dilihat.
- Selepas menghantar `onPick(href, index, label)`, sebelum pautan diklik, item semasa akan dikemas kini, laluan asal akan dihalang, dan fungsi balik akan dipanggil. Selepas fungsi balik selesai, aplikasi akan menentukan navigasi.
- Eksport bernama `menuHydrate(root, onPick = null)`: mengambil alih nod `.Menu` yang telah dipra-paparan secara terus dan mengembalikan `[setActive, unmount]`. Jika nod kekurangan `.MenuList`, fungsi operasi kosong akan dikembalikan.
