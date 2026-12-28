# Bar butang ikon adaptif

Jalankan `webc add DropBar`. Bar butang akan memaparkan satu baris ikon bulat mengikut urutan. Apabila ruang tidak mencukupi, butang segi tiga akan dipaparkan di kedudukan terakhir; klik untuk mengembangkan [DropGrid](https://webc.site/zh/ui/DropGrid). Apabila bekas dilebarkan, lebih banyak butang akan kembali ke dalam baris.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Lebih banyak kaedah log masuk', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` menerima bekas, senarai `[pemanggil balik, nama kelas ikon]` dan kelas gaya bar butang yang pilihan. Gaya ikon seperti `.Google > .Ico` akan dikenakan pada butang dalam baris dan panel.
- `init(title, label_li, aria_li?)` menetapkan nama skrin pembaca untuk butang kembangkan, teks panel dan teks skrin pembaca pilihan untuk butang dalam baris. Jika item ketiga ditinggalkan, teks panel akan digunakan semula.
- `unmount()` memutuskan pendengaran saiz, menutup lapisan timbul dan membuang butang.
