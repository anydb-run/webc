# Boleh ketik atau pilih tarikh, bulan dan tahun dari kalendar

Pilih tahap ketepatan mengikut keperluan. Gunakan `InputDate` untuk tarikh berlepas, `InputMonth` untuk bulan invois, dan `InputYear` untuk tahun graduasi. Bulan dan tahun tidak dilengkapi hari atau bulan yang tidak wujud.

```js
const departure = InputDate(form)
departure.init('Tarikh Berlepas')
```

## Input dan Pemilihan

- Ketik `20280229`, `2028/2/29` atau `2028-2-29`, selepas tekan Enter atau keluar kotak input, paparan diseragamkan kepada `2028-02-29`. Tarikh yang tidak sah dipertahankan dalam bentuk asal dengan makluman, tekan Esc untuk memulihkan nilai sah terakhir.
- Klik kalendar di sebelah kanan atau tekan ↓ dalam kotak input untuk melapikkannya. Klik tahun atau bulan di bahagian atas untuk melangkau pilihan, butang kiri dan kanan untuk tukar halaman. Setiap minggu bermula pada hari Isnin.
- Gunakan kekunci arah untuk bergerak dalam petak tarikh, Page Up dan Page Down untuk tukar halaman, Enter atau Ruang untuk memilih. Tekan Esc untuk menutup, nilai yang dipilih tidak berubah semasa pelayaran.
- Di bahagian bawah boleh dikosongkan, atau pilih hari ini, bulan ini, atau tahun ini mengikut tarikh tempatan peranti.

## Ketepatan dan Nilai Pulang

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Bulan Invois')
bill.setVal('2026-06')
graduation.init('Tahun Graduasi')
graduation.setVal('2024')
```

- Modul yang sama mengekspor secara lalai `InputDate`, dan mengekspor ternama `InputMonth` serta `InputYear`. Ketiga-tiga titik masuk menerima kontena pemasangan dan `onChange(value)` yang tidak wajib.
- Nilai masing-masing ialah `YYYY-MM-DD`, `YYYY-MM`, `YYYY`, julat tahun 0001 hingga 9999. Apabila dikosongkan, nilainya ialah `''`. Notifikasi hanya diberikan apabila nilai sah yang dihantar oleh pengguna berubah.
- `init(label)` kemas kini label terapung. Apabila menukar bahasa, boleh dipanggil semula, dengan mengekalkan input, pilihan, dan kedudukan pelayaran.
- `setVal(text, notify = false)` menulis dan menormalisasi format. Berjaya mengembalikan `true`, tidak sah mengembalikan `false` dan mengekalkan nilai asal. Menjalankan `true` akan memaklumkan apabila nilai berubah.
- `getVal()` mengembalikan nilai sah terakhir yang dihantar. `input` ialah kotak input asli, menyokong tetapan `name`, `required`, `disabled`. Untuk membaca teks asal yang tidak dihantar, gunakan `input.value`.
- `unmount()` menutup kalendar, membuang nod dan pendengar.
