# Tetingkap timbul mod (menyokong topeng, butang tutup dan penutupan Esc)

Lapisan modal kaca buram yang dipusatkan, menyokong kandungan kad tersuai, klik pada topeng, dan penutupan melalui kekunci pintas `Esc`.

## Contoh penggunaan

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Kandungan petunjuk')
  $add(card, title)
  return () => {}
})
```

## Penerangan parameter

- `render(card, boxClose)`：Memasang kandungan tetingkap timbul dan boleh mengembalikan penutupan pembersihan
- Kontena sasaran untuk dipasang, secara lalai menggunakan `$root()`
- `cls`: Nama kelas tambahan yang dilampirkan pada nod akar `.Box` (contohnya `Wide` untuk tetingkap timbul yang lebar)
- `onClose`: Panggilan balik pemberitahuan selepas tetingkap timbul ditutup
- `closable`: Sama ada membenarkan penutupan melalui topeng, butang tutup, dan `Esc`; lalai `true`
