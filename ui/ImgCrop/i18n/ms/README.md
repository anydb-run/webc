# Pilih Kawasan Pemotongan pada Gambar Asal

Klik thumbnail di bahagian atas untuk mencuba pemotongan menggunakan lima nisbah berbeza pada gambar asal. Apabila contoh ditukar, kotak pemilihan akan kembali ke tengah gambar. Ikon muat naik di bahagian bawah boleh digunakan untuk memilih gambar tempatan.

Gambar asal akan memenuhi lebar kawasan pemotongan mengikut nisbahnya. Apabila ketinggian gambar melebihi 40% ketinggian viewport, anda boleh menatal untuk melihatnya; pada telefon, anda boleh leret ke atas atau ke bawah dari luar kotak pemilihan. Butang pratonton dan muat naik sentiasa berada di bawah kawasan pemotongan.

Seret kotak pemilihan untuk melaraskan kedudukannya, atau seret mana-mana bucu atau gunakan dua jari untuk melaraskan saiz. Klik di luar kotak untuk mengalihkan kotak pemilihan ke lokasi tersebut. Pratonton avatar bulat dipaparkan secara masa nyata di bahagian bawah; semasa eksport, keempat-empat bucu segi empat sama akan dikekalkan.

## Saiz Pemotongan Minimum

Parameter keempat bagi `ImgCrop(dom, url, onReady?, min_size?)` ialah panjang sisi minimum kotak pemotongan pada gambar asal, dalam unit piksel, dan perlu dihantar sebagai integer positif. Secara lalai, ia dikira berdasarkan paparan avatar 128px pada skrin 2x, dengan panjang sisi minimum 256 piksel. Semua peranti menggunakan standard yang sama, dan nilai yang dihantar akan berkuat kuasa secara terus.

Contohnya, `ImgCrop(dom, url, undefined, 320)` menetapkan bahawa kotak pemilihan mestilah sekurang-kurangnya 320 × 320 piksel. Jika mana-mana sisi gambar asal kurang daripada 320 piksel, antara muka akan memaparkan mesej untuk memilih gambar semula. Jika anda perlu memastikan gambar 512 × 512 yang dieksport tidak membesarkan gambar asal, hantar `512`.

## Simpan Gambar

Butang simpan diletakkan pada borang luar. Apabila pengguna mengklik Simpan, pihak yang memanggil akan menggunakan `file()` untuk mendapatkan hasil pemotongan.

Selepas menumpukan pada gambar asal, gunakan kekunci anak panah untuk mengalihkan kotak pemilihan. Tekan dan tahan Shift untuk pelarasan piksel demi piksel. Gunakan kekunci tambah untuk membesarkan kotak pemilihan dan kekunci tolak untuk mengecilkannya.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` boleh jadi alamat avatar semasa atau alamat sementara fail tempatan. Untuk gambar merentas domain, perkhidmatan imej perlu membenarkan halaman semasa membacanya melalui CORS. Klik ikon muat naik di sebelah kanan pratonton untuk memilih semula gambar dalam format JPG, PNG atau WebP.
- `onReady(ready)` adalah pilihan. Hantar `false` apabila pemuatan atau penukaran gambar bermula. Semasa penyahkodan gambar, [Load](https://webc.site/zh/ui/Load) akan dipaparkan. `true` hanya dihantar selepas saiz disahkan dan pratonton berjaya dilukis.
- `stage` memaparkan gambar asal dan kotak pemilihan, serta menerima fokus papan kekunci. `canvas` memaparkan pratonton hasil pemotongan.
- `file()` mengembalikan fail PNG 512 × 512 secara asinkron. Ia mengembalikan `null` jika gambar belum sedia. Komponen ini hanya bertanggungjawab untuk pemotongan; proses muat naik diuruskan oleh pihak yang memanggil.
- `unmount()` membuang komponen dan membebaskan alamat sementara yang dijana semasa penukaran gambar dalaman. Alamat sementara yang dihantar perlu dibebaskan oleh pihak yang memanggil selepas pelepasan komponen.
