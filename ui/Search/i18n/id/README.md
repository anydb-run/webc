# Komponen Pencarian Panel Perintah Global

Tombol pencarian bulat dengan efek kaca buram dipadukan dengan panel filter pop-up, mendukung pintasan `/` dan `Cmd+K`, pembaruan sumber data pencarian secara otomatis tanpa refresh saat berganti bahasa, pemilihan dengan tombol panah atas/bawah pada keyboard, serta tata letak adaptif terhadap keyboard lunak di perangkat seluler.

## Poin-poin integrasi

Buka panel untuk mulai mengetik. Komponen akan memuat modul daftar pencarian dan data secara bersamaan. Saat menunggu, akan ditampilkan `Load`; jika gagal, Anda dapat mencoba lagi. Saat hasil dipilih, `onPick(item)` akan menerima entri lengkap, dan aplikasi yang menentukan cara menavigasinya. Jika hanya ingin membuka panel sekali, panggil `searchOpen` dan simpan fungsi penutup yang dikembalikannya.

## Contoh Penggunaan

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Jika data berasal dari kamus komponen, Anda dapat langsung menginisialisasinya di dalam callback kamus. Saat bahasa berubah, panggil kembali `init`. Panel yang sudah terbuka akan menyegarkan hasilnya dengan daftar baru sambil tetap mempertahankan kata pencarian.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Saat menutup halaman, panggil `un_i18n()` terlebih dahulu untuk membatalkan langganan eksternal, lalu panggil `unmount()` untuk menutup panel dan melepaskan pintasan keyboard.

## Parameter dan Ekspor

- Panggil `Search(dom, pop_dom, onPick?)` untuk memasang tombol pencarian dan pintasan keyboard; fungsi ini mengembalikan `[init, unmount]`. Gunakan `init(sourceGet)` untuk mengatur atau mengganti fungsi pemuatan.
- Eksport dengan nama `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: langsung memunculkan panel pencarian dan mengembalikan fungsi penutup
- `sourceGet(lang, signal)` menerima kode bahasa dan sinyal pembatalan opsional, lalu mengembalikan array entri atau Promise yang akan direalisasikan menjadi array tersebut. Setiap entri berbentuk `[name, brief, href?]`, yaitu nama, ringkasan, dan tautan opsional. Jika tidak ada hasil, kembalikan `[]`. Saat bahasa diubah, sumber data diganti, atau panel ditutup, sinyal lama akan dibatalkan; hasil yang datang terlambat tidak akan menimpa daftar baru.
- `onPick(item)` menerima entri lengkap yang dipilih dan tidak perlu mengembalikan nilai. Komponen akan langsung menutup panel setelah fungsi ini dipanggil.
