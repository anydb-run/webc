# @webc.site/lynx

Perpustakaan pengungkus PAPI Element tingkat rendah dan jembatan multi-bahasa dual-thread untuk [Lynx](https://lynxjs.org/) tanpa React.

Menyediakan primitif node dengan tanda tangan yang konsisten dengan [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), sehingga kode komponen yang sama dapat dikompilasi langsung menjadi `main.lynx.bundle` tanpa lapisan runtime framework.

## Penggunaan

Contoh berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Mount tampilan penghitung lintas platform ke node akar halaman Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Pada saat startup, thread utama dan thread latar belakang dapat masing-masing menyambungkan `mtsI18nBind`, `btsI18nBind`, dan `eventDispatch` untuk menyelesaikan render dan pengambilan sesuai permintaan:

```js
globalThis.__webcEvent = eventDispatch
```

## Antarmuka

### Primitif Node dan Peristiwa

Titik masuk default mengekspor kumpulan primitif dengan tanda tangan yang konsisten dengan sisi Web:

- Pembuatan node: `$new`, `$div`, `$b`, `$span`, `$a` (dipetakan ke `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`), dan `$root()`
- Pembaruan node: `$txt(el, text)` (internal menggunakan `WeakMap` untuk memelihara `__CreateText` dan `__CreateRawText` serta menggabungkannya ke penyegaran mikro-tugas), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mekanisme peristiwa: `$on(el, evt, fn)` melakukan multiplexing berbasis token dan himpunan callback terhadap `__AddEvent` (memetakan `click` menjadi `tap`); `eventDispatch(token, evt_data)` diteruskan dari entri global untuk memicu callback yang telah terdaftar
- Kompatibilitas placeholder: `$esc()` mengembalikan fungsi unbind no-op, memudahkan pemanggilan tanpa syarat dari sisi bisnis

### Siklus Hidup Halaman dan Penyegaran

Diimpor dari `@webc.site/lynx/page.js`:

- `pageInit(page)`: merekam node akar halaman `PAGE` beserta penanda `__GetElementUniqueID`
- `renderFlagSet(flag)`: menandai apakah sedang berada di tahap render sinkron frame pertama; selama periode ini tidak ada antrean mikro-tugas penyegaran tambahan
- `flushSchedule()` / `flushNow()`: menggabungkan beberapa perubahan primitif DOM melalui mikro-tugas, lalu memanggil `__FlushElementTree` secara terpusat

### Jembatan Paket Bahasa Dual-Thread

Diimpor dari `@webc.site/lynx/bridge.js` (nama konstanta `MSG_I18N_LOAD`, `MSG_I18N_DATA` didefinisikan di `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: di thread utama, mendengarkan `webc:i18n:data`; setelah menerima paket bahasa, menuliskannya ke cache runtime dan memicu penyegaran halaman
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: di thread latar belakang, mendengarkan `webc:i18n:load`, meminta paket JSON ringkas untuk bahasa yang sesuai berdasarkan `lang_map` dan mengirimkannya kembali ke thread utama

### clipWrite

Diimpor dari `@webc.site/lynx/clip.js`, menulis konten clipboard ke host melalui `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Diimpor dari `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: mengatur arah gulir `scroll-view` dan menyembunyikan bilah gulir sistem, mendengarkan peristiwa `scroll` dan `contentsizechanged` untuk menyinkronkan posisi serta opasitas penggeser, mengembalikan `[sync, unmount]`.
