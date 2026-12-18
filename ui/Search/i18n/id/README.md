# Komponen Pencarian Panel Perintah Global

Tombol pencarian bulat dengan efek kaca buram dipadukan dengan panel filter pop-up, mendukung pintasan `/` dan `Cmd+K`, pembaruan sumber data pencarian secara otomatis tanpa refresh saat berganti bahasa, pemilihan dengan tombol panah atas/bawah pada keyboard, serta tata letak adaptif terhadap keyboard lunak di perangkat seluler.

## Contoh Penggunaan

```js
// Cara pertama: berikan (lang) => pemuat daftar, data diperbarui otomatis tanpa refresh saat bahasa diganti
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Cara kedua: gunakan $i18n untuk mendorong fungsi pemuatan terbaru secara aktif (berlaku langsung selama panel aktif)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parameter dan Ekspor

- Eksport default `Search(dom, source, pop_dom, onPick)`: memasang tombol pencarian dan pintasan global, mengembalikan `[setList, unmount]`, `setList(nextSource)` juga menerima fungsi pemuatan
- Eksport bernama `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: langsung menampilkan panel pencarian dan mengembalikan fungsi penutupan
- `source(lang)`: fungsi pemuatan yang mengembalikan daftar `[name, brief, href?]` atau Promise, otomatis dipanggil ulang saat bahasa diubah
