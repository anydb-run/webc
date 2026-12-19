# Tombol alih bahasa dan pop-up pemilihan gulir virtual

Integrasikan daftar bahasa `@i18n.site/lang`, lalu kombinasikan dengan `Box` dan `Scroll` untuk menyediakan pengalaman beralih bahasa tanpa menyegarkan halaman.

Setelah tombol diklik, `Load` akan muncul terlebih dahulu, lalu daftar bahasa dan komponen gulir akan dimuat. Anda dapat menutupnya saat menunggu, dan jika pemuatan gagal, Anda dapat mencoba lagi di dalam jendela pop-up.

## Poin integrasi

Untuk memulai aplikasi kustom, impor dan panggil `init(lang_li, from_lang, initial)` dari `ui/$i18n/_.js` terlebih dahulu. `I18n(dom)` secara default menggunakan daftar bahasa saat runtime. Anda dapat menentukan `code_li` untuk membatasi cakupannya. Saat sebuah pilihan dipilih, komponen akan memanggil `setLang(code)` terlebih dahulu, lalu menjalankan `onPick(code)` yang bersifat opsional. Bagian ini cocok untuk memperbarui alamat.

## Contoh penggunaan

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Deskripsi antarmuka

- Secara default mengekspor `I18n(dom, code_li, pop_dom, onPick)`: memasang tombol ikon bahasa dan mengembalikan `unmount()`
- Ekspor bernama `i18nOpen(pop_dom, code_li, onPick, onClose)` langsung menampilkan jendela pemilihan bahasa dan mengembalikan fungsi penutup. Contohnya: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
