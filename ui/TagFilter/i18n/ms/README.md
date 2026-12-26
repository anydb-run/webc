# Pemilih juntai bawah untuk menapis kad mengikut tag

Hidratkan juntai bawah `.TagFilter` yang dijana terus oleh pelayan (struktur DOM `ui/Select`) kepada `Select` yang boleh berinteraksi. Selepas tag dipilih, sembunyikan `.TlCard` yang tidak sepadan dalam skop serta `.TlYear` yang tiada kad kelihatan.

## Perkara penting untuk penyepaduan

Hantar nod akar yang mengandungi kedua-dua bar penapis dan kad garis masa kepada `tagFilter(scope)`. Penapisan hanya memberi kesan kepada bekas ini. Ikatkan sekali setiap satu untuk bar utama dan laci, dan panggil fungsi pembersihan masing-masing semasa pemusnahan. Parameter kedua yang pilihan boleh digunakan untuk menyatakan nilai tag yang dipilih pada mulanya; jika ditinggalkan, semua tag akan dipilih.

## Contoh penggunaan

```js
// Skop yang dijana terus atau diklon daripada halaman mengandungi .TagFilter dan .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvensyen

- Nod pilihan ialah `.Opt[data-val]`; `data-val` kosong bermaksud semua. `.OptTxt` ialah nama tag, manakala `.OptMeta` (pilihan) ialah bilangan entri.
- Kad `.TlCard[data-tag]` mengandungi slug tag yang dipisahkan oleh ruang.
- Memulangkan fungsi nyahpasang; kandungan laci yang diklon boleh dipanggil semula, dan setiap satu melakukan penapisan secara berasingan.
