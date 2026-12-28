# Kotak Pilihan Negara atau Wilayah yang Dapat Dicari

Buka daftar untuk memilih langsung, atau ketik nama dalam bahasa saat ini, nama Inggris, kode wilayah dua huruf, atau kode negara telepon untuk memfilter. Gunakan tombol panah dan Enter untuk mengonfirmasi, Esc untuk membatalkan. Kotak input menampilkan nama yang sudah dilokalisasi; callback mengembalikan kode wilayah dua huruf yang stabil.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` secara default menyimpulkan wilayah awal berdasarkan bahasa antarmuka saat ini. Saat mengganti bahasa, opsi dan kata pencarian yang sedang diketik tetap dipertahankan.
- `input` adalah kotak input bawaan. `getVal()` mengembalikan kode wilayah yang telah dikonfirmasi. `isEditing()` menandakan sedang dalam proses pencarian.
- `setVal(code, notify = false)` memperbarui pilihan, secara default tidak memicu callback. `unmount()` membersihkan node, listener, dan langganan bahasa.
- Komponen pemilih ini menggunakan interaksi keyboard dan scrollbar virtual dari [SelectSearch](https://webc.site/zh/ui/SelectSearch). Komponen ini juga berbagi data [country](https://webc.site/zh/ui/country) dengan [InputPhone](https://webc.site/zh/ui/InputPhone). Setiap wilayah hanya ditampilkan sekali, dan wilayah yang berbagi kode area yang sama tetap dapat dipilih secara terpisah.
