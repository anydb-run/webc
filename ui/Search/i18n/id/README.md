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

// Cara kedua: bekerja sama dengan $i18n untuk secara aktif mendorong daftar terbaru (langsung berlaku selama panel terbuka)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameter dan Ekspor

- Ekspor default `Search(dom, source, pop_dom, onPick)`: memasang tombol pencarian dan pintasan global, mengembalikan `[setList, unmount]`
- Ekspor bernama `searchOpen(pop_dom, source, onPick, onClose)`: langsung memunculkan panel pencarian dan mengembalikan fungsi penutup
- `source`: mendukung array daftar `[name, brief, href?]` atau fungsi pemuatan dinamis `(lang) => list | Promise<list>`
