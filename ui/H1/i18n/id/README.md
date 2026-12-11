# Judul header gradasi terpusat dengan cetakan timbul

Digunakan untuk kombinasi judul utama dan subjudul terpusat di bagian atas halaman, menciptakan tekstur ukiran yang jernih melalui `background-clip: text` dan bayangan dalam Crisp.

## Contoh Penggunaan

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Perpustakaan Komponen Lintas Platform Minimalis')
```

## Parameter dan Nilai Kembalian

- `dom`：Node host untuk pemasangan
- `title`：Teks judul utama
- `brief`：Teks subjudul
- Mengembalikan `[setTitle, setBrief, unmount]`：fungsi untuk memperbarui judul, memperbarui deskripsi, dan membersihkan saat pelepasan
