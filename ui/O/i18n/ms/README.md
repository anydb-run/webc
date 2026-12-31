# Tajuk kecil pembahagian gelang biru

Tajuk bab ringan dengan penanda gelang kosong biru `#0071e3`, menyokong pemasangan slot kawalan tambahan di sebelah kanan.

## Titik utama penyambungan

Cukup hantar `O(dom, title)` untuk menjana tajuk subseksyen. Apabila butang tindakan perlu diletakkan di sebelah kanan, sediakan `rightRender(extra)` dan pulangkan fungsi nyahikat acara sebagai nilai pulangan kepada komponen tajuk untuk pembersihan. `setTitle(text)` mengkekalkan kandungan di sebelah kanan apabila mengemas kini tajuk.

## Contoh penggunaan

```js
const [setTitle, unmount] = O(section_el, 'Dokumentasi komponen')
```

## Parameter dan nilai pulangan

- `dom`: nod hos pemasangan
- `title`: teks tajuk
- `rightRender(extra)`: fungsi paparan slot kanan pilihan, boleh mengembalikan fungsi pembersihan
- Mengembalikan `[setTitle, unmount]`: fungsi kemas kini tajuk dan fungsi pembersihan nyahpasang
