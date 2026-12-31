# Kotak pilihan negara atau rantau yang boleh dicari

Kembangkan senarai untuk memilih secara terus, atau masukkan nama dalam bahasa semasa, nama Inggeris, kod rantau dua aksara atau kod dail untuk menapis. Gunakan kekunci anak panah dan Enter untuk mengesahkan, Esc untuk membatalkan. Kotak input memaparkan nama yang dilokalkan, manakala panggilan balik mengembalikan kod rantau dua aksara yang stabil.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` secara lalai menyimpulkan rantau awal berdasarkan bahasa antara muka semasa. Apabila menukar bahasa, pilihan dan istilah carian yang sedang ditaip akan dikekalkan.
- `input` ialah kotak input asli. `getVal()` mengembalikan kod rantau yang telah disahkan. `isEditing()` menunjukkan sama ada carian sedang dijalankan.
- `setVal(code, notify = false)` mengemas kini pilihan, secara lalai tidak mencetuskan panggilan balik. `unmount()` membersihkan nod, pendengar dan langganan bahasa.
- Pemilih ini menggunakan semula interaksi papan kekunci dan bar tatal maya daripada [SelectSearch](https://webc.site/zh/ui/SelectSearch). Ia berkongsi data [country](https://webc.site/zh/ui/country) dengan [InputPhone](https://webc.site/zh/ui/InputPhone). Setiap rantau hanya dipaparkan sekali; rantau yang berkongsi kod dail yang sama boleh dipilih secara berasingan.
