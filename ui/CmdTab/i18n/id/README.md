# Panel Peralihan Perintah Multi-Sumber

Panel tampilan perintah komposit yang menggabungkan `Tab`, `Select`, `Code`, dan `store`, mendukung opsi dropdown tertanam di dalam judul tab, sinkronisasi output perintah secara real-time, serta persistensi preferensi lokal.

## Poin-poin Integrasi

Setiap tab harus menyediakan `renderCmd(value)`, yang mengembalikan string perintah sesuai opsi saat ini. Jika tidak ada opsi dropdown, gunakan daftar kosong. Tab dan dropdown masing-masing menggunakan kunci penyimpanan yang terpisah. Setelah parameter eksternal berubah, panggil `refresh()` untuk menghitung ulang perintah; saat unmount, panggil `unmount()`.

## Contoh Penggunaan

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Daring'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal'
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parameter dan Nilai Kembalian

- `dom`: Node induk tempat pemasangan
- `tab_li`: daftar tuple tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, di mana `opt_li` adalah daftar tuple `[[value, label, meta?], ...]`
- `active_val`: Kunci nilai tab yang aktif secara default
- `store_key`: Nama kunci persistensi pilihan tab (opsional)
- Mengembalikan `[setLabels, refresh, unmount]`: fungsi untuk memperbarui judul tab secara dinamis, memaksa penyegaran konten perintah, dan fungsi pembersihan saat pelepasan
