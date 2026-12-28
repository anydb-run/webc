# Navigasi garis masa kad tarikh kumpulan tahun

Senarai kad tarikh yang dikumpulkan mengikut tahun untuk senarai artikel blog dan log versi; pada desktop, ia menjadi bar sisi melekat, manakala pada skrin sempit (`<= 860px`), ia kembali menjadi senarai biasa selebar halaman. Menyokong pemaparan CSR dan penghidratan statik SSG.

## Perkara Penting untuk Integrasi

Garis masa menggunakan senarai berkumpulan sebagai sumber data. Selepas `onPick(href, name)` dihantar, aplikasi mengendalikan peralihan. `init(title, group_li)` mengemas kini tajuk, kumpulan tahun dan jumlah keseluruhan secara serentak. `setActive(indexOrHref)` mengemas kini item semasa secara berasingan. Halaman statik hanya perlu memanggil `timelineHydrate(root)` untuk mengambil alih penapisan tag.

## Contoh penggunaan

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Pelancaran Enjin', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Penghidratan progresif DOM statik (memasang penapis lungsur turun tag)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameter dan eksport

- `Timeline(dom, onPick = null, extraRender = null)` mengembalikan `[init, setActive, unmount]`.
- `init(title, group_li)` mengemas kini tajuk, kumpulan dan kuantiti. Setiap kumpulan ialah `[Tahun, Senarai Artikel]`, dan setiap artikel ialah `[Tajuk, Tarikh, Pautan, Sama ada Dipilih, Tarikh ISO]`; pautan lalai ialah rentetan kosong, pilihan lalai ialah palsu, dan jika tarikh ISO ditinggalkan, teks tarikh yang dipaparkan akan digunakan.
- `setActive(indexOrHref)` mengemas kini item semasa berdasarkan indeks bermula dari sifar atau alamat pautan. Selepas `onPick(href, name)` dihantar, klik pada kad akan menghalang peralihan asli dan memanggil fungsi balik; selepas fungsi balik kembali, aplikasi menentukan navigasi.
- `extraRender(act)` menerima nod kawasan operasi semasa pemasangan kali pertama, boleh menambah butang atau komponen dan mengembalikan fungsi pembersihan.
- Eksport bernama `timelineHydrate(root)`: menghidratkan menu lungsur `.TagFilter` yang dihasilkan terus oleh SSR kepada `ui/TagFilter`, menyembunyikan kad yang tidak sepadan dan tahun kosong berdasarkan `data-tag` kad, serta mengembalikan fungsi nyahpasang.
