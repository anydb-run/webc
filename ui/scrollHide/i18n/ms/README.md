# Skrol ke bawah sembunyi, skrol ke atas paparkan

Memantau arah skrol kontena, dengan ambang de-bounce untuk mencetuskan keadaan sembunyi atau paparan bagi bar navigasi atau bar alat terapung.

## Contoh penggunaan

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameter dan nilai pulangan

- `scroll_view`: elemen kontena untuk pemantauan skrol
- `onChange(hide)`: fungsi balik perubahan keadaan; `true` dihantar apabila skrol ke bawah dan sembunyi, `false` dihantar apabila skrol ke atas dan paparkan
- `offset = 48`: ambang selamat bahagian atas; sentiasa paparkan jika jarak skrol tidak melebihi nilai ini
- `delta = 6`: ambang langkah de-bounce; menapis gegaran kecil untuk mengelakkan kelipan kerap
- Mengembalikan fungsi pembersihan `unmount()` untuk membatalkan pautan pemantauan skrol
