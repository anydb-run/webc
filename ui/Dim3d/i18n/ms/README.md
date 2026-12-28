# Lapisan Tindih Anotasi Saiz Gambar Teknikal

Lapisan vektor yang memaparkan anotasi nilai masa nyata bersebelahan dengan satah lukisan WebGPU. Kekal jelas pada skrin resolusi tinggi, tanpa kos tambahan memori tekstur dan shader; nod dinyahpasang secara automatik setelah skala ditarik balik.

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

- `Dim3d(host, spec_li, opt?)`: `host` ialah kontena yang menampung lapisan tindih; `spec_li` ialah susunan tupel anotasi `[x, y, value_units, align, prefix]`, di mana `align` mengambil nilai `0` (selari kiri), `1` (tengah), `2` (selari kanan), dan `prefix` adalah pilihan (seperti simbol diameter `Ø `).
- Pilihan `opt`: `span` (panjang sisi bingkai pandangan, lalai `128`), `font_size` (saiz fon dalam unit pengguna SVG, lalai `3.25`), `ink` (laras RGB ternormal), `flip_y` (sama ada flip paksi Y untuk sepadan dengan sistem WebGPU yang positif ke atas, lalai `true`), `count` (sama ada kiraan bergulung mengikut kemajuan, lalai `true`), `slide` (bias gelongsor masuk, lalai `1.6`), `decimals` (bilangan tempat perpuluhan, lalai `2`).
- `update(prog_li, unit?, alpha?)`: kemas kini nilai nombor dan kedudukan bagi setiap item berdasarkan kemajuan `0..1` dan faktor nisbah masa nyata; apabila kemajuan hampir `1`, nilai dikunci secara automatik kepada nilai akhir yang tepat; penulisan DOM dilangkau jika tiada perubahan; mengembalikan sama ada kemas kini berlaku pada bingkai ini.
- Syarat sempadan: tidak paparkan sufiks unit, gunakan angka monospace untuk mengelakkan gegar pengiraan; apabila kelewapan semua penanda tidak melebihi `0.002`, buang nod `<svg>` secara automatik; `unmount()` boleh dipanggil secara idempoten.
