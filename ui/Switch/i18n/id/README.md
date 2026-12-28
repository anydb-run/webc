# Beralih di antara satu pengaturan

Klik teks, klik sakelar, atau fokus lalu tekan spasi untuk beralih. Sakelar menggunakan kotak centang bawaan, mendukung pengiriman formulir, pengaturan ulang, dan pengoperasian melalui keyboard.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar yang sudah ada')
```

- `Switch(dom, checked, onChange)` dinonaktifkan secara default. Saat pengguna beralih, fungsi opsional `onChange(checked)` akan dipanggil dengan nilai boolean.
- `init(text)` mengatur label yang terlihat dan nama untuk pembaca layar. Dapat dipanggil lagi saat mengubah bahasa, dengan status sakelar tetap tidak berubah.
- Gunakan `input.checked` untuk membaca atau mengatur status. Penetapan nilai melalui kode tidak akan memicu callback. Atur `input.disabled = true` untuk menonaktifkan sakelar sementara.
- Panggil `unmount()` untuk menghapus node dan listener event.
