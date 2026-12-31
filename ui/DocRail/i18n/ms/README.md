# Bar sisi lekap yang melaraskan kedudukan dan ketinggian mengikut navigasi atas

Tambah `.DocRail` pada bar sisi, letakkannya bersebelahan dengan kandungan utama. Apabila halaman ditatal, bar sisi kekal di bawah navigasi dan boleh ditatal secara berasingan jika kandungan terlalu panjang.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Navigasi dokumen, isi kandungan artikel dan garis masa blog menggunakan senarai tatal [Scroll](https://webc.site/zh/ui/Scroll), dengan tajuk dan bar penapis kekal di bahagian atas. Apabila senarai melebihi ketinggian yang tersedia, tatal atau gerakkan penunjuk ke kawasan peluncur untuk melihat bar tatal. Apabila menukar artikel, item semasa akan ditatal ke dalam kawasan yang boleh dilihat.
- `--nav-top` mengawal kedudukan lekap, peruntukan lalai 82px.
- `--rail-gap` mengawal ruang bawah, peruntukan lalai 20px. Ketinggian maksimum dikurangkan daripada `100dvh` dengan kedua-dua jarak ini.
- [Menu](https://webc.site/zh/ui/Menu) dan [Timeline](https://webc.site/zh/ui/Timeline) sudah merangkumi gaya bar sisi. Susun atur berbilang lajur boleh digabungkan dengan [DocGrid](https://webc.site/zh/ui/DocGrid).
