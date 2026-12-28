# Bar sisi lekap yang melaraskan kedudukan dan ketinggian mengikut navigasi atas

Tambah `.DocRail` pada bar sisi, letakkannya bersebelahan dengan kandungan utama. Apabila halaman ditatal, bar sisi kekal di bawah navigasi dan boleh ditatal secara berasingan jika kandungan terlalu panjang.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` mengawal kedudukan lekap, peruntukan lalai 82px.
- `--rail-gap` mengawal ruang bawah, peruntukan lalai 20px. Ketinggian maksimum dikurangkan daripada `100dvh` dengan kedua-dua jarak ini.
- [Menu](https://webc.site/zh/ui/Menu) dan [Timeline](https://webc.site/zh/ui/Timeline) sudah merangkumi gaya bar sisi. Susun atur berbilang lajur boleh digabungkan dengan [DocGrid](https://webc.site/zh/ui/DocGrid).
