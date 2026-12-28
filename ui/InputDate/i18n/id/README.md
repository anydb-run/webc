# Tanggal, bulan, dan tahun dapat diketik secara manual atau dipilih dari kalender

Pilih presisi sesuai kebutuhan. Gunakan `InputDate` untuk tanggal keberangkatan, `InputMonth` untuk bulan penagihan, dan `InputYear` untuk tahun kelulusan. Bulan dan tahun tidak akan dilengkapi dengan hari atau bulan fiktif.

```js
const departure = InputDate(form)
departure.init('Tanggal keberangkatan')
```

## Input dan pemilihan

- Masukkan `20280229`, `2028/2/29`, atau `2028-2-29`. Setelah menekan Enter atau meninggalkan kotak input, formatnya akan diubah menjadi `2028-02-29`. Tanggal yang tidak valid akan tetap ditampilkan apa adanya dengan pesan peringatan. Tekan Esc untuk mengembalikan nilai valid terakhir.
- Klik kalender di sisi kanan atau tekan ↓ di dalam kotak input untuk membukanya. Klik tahun atau bulan di bagian atas untuk melompat ke pilihan tertentu, lalu gunakan tombol kiri dan kanan untuk berpindah halaman. Setiap minggu dimulai dari hari Senin.
- Gunakan tombol panah untuk berpindah di dalam sel tanggal, Page Up dan Page Down untuk berpindah halaman, serta Enter atau Spasi untuk memilih. Tekan Esc untuk menutup kalender; nilai yang telah dipilih tidak akan berubah selama proses penelusuran.
- Di bagian bawah, Anda dapat menghapus nilai atau memilih hari ini, bulan ini, atau tahun ini berdasarkan tanggal lokal perangkat.

## Presisi dan nilai yang dikembalikan

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Bulan penagihan')
bill.setVal('2026-06')
graduation.init('Tahun kelulusan')
graduation.setVal('2024')
```

- Modul yang sama secara default mengekspor `InputDate`, serta mengekspor secara bernama `InputMonth` dan `InputYear`. Ketiga entri tersebut menerima kontainer penempel dan `onChange(value)` opsional.
- Nilainya secara berurutan adalah `YYYY-MM-DD`, `YYYY-MM`, dan `YYYY`, dengan rentang tahun dari 0001 hingga 9999. Saat dihapus, nilainya menjadi `''`. Pemberitahuan hanya dikirim ketika nilai valid yang dikirimkan pengguna berubah.
- `init(label)` memperbarui label mengambang. Fungsi ini dapat dipanggil kembali saat beralih bahasa, dengan tetap mempertahankan posisi input, pemilihan, dan penelusuran.
- `setVal(text, notify = false)` menulis dan merapikan format. Mengembalikan `true` jika berhasil, dan `false` jika tidak valid (nilai lama tetap dipertahankan). Berikan `true` untuk memicu pemberitahuan saat nilai berubah.
- `getVal()` mengembalikan nilai valid terakhir yang dikirimkan. `input` adalah elemen input asli yang mendukung pengaturan `name`, `required`, dan `disabled`. Untuk membaca teks asli yang belum dikirimkan, gunakan `input.value`.
- `unmount()` menutup kalender, serta menghapus node dan listener.
