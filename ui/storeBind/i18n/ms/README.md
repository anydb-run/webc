# Pautan dua hala antara storan tempatan dan status halaman

Dalam pelayar, ikat rentetan mengikut nama kekunci. Gunakan semula [store](https://webc.site/zh/ui/store) untuk membaca dan menulis localStorage, [rx](https://webc.site/zh/ui/rx) untuk menyegerakkan instans pada halaman yang sama, serta [dom](https://webc.site/zh/ui/dom) untuk berkongsi pendengaran storage merentasi tab.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` menerima nama kekunci bukan kosong dan fungsi kemas kini. Semasa pengikatan pertama, `apply(value)` dipanggil serta-merta. Jika tiada rekod atau storan tidak tersedia, rentetan kosong akan dihantar.
- `save(value)` menulis rentetan dan memaklumkan ikatan lain dengan nama yang sama, tanpa menulis semula kepada pihak yang memulakannya. Nilai yang berulang tidak akan dimaklumkan. Apabila modifikasi atau penghapusan rekod merentasi tab berlaku, kunci ini akan dibaca semula.
- Medan yang berbeza menggunakan nama kunci yang berbeza. Apabila storan tidak tersedia, instans yang telah dipasang pada halaman semasa masih boleh disegerakkan.
- `unbind()` memutuskan ikatan dan menyahaktifkan fungsi penulisan yang dikembalikan kali ini. Ia boleh dipanggil berulang kali.
