# Navigasi langit-langit melayang transparan

Bilah navigasi slot ganda transparan tanpa bingkai, berbagi token tata letak `Lg` `--w-max` dan `--pad-x` agar selaras ke kiri dan kanan dengan konten di bawahnya, mendukung otomatis tersembunyi saat kontainer gulir ke bawah dan muncul mengambang saat ke atas, serta mengekspor `[onNav, navEmit]` berbasis `rx.hook(true)` untuk sinkronisasi status eksternal seperti `--nav-top` di seluruh halaman.

## Poin-poin integrasi

`dom` digunakan untuk menempatkan navigasi, `scroll_view` adalah kontainer tempat pengguliran sebenarnya terjadi. Gantungkan konten sisi kiri dan kanan masing-masing ke dua node yang dikembalikan. `onState(hidden, floated)` yang bersifat opsional menerima status tersembunyi/terlihat dan melayang. Saat halaman dibongkar, bersihkan komponen anak, langganan eksternal, dan navigasi.

## Contoh penggunaan

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameter dan Ekspor

- Ekspor default `Nav(dom, scroll_view, onState)`: memasang slot kiri dan kanan serta listener visibilitas saat menggulir, mengembalikan `[left, right, unmount]`
- Ekspor bernama `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: mengikat node navigasi yang sudah ada dan berbagi notifikasi status visibilitas
