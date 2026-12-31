# Mengikat penyimpanan lokal dan status halaman secara dua arah

Di peramban, ikat string berdasarkan nama kunci. Gunakan kembali [store](https://webc.site/zh/ui/store) untuk membaca dan menulis localStorage, [rx](https://webc.site/zh/ui/rx) untuk menyinkronkan instans di halaman yang sama, serta [dom](https://webc.site/zh/ui/dom) untuk berbagi pendengaran storage lintas tab.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` menerima nama kunci yang tidak kosong dan fungsi pembaruan. Saat pengikatan pertama kali, `apply(value)` langsung dipanggil. Jika tidak ada catatan atau penyimpanan tidak tersedia, string kosong diteruskan.
- `save(value)` menulis string dan memberi tahu pengikatan lain dengan nama kunci yang sama, tanpa menulis kembali ke sumber. Nilai yang sama tidak memicu pemberitahuan. Saat catatan diubah atau dihapus dari tab lain, kunci tersebut dibaca ulang.
- Gunakan nama kunci yang berbeda untuk field yang berbeda. Saat penyimpanan tidak tersedia, instans yang sudah terpasang di halaman saat ini tetap dapat disinkronkan.
- `unbind()` melepaskan pengikatan dan menonaktifkan fungsi penulisan yang dikembalikan kali ini. Dapat dipanggil berulang.
