# Kotak input nomor ponsel dengan pencarian kode negara/wilayah

Gunakan [SelectSearch](https://webc.site/zh/ui/SelectSearch) untuk memfilter berdasarkan kode area, nama wilayah dalam bahasa saat ini, nama bahasa Inggris, atau kode wilayah dua digit. Pilih dengan tombol panah atas/bawah, tekan Enter untuk mengonfirmasi, dan Esc untuk membatalkan. Anda juga dapat menempelkan nomor lengkap berawalan plus di kolom nomor ponsel.

```js
const phone = InputPhone(form)
phone.init('Nomor Ponsel')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Nomor Ponsel', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Parameter ketiga dari `InputPhone(dom, value = '', selected = '')` menentukan wilayah dan kode area. Nilai awal dapat berupa nomor lokal atau nomor lengkap berawalan +; nomor lengkap dipecah berdasarkan kode area terpanjang.
- `init(label, hint?)` memperbarui label dan petunjuk nomor ponsel secara langsung. Saat bahasa antarmuka diubah, nama wilayah diperbarui oleh `Intl.DisplayNames` peramban.
- `input` adalah kotak input nomor lokal. Perubahan kode area juga memicu peristiwa `input` pada kotak input ini.
- `number()` mengembalikan string nomor berawalan plus dengan kode area, tanpa spasi, kurung, dan tanda hubung, tetapi tetap mempertahankan nol di depan. Jika kode area tidak valid, nomor lokal kosong, berisi karakter non-angka, atau total digit melebihi 15, string kosong dikembalikan. Aturan penomoran di setiap wilayah diverifikasi oleh pihak bisnis.
- `selection()` mengembalikan pengidentifikasi opsi yang terdiri dari kode wilayah dan kode area, misalnya `CA+1`. Saat komponen dipasang ulang, nilai ini dapat diteruskan kembali untuk membedakan wilayah yang berbagi kode area yang sama.
- `preference()` mengembalikan pengidentifikasi wilayah yang telah dipilih; saat penentuan otomatis, string kosong dikembalikan. Saat komponen dipasang ulang, nilai ini dapat diteruskan kembali untuk mempertahankan perilaku pencocokan otomatis.
- `unmount()` menutup dropdown, melepaskan ikatan penyimpanan, serta menghapus node, listener, dan langganan bahasa.

## Kode area default dan memori lokal

Saat nomor dan wilayah awal tidak ditentukan, sistem terlebih dahulu membaca catatan dengan nama yang sama. Jika tidak ada catatan, sistem menggunakan `LANG` dari bahasa saat ini pada [$i18n](https://webc.site/zh/ui/$i18n) dan menyimpulkan wilayah yang umum digunakan melalui [country](https://webc.site/zh/ui/country). Misalnya, `zh` memilih +86, `zh-TW` memilih +886, dan `ja` memilih +81. Jika wilayah tidak ada dalam daftar SMS, sistem menggunakan +86. Hanya kotak input kosong yang belum diedit yang mengikuti perubahan bahasa untuk mengganti kode area default.

Secara default, sistem tidak membaca atau menulis ke penyimpanan lokal. Setelah memanggil `setName('checkout')`, `name` kotak input menjadi `checkout`, dan input terbaru berupa wilayah, kode area, serta nomor lokal dicatat di `webc:phone:checkout` melalui [storeBind](https://webc.site/zh/ui/storeBind). Instans dengan nama yang sama tersinkronisasi di antara halaman yang sama dan tab dengan origin yang sama. Kolom terpisah seperti alamat penerima dan kontak harus menggunakan nama yang berbeda.

Mengosongkan nomor akan tetap mempertahankan kode area. Panggil `setName('')` untuk menghentikan sinkronisasi; nilai saat ini dan catatan yang sudah ada tetap dipertahankan. Nomor disimpan dalam bentuk teks biasa di peramban, sehingga fitur ini harus diaktifkan dengan hati-hati jika perangkat digunakan bersama.

## Sumber kode area

Kode area disusun berdasarkan [Kode Telepon Internasional Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), dengan tambahan [kode area Karibia Belanda +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) dari [Daftar Tujuan SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Daftar ini disimpan secara lokal; cakupan pengiriman aktual bergantung pada layanan SMS yang telah diaktifkan.
