# Komponen butang salin ikon sekali klik (dengan petunjuk gelembung dan set semula automatik)

Kawalan salin ikon yang padat, yang memaparkan petunjuk status melalui gelembung terapung selepas dihalakan atau diklik, dan set semula secara automatik selepas dua saat.

## Gunakan sebagai contoh

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Penerangan parameter

- `dom`：Nod sasaran untuk dipasang
- `textGet`: rentetan yang akan disalin atau fungsi untuk membaca teks `() => string`
- Nilai pulangan: fungsi pembersihan `unmount()`, yang memusnahkan peristiwa, pemasa dan langganan bahasa
