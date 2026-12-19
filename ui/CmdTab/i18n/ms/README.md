# Panel Penukaran Perintah Pelbagai Sumber

Panel paparan perintah komposit yang menggabungkan `Tab`, `Select`, `Code` dan `store`, menyokong pilihan juntai bawah terbenam dalam tajuk tab, penyelarasan output perintah masa nyata serta simpanan berterusan keutamaan tempatan.

## Perkara Penting Integrasi

Setiap tab mesti menyediakan `renderCmd(value)` yang mengembalikan rentetan arahan sepadan dengan pilihan semasa. Apabila tiada pilihan juntai bawah, hantar senarai kosong. Tab dan kotak juntai bawah masing-masing menggunakan kunci storan berasingan. Apabila parameter luaran berubah, panggil `refresh()` untuk mengira semula arahan; apabila dinyahpasang, panggil `unmount()`.

## Contoh Penggunaan

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Sedar',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal',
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

## Parameter dan Nilai Pulangan

- `dom`: nod hos untuk pemasangan
- `tab_li`: senarai tuple tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, di mana `opt_li` ialah senarai tuple `[[value, label, meta?], ...]`
- `active_val`: nilai kunci tab yang diaktifkan secara lalai
- `store_key`: nama kunci pilihan untuk simpanan berterusan pemilihan tab
- Mengembalikan `[setLabels, refresh, unmount]`: fungsi untuk mengemas kini tajuk tab secara dinamik, memuat semula kandungan perintah secara paksa, dan membersihkan semasa nyahpasang
