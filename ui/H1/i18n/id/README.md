# Header Judul Gradasi Metalik Terpusat

Kombinasi judul utama dan subjudul terpusat untuk bagian atas halaman, dengan gradasi tekstur metalik halus dan tata letak deskripsi berbobot font ringan.

## Contoh Penggunaan

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Perpustakaan Komponen Lintas Platform Minimalis')
```

## Parameter dan Nilai Kembalian

- `dom`：Node host untuk pemasangan
- `title`：Teks judul utama
- `brief`：Teks subjudul
- Mengembalikan `[setTitle, setBrief, unmount]`：fungsi untuk memperbarui judul, memperbarui deskripsi, dan membersihkan saat pelepasan
