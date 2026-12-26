# Bergerak maju dan kembali di dalam kontainer yang sama

Setiap kali membuka halaman berikutnya, bersihkan dulu node dan listener dari halaman sebelumnya. Saat kembali, panggil fungsi yang ditentukan untuk membangun ulang halaman; jangan menyimpan konten formulir seperti kata sandi atau kode verifikasi di cache.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detail' : 'Daftar', 'Kembali ke daftar')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Lihat detail')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` memasang halaman baru dan mengembalikan `[header, un_li]`. Tambahkan fungsi pembersihan halaman ini ke `un_li`.
- Saat memerlukan judul, panggil `header()` sekali. Gunakan `init(title, backLabel)` untuk memperbarui teks, atau masukkan bilah tab ke dalam `head`. Panggil `setBack(fn)` untuk mengubah tindakan kembali; masukkan `undefined` untuk menyembunyikan tombol kembali.
- `nav.back()` memiliki fungsi yang sama dengan mengklik tombol kembali. Saat meninggalkan kontainer, panggil `nav.unmount()`.
