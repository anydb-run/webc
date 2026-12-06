# Komponen Pencarian Panel Perintah Global

Tombol pencarian kaca buram berbentuk lingkaran yang dipadukan dengan panel filter pop-up, mendukung pintasan `/` dan `Cmd+K`, pemilihan dengan panah atas-bawah di keyboard, serta tata letak adaptif untuk keyboard lunak di perangkat seluler.

## Contoh Penggunaan

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Salin komponen dengan satu klik', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameter dan Ekspor

- Eksport default `Search(dom, listGet, pop_dom, onPick)`: memasang tombol pencarian dan pintasan global, mengembalikan `unmount()`
- Eksport bernama `searchOpen(pop_dom, listGet, onPick, onClose)`: langsung menampilkan panel pencarian dan mengembalikan fungsi penutupan
- `listGet`: mendukung array atau fungsi sinkron/asinkron yang mengembalikan daftar `[name, brief, href?]`
