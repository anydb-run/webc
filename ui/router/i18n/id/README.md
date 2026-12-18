# Router inkremental JSON klien berbasis protokol array murni

Mengintersep tautan internal berdomain sama, memungkinkan pergantian halaman tanpa refresh melalui pemuatan data array murni, serta mendukung pembatalan konkuren, cache memori, prapemuatan saat kursor diarahkan, penyimpanan posisi gulir, pergantian 404 di tempat, dan hook progres pemuatan.

## Contoh penggunaan

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Parameter dan ekspor

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Menginisialisasi router dan mengembalikan `[go, curState, cacheClear, unmount]`
- Konfigurasi opsional: `main` (kontainer utama atau selektor, default `main.SiteMain`), `skip_li` (melewatkan awalan), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Kode status: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indeks tuple rute: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indeks tuple hasil: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
