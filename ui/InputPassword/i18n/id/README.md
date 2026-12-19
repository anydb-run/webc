# Kotak Input yang Dapat Menampilkan Kata Sandi

Jalankan `webc add InputPassword`. Komponen ini menggunakan kembali label mengambang dan kotak input bawaan dari [Input](https://webc.site/zh/ui/Input). Klik ikon mata di sisi kanan untuk beralih antara menampilkan dan menyembunyikan, dengan mempertahankan nilai input dan posisi kursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Kata Sandi Baru', 'Silakan masukkan kata sandi baru')
```

- `InputPassword(dom, value?, cls?)` secara default menyembunyikan kata sandi, dengan nilai awal kosong. `cls` mendukung [gaya Input](https://webc.site/zh/ui/Input) seperti `Sm`, `Err`, dan lain-lain.
- Login secara default menggunakan `current-password`. Saat mendaftar atau mengatur ulang kata sandi, atur `input.autocomplete` menjadi `new-password`.
- `init(label, hint?)` memperbarui label dan petunjuk fokus sekaligus; jika petunjuk diabaikan, petunjuk lama akan dihapus. Dapat dipanggil di dalam callback `$i18n`. Teks screen reader untuk tombol lihat diperbarui otomatis oleh komponen.
- Saat `input.disabled = true` diatur, tombol lihat akan disembunyikan. Panggil `unmount()` untuk mengosongkan kata sandi, serta menghapus node dan listener.
