# Pemilih dropdown untuk memfilter kartu berdasarkan tag

Hydrate dropdown `.TagFilter` yang langsung dihasilkan server (struktur DOM `ui/Select`) menjadi `Select` yang dapat diinteraksi. Setelah tag dipilih, sembunyikan `.TlCard` yang tidak cocok dalam scope serta `.TlYear` yang tidak memiliki kartu yang terlihat.

## Contoh penggunaan

```js
// Scope yang dihasilkan langsung atau dikloning dari halaman berisi .TagFilter dan .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvensi

- Node opsi `.Opt[data-val]`, `data-val` kosong berarti semua; `.OptTxt` adalah nama tag, opsional `.OptMeta` untuk jumlah artikel
- Kartu `.TlCard[data-tag]` berisi slug tag yang dipisahkan spasi
- Mengembalikan fungsi unmount; konten drawer yang dikloning dapat dipanggil lagi, masing-masing melakukan pemfilteran secara independen
