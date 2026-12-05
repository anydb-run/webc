# @webc.site/lynx

Pustaka pembungkusan Element PAPI aras bawah [Lynx](https://lynxjs.org/) tanpa React serta jembatana berbilang bahasa dua benang.

Menyediakan primitif nod yang sepadan dengan tandatangan [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), membolehkan kod komponen yang sama dikompil secara langsung kepada `main.lynx.bundle` tanpa lapisan masa laksanaan bingkai.

## Penggunaan

Demonstrasi berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Pasang paparan pengira berbilang hujung ke nod akar halaman Lynx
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

Pada permulaan benang utama dan benang latar, `mtsI18nBind`, `btsI18nBind` dan `eventDispatch` boleh disambungkan masing-masing untuk melancarkan proses lakaran serta pengambilan data mengikut permintaan:

```js
globalThis.__webcEvent = eventDispatch
```

## Antaramuka

### Primitif Nod dan Peristiwa

Titik masuk lalai mengekspor set primitif yang sepadan dengan tandatangan hujung Web:

- Penciptaan nod: `$new`, `$div`, `$b`, `$span`, `$a` (dipetakan kepada `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) dan `$root()`
- Kemas kini nod: `$txt(el, text)` (diuruskan secara dalaman melalui `WeakMap` untuk `__CreateText` dan `__CreateRawText`, serta digabungkan ke dalam penyegaran mikro-tugasan), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mekanisme peristiwa: `$on(el, evt, fn)` mengguna pakai pemulangan berbilang laluan `__AddEvent` berdasarkan token dan set pemanggilan balik (memetakan `click` kepada `tap`); `eventDispatch(token, evt_data)` dihantar oleh titik masuk global untuk mencetuskan pemanggilan balik berdaftar
- Serasi placeholder: `$esc()` mengembalikan fungsi unbind no-op, membolehkan logik perniagaan memanggil tanpa syarat

### Kitaran hayat dan pembaharuan laman

Diesport daripada `@webc.site/lynx/page.js`:

- `pageInit(page)`: merekod nod akar laman `PAGE` serta penanda `__GetElementUniqueID`
- `renderFlagSet(flag)`: menanda sama ada berada pada fasa paparan serentak bingkai pertama; sepanjang tempoh itu, tiada tugas mikro tambahan dikemas untuk pembaharuan
- `flushSchedule()` / `flushNow()`: menyatukan pelbagai perubahan primitif DOM melalui tugas mikro, kemudian memanggil `__FlushElementTree` secara seragam

### Jambatan pakej bahasa dwi-helai

Diesport daripada `@webc.site/lynx/bridge.js` (nama pemalar `MSG_I18N_LOAD`, `MSG_I18N_DATA` ditakrifkan dalam `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: memantau `webc:i18n:data` di helai utama, selepas menerima pakej bahasa, menulis ke cache masa laluan dan mencetuskan pembaharuan laman
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: memantau `webc:i18n:load` di helai latar belakang, meminta pakej JSON padat bahasa yang sepadan mengikut `lang_map`, dan menghantarnya balik ke helai utama

### clipWrite

Diesport daripada `@webc.site/lynx/clip.js`, menulis kandungan papan keratan ke hos melalui `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Diesport daripada `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: menetapkan arah skrol `scroll-view` dan menyorok palang skrol sistem, memantau peristiwa `scroll` dan `contentsizechanged` untuk menyegerakkan kedudukan serta kelegapan penunggang, mengembalikan `[sync, unmount]`.
