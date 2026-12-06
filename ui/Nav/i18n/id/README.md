# Navigasi langit-langit melayang transparan

Bar navigasi slot ganda tanpa bingkai dan transparan, mendukung otomatis tersembunyi saat gulir ke bawah dan muncul kembali saat gulir ke atas.

## Contoh penggunaan

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameter dan nilai kembalian

- `dom`: node induk untuk pemasangan
- `scroll_view`: kontainer opsional untuk memantau guliran; jika diberikan, fitur tersembunyi saat gulir ke bawah dan muncul saat gulir ke atas akan diaktifkan
- Mengembalikan `[left, right, unmount]`: kontainer slot kiri dan kanan serta fungsi pembersihan pelepasan
