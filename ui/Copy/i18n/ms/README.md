# Komponen butang salin sekali klik (dengan pemberitahuan status berjaya dan set semula automatik)

Kawalan salinan rentas platform, berjalan di bawah Web dan Lynx melalui set primitif fungsian yang sama.

## Gunakan sebagai contoh

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Penerangan parameter

- `dom`：Nod sasaran untuk dipasang
- `textGet`: fungsi `() => string` yang membaca teks yang akan disalin apabila diklik
- Nilai pulangan: fungsi pembersihan `unmount()`, musnahkan langganan peristiwa dan bahasa
