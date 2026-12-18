# Penghala JSON inkremental klien berasaskan protokol tatasusunan tulen

Mintas pautan dalam tapak yang sama sumber, dan laksanakan penukaran halaman tanpa segaran dengan memuatkan data tatasusunan tulen. Menyokong pembatalan serentak、cache memori、pra-pemuatan semasa tetikus di atas、ingatan kedudukan tatalan、penukaran setempat 404 serta cangkuk kemajuan pemuatan.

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

## Parameter dan eksport

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：memulakan penghala dan mengembalikan `[go, curState, cacheClear, unmount]`
- Konfigurasi pilihan：`main`（bekas utama atau pemilih，lalai `main.SiteMain`）、`skip_li`（langkau awalan）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Kod status：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Indeks tupel laluan：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Indeks tupel pulangan：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
