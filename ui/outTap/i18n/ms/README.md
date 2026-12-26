# Mendengar klik di luar elemen

Mendengar peristiwa klik pada halaman, mencetuskan fungsi balik apabila sasaran klik tidak berada di dalam nod akar yang ditetapkan; sesuai untuk menutup lapisan terapung, menu lungsur turun.

## Titik utama sambungan

Hantar nod akar yang perlu dilindungi dan `fn(event)`. Klik pada nod akar dan nod bawahannya akan diabaikan. Apabila lapisan timbul ditutup, panggil fungsi nyahikat yang dikembalikan; apabila dibuka semula, ikat semula untuk mengelakkan lapisan timbul yang telah disembunyikan daripada terus bertindak balas terhadap klik.

## Contoh penggunaan

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameter dan nilai pulangan

- `root`: nod bekas sempadan, klik di dalam tidak akan mencetuskan fungsi balik
- `fn(event)`: fungsi balik yang dicetuskan apabila kawasan luar diklik
- Mengembalikan fungsi pembersihan untuk membuang pendengaran klik global
