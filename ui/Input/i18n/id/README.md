# Kotak input kaca cair dengan label mengambang

Kotak input dengan label mengambang yang diimplementasikan sepenuhnya menggunakan CSS. Saat belum ada input, label tampil di tengah sebagai petunjuk placeholder; saat difokuskan atau sudah berisi konten, label mengecil dan bergeser ke atas secara mulus menjadi label di bagian atas. Selain itu, tersedia fungsi mounting ringan yang memperbarui label dan petunjuk di tempat saat beralih bahasa, tanpa kehilangan konten input maupun fokus.

## Contoh penggunaan

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Struktur berikut dapat ditulis langsung pada halaman HTML statis untuk menggunakan kembali gaya CSS murni:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Antarmuka dan parameter

- `Input(dom, val = '', type = 'text', cls = '')`：memasang `<label class="Input">` ke `dom` dan mengembalikan `[ipt, set, unmount]`
- `ipt`：elemen `<input>` asli yang dapat dibaca-tulis langsung melalui `.value` atau diatur dengan `.disabled = true`
- `set(label, hint?)`：memperbarui teks label mengambang di tempat; jika `hint` diberikan, petunjuk sekunder saat fokus juga diperbarui secara bersamaan (jika tidak diberikan atau bernilai kosong, nilai `' '` akan otomatis dipertahankan untuk memicu perubahan status CSS)
- `unmount()`：melepas node dan membersihkan sumber daya

## Kelas gaya dan keterangan status

- `.Input`：kotak input kaca cair ber-label mengambang dengan tinggi default `52px`, mendukung penentuan posisi logis RTL serta halo fokus saat hover
- `.Input.Sm`：varian ringkas dengan tinggi `42px` dan radius sudut `10px`, cocok untuk bilah alat serta baris gabungan dalam formulir
- `.Input.Mono`：konten input beralih ke font monospace `--font-mono`, sementara label tetap menggunakan font sans-serif biasa
- `.Input.Err`：status validasi kesalahan; bingkai, halo fokus, kursor, dan label mengambang semuanya beralih ke warna merah peringatan
- `input:disabled`：secara otomatis menampilkan latar abu-abu transparan dan kursor nonaktif untuk status dinonaktifkan
