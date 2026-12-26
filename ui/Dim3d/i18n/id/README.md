# Lapisan Overlay Anotasi Dimensi Gambar Teknik

Lapisan overlay vektor yang menampilkan anotasi nilai real-time di bidang penggambaran WebGPU. Tetap tajam di layar resolusi tinggi, tanpa overhead memori tekstur dan shader tambahan, serta node otomatis di-unmount setelah penggaris ditarik.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` adalah wadah yang menampung lapisan overlay; `spec_li` adalah array tuple anotasi `[x, y, value_units, align, prefix]`, di mana `align` bernilai `0` (rata kiri), `1` (rata tengah), `2` (rata kanan), dan `prefix` opsional (misalnya simbol diameter `Ø `).
- Opsi `opt`: `span` (panjang sisi viewport, default `128`), `font_size` (ukuran font dalam unit pengguna SVG, default `3.25`), `ink` (array RGB ternormalisasi), `flip_y` (membalik sumbu Y untuk menyesuaikan WebGPU yang menggunakan arah ke atas sebagai positif, default `true`), `count` (menghitung dengan gulir sesuai kemajuan, default `true`), `slide` (offset geser masuk, default `1.6`), `decimals` (jumlah angka desimal, default `2`).
- `update(prog_li, unit?, alpha?)`: memperbarui angka dan posisi berdasarkan kemajuan `0..1` per item serta faktor skala real-time; ketika kemajuan mendekati `1`, otomatis terkunci ke nilai akhir yang presisi; lewati penulisan DOM jika tidak ada perubahan; mengembalikan apakah terjadi pembaruan pada frame ini.
- Kondisi batas: tidak menampilkan sufiks unit, menggunakan angka monospace untuk menghindari jitter saat penghitungan; node `<svg>` otomatis dihapus saat opacity seluruh anotasi ≤ `0.002`; `unmount()` dapat dipanggil secara idempoten.
