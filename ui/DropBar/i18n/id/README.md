# Bilah tombol ikon adaptif

Jalankan `webc add DropBar`. Bilah tombol akan menampilkan satu baris ikon berbentuk lingkaran secara berurutan. Jika ruang tidak mencukupi, posisi terakhir menampilkan tombol segitiga; klik untuk membuka [DropGrid](https://webc.site/zh/ui/DropGrid). Setelah kontainer melebar, lebih banyak tombol akan kembali ke dalam baris.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Lebih banyak cara masuk', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` menerima kontainer, daftar `[callback, nama kelas ikon]`, dan kelas gaya opsional untuk bilah tombol. Gaya ikon seperti `.Google > .Ico` diterapkan baik pada tombol di baris maupun di panel.
- `init(title, label_li, aria_li?)` mengatur label layar pembaca untuk tombol perluasan, teks panel, dan teks layar pembaca opsional untuk tombol di baris. Jika parameter ketiga dihilangkan, teks panel digunakan kembali.
- `unmount()` menghentikan pemantauan ukuran, menutup lapisan pop-up, dan menghapus tombol.
