# Bar Tag Garis Bawah Pendek

Jalankan `webc add TabLine`. Sesuai untuk bertukar antara beberapa paparan dalam kawasan yang sama, contohnya «Bacaan Terkini» dan «Kegemaran Saya». Tag semasa ditandakan dengan teks berwarna gelap dan garis bawah pendek. Jika anda memerlukan panel kandungan terbina atau ingin menyimpan pilihan, gunakan [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Rekod Bacaan', ['Bacaan Terkini', 'Kegemaran Saya'])
```

- `TabLine(dom, value_li, active_val, onChange)` memasang tag mengikut urutan; nilainya boleh berupa nombor atau rentetan. Halaman perlu memaparkan kandungan awal sendiri.
- `init(title, label_li)` menetapkan nama kebolehcapaian bar tag dan teks bagi setiap item sekali gus. Panggil semula apabila menukar bahasa untuk mengekalkan item terpilih dan fokus.
- Klik atau tekan kekunci anak panah kiri/kanan untuk menukar tag; `Home` dan `End` memindahkan pilihan ke item pertama atau terakhir. Apabila nilai terpilih berubah, `onChange(value, keyboard)` akan dipanggil; tiada nilai pulangan diperlukan. `keyboard` menandakan pertukaran melalui kekunci anak panah atau kekunci hujung, yang sesuai untuk memulihkan fokus selepas membina semula borang.
- `setVal('saved')` menukar pilihan secara aktif; `setVal('saved', false)` hanya menyegerakkan status pemilihan. Panggil `unmount()` sebelum meninggalkan halaman.

[Auth](https://webc.site/zh/ui/Auth) menggabungkan komponen ini dengan [DropChoice](https://webc.site/zh/ui/DropChoice). Log masuk kata laluan mudah alih dan SMS berkongsi satu tag, manakala menu lungsur turun menandakan kaedah semasa.
