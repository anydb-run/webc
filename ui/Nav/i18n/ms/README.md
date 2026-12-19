# Bar navigasi siling terapung lutsinar

Bar navigasi slot dwipihak lutsinar tanpa bingkai, berkongsi token susun atur `Lg` `--w-max` dan `--pad-x` untuk penjajaran kiri-kanan dengan kandungan di bawah, menyokong pengecilan automatik apabila menatal ke bawah bersama bekas tatalan dan kemunculan semula apabila menatal ke atas, serta mengeksport `[onNav, navEmit]` berasaskan `rx.hook(true)` untuk penyelarasan dengan status luaran seperti `--nav-top` di seluruh halaman.

## Perkara Penting Pengintegrasian

`dom` digunakan untuk meletakkan navigasi, `scroll_view` ialah bekas yang benar-benar mengalami tatalan. Gantung kandungan sebelah kiri dan kanan secara berasingan pada dua nod yang dikembalikan. `onState(hidden, floated)` (berpilihan) menerima keadaan papar/sembunyi dan terapung. Apabila halaman dinyahpasang, bersihkan komponen anak, langganan luaran, dan navigasi masing-masing.

## Contoh penggunaan

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameter dan eksport

- Eksport lalai `Nav(dom, scroll_view, onState)`: memasang slot kiri dan kanan serta pendengar paparan/sembunyian tatalan, mengembalikan `[left, right, unmount]`
- Eksport bernama `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: mengikat nod navigasi sedia ada dan berkongsi pemberitahuan status paparan/sembunyian
