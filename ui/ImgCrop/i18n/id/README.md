# Pilih Area Pemotongan pada Gambar Asli

Klik thumbnail di atas untuk mencoba memotong gambar asli dengan lima rasio yang berbeda. Saat contoh diganti, bingkai pemilihan kembali ke tengah gambar. Ikon unggah di bagian bawah dapat digunakan untuk memilih gambar lokal.

Gambar asli memenuhi lebar area pemotongan sesuai rasio. Jika tinggi gambar melebihi 40% tinggi viewport, Anda dapat menggulir untuk melihatnya; di ponsel, geser ke atas atau ke bawah dari luar bingkai pemilihan. Tombol pratinjau dan unggah selalu berada di bawah area pemotongan.

Seret bingkai pemilihan untuk menyesuaikan posisinya, atau seret salah satu sudutnya serta gunakan dua jari untuk mengubah ukurannya. Klik di luar bingkai untuk memindahkannya ke lokasi tersebut. Pratinjau avatar bulat ditampilkan secara langsung di bagian bawah; saat diekspor, keempat sudut persegi dipertahankan.

## Ukuran Pemotongan Minimum

Parameter keempat dari `ImgCrop(dom, url, onReady?, min_size?)` adalah panjang sisi minimum bingkai pemotongan pada gambar asli, dalam satuan piksel, dan harus berupa bilangan bulat positif. Secara default, nilai dihitung berdasarkan tampilan avatar 128px pada layar 2x, sehingga panjang sisi minimumnya 256 piksel. Semua perangkat menggunakan standar yang sama; nilai yang dimasukkan langsung diterapkan.

Misalnya, `ImgCrop(dom, url, undefined, 320)` mengharuskan bingkai pemilihan berukuran minimal 320 × 320 piksel. Jika salah satu sisi gambar asli kurang dari 320 piksel, antarmuka akan meminta pemilihan gambar ulang. Untuk memastikan gambar 512 × 512 yang diekspor tidak memperbesar gambar asli, masukkan `512`.

## Simpan Gambar

Tombol simpan ditempatkan di formulir lapisan luar. Saat pengguna mengklik simpan, pemanggil mengambil hasil pemotongan melalui `file()`.

Setelah gambar asli difokuskan, gunakan tombol panah untuk memindahkan bingkai pemilihan; tahan Shift untuk penyesuaian per piksel. Gunakan tombol plus untuk memperbesar dan tombol minus untuk memperkecil bingkai pemilihan.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` dapat berupa alamat avatar saat ini atau alamat sementara file lokal. Gambar lintas domain memerlukan layanan gambar mengizinkan halaman saat ini membacanya melalui CORS. Klik ikon unggah di sebelah kanan pratinjau untuk memilih ulang gambar JPG, PNG, atau WebP.
- `onReady(ready)` bersifat opsional. Masukkan `false` saat pemuatan dimulai atau gambar diganti. Selama dekoding gambar, [Load](https://webc.site/zh/ui/Load) ditampilkan; `true` baru dimasukkan setelah ukuran memenuhi syarat dan pratinjau selesai digambar.
- `stage` menampilkan gambar asli dan bingkai pemilihan serta menerima fokus keyboard. `canvas` menampilkan pratinjau pemotongan.
- `file()` mengembalikan file PNG 512 × 512 secara asinkron. Jika gambar belum siap, mengembalikan `null`. Komponen ini hanya menangani pemotongan; proses unggah ditangani oleh pemanggil.
- `unmount()` menghapus komponen dan melepaskan alamat sementara yang dihasilkan dari penggantian gambar internal. Alamat sementara yang dimasukkan dilepaskan oleh pemanggil setelah unmount.
