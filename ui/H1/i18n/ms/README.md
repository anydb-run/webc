# Kepala tajuk berpusat berkecerunan berkesan ukiran

Digunakan untuk gabungan tajuk utama dan tajuk sampingan yang berpusat di bahagian atas halaman, menghasilkan tekstur ukiran yang jelas melalui `background-clip: text` dan bayang dalam Crisp.

## Contoh Penggunaan

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Perpustakaan komponen rentas platform yang minimalis')
```

## Parameter dan Nilai Pulangan

- `dom`: nod hos pemasangan
- `title`: teks tajuk utama
- `brief`: teks tajuk sampingan
- Mengembalikan `[setTitle, setBrief, unmount]`: fungsi kemas kini tajuk, kemas kini pengenalan, dan pembersihan nyahpasangan
