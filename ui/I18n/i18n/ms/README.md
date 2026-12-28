# Butang untuk menukar bahasa dan tetingkap timbul bagi pilihan tatalan maya

Bersepadu dengan senarai bahasa `@i18n.site/lang`, digabungkan dengan `Box` dan `Scroll` untuk menyediakan pengalaman penukaran bahasa tanpa menyegarkan semula halaman.

Selepas butang diklik, `Load` akan dipaparkan dahulu, kemudian senarai bahasa dan komponen tatalan akan dimuatkan. Semasa menunggu, tetingkap ini boleh ditutup; jika pemuatan gagal, anda boleh cuba semula dalam tetingkap tersebut.

## Perkara Penting untuk Integrasi

Titik masuk aplikasi tersuai perlu mengimport dan memanggil `init(lang_li, from_lang, initial)` daripada `ui/$i18n/_.js` terlebih dahulu. `I18n(dom)` secara lalai menggunakan senarai bahasa masa jalan. Menentukan `code_li` boleh mengehadkan skop. Apabila sesuatu pilihan dipilih, komponen akan memanggil `setLang(code)` dahulu, kemudian melaksanakan `onPick(code)` (pilihan), sesuai untuk mengemas kini alamat di sini.

## Contoh penggunaan

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Penerangan antara muka

- Eksport lalai `I18n(dom, code_li, pop_dom, onPick)`: memasang butang ikon bahasa dan mengembalikan `unmount()`
- Eksport bernama `i18nOpen(pop_dom, code_li, onPick, onClose)` memaparkan tetingkap pemilihan bahasa secara terus dan mengembalikan fungsi penutupan. Contoh: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
