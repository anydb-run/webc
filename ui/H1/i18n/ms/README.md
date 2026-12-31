# Kepala tajuk berpusat berkecerunan berkesan ukiran

Digunakan untuk gabungan tajuk utama dan tajuk sampingan yang berpusat di bahagian atas halaman, menghasilkan tekstur ukiran yang jelas melalui `background-clip: text` dan bayang dalam Crisp.

## Poin Integrasi

Panggil `init(title, brief?)` selepas dipasang untuk menetapkan tajuk dan subtajuk secara serentak. Apabila parameter kedua diabaikan, subtajuk dikosongkan. Semasa pertukaran bahasa, nod asal dikekalkan, dan semasa halaman dimusnahkan, panggil `unmount()`.

## Contoh Penggunaan

```js
const [init, unmount] = H1(host)
init('WebC', 'Pustaka komponen rentas platform ringkas')
```

## Parameter dan Nilai Pulangan

- `dom`: nod hos pemasangan
- `title`: teks tajuk utama
- `brief`: teks tajuk sampingan
- Memulangkan `[init, unmount]`, digunakan untuk mengemas kini kandungan dan melepaskan komponen
