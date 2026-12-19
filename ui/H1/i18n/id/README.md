# Judul header gradasi terpusat dengan cetakan timbul

Digunakan untuk kombinasi judul utama dan subjudul terpusat di bagian atas halaman, menciptakan tekstur ukiran yang jernih melalui `background-clip: text` dan bayangan dalam Crisp.

## Poin-poin integrasi

Setelah di-mount, panggil `init(title, brief?)` untuk menyinkronkan pengaturan judul dan subjudul. Jika parameter kedua dihilangkan, subjudul akan dihapus. Saat beralih bahasa, node asli tetap dipertahankan; saat halaman dihancurkan, panggil `unmount()`.

## Contoh Penggunaan

```js
const [init, unmount] = H1(host)
init('WebC', 'Pustaka komponen lintas platform minimalis')
```

## Parameter dan Nilai Kembalian

- `dom`：Node host untuk pemasangan
- `title`：Teks judul utama
- `brief`：Teks subjudul
- Mengembalikan `[init, unmount]`, digunakan untuk memperbarui konten dan melepas komponen
