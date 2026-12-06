# Tajuk Kepala Kecerunan Logam Berpusat

Digunakan untuk gabungan tajuk utama dan tajuk sampingan berpusat di bahagian atas halaman, dengan kecerunan tekstur logam yang halus dan susun atur pengenalan berberat fon ringan.

## Contoh Penggunaan

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Perpustakaan komponen rentas platform yang minimalis')
```

## Parameter dan Nilai Pulangan

- `dom`: nod hos pemasangan
- `title`: teks tajuk utama
- `brief`: teks tajuk sampingan
- Mengembalikan `[setTitle, setBrief, unmount]`: fungsi kemas kini tajuk, kemas kini pengenalan, dan pembersihan nyahpasangan
