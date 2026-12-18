# Tajuk kecil pembahagian gelang biru

Tajuk bab ringan dengan penanda gelang kosong biru `#0071e3`, menyokong pemasangan slot kawalan tambahan di sebelah kanan.

## Contoh penggunaan

```js
const [setTitle, unmount] = O(section_el, 'Dokumentasi komponen')
```

## Parameter dan nilai pulangan

- `dom`: nod hos pemasangan
- `title`: teks tajuk
- `rightRender(extra)`: fungsi paparan slot kanan pilihan, boleh mengembalikan fungsi pembersihan
- Mengembalikan `[setTitle, unmount]`: fungsi kemas kini tajuk dan fungsi pembersihan nyahpasang
