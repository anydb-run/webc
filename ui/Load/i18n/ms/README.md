# Animasi Pemuatan CSS Tulen

Hanya perlu import `Load` secara berasingan untuk memaparkan animasi pemuatan bulatan. Jika halaman telah mengimport `Lg`, ia akan menggunakan skema warna dan latar belakang kaca daripadanya; anda juga boleh menetapkan warna bulatan menggunakan `--c-load`. Komponen ini menyesuaikan diri secara automatik dengan tetapan sistem "kurangkan kesan dinamik", dan tiada export pada masa jalan JS.

## Perkara penting pengintegrasian

Letakkan nod `Load` di kawasan yang sedang menunggu. Apabila permintaan bermula, tetapkan `aria-busy` pada bekas; selepas selesai, buang penunjuk dan pulihkan status tersebut. Gunakan `Load Sm` di dalam butang dan tetapkan `disabled` asli, dengan pihak yang memanggil mengawal bila ia dipulihkan.

## Contoh Penggunaan

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Penerangan Kelas Gaya

- `.Load`: Penunjuk pemuatan gelang lalai `24x24px`
- `.Load.Sm`: Penunjuk padat `16x16px` untuk saiz dalam baris atau butang
- `.Load.Big`: Penunjuk pemuatan menonjol `36x36px`
- `.LoadBox` memaparkan animasi pemuatan di tengah kawasan kandungan, dengan ketinggian minimum lalai sebanyak `120px`.
- `.LoadBox.LoadFloat` memaparkan animasi pemuatan di tengah viewport, sesuai untuk peringkat apabila kod tetingkap timbul belum selesai dimuat turun dan bekas tetingkap belum wujud dalam halaman. Ia tidak menyekat klik.
