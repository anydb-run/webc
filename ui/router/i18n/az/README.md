# Saf massiv protokolu əsasında işləyən müştəri tərəfi JSON artımlı marşrutlayıcısı

Eyni domen daxilindəki keçidləri bloklayaraq, sadəcə massiv məlumatları yükləməklə səhifəni yeniləmədən keçidi həyata keçirir; paralel ləğv, yaddaş keşişi, siçanüstü əvvəlcədən yükləmə, sürüşdürmə mövqeyinin yadda saxlanması, 404 səhifəsində yerində dəyişiklik və yüklənmə gedişatı hook-larını dəstəkləyir.

## İstifadə nümunəsi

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

## Parametrlər və ixraclar

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: marşrutlayıcını ilkinləşdirir və `[go, curState, cacheClear, unmount]` qaytarır
- İsteğe bağlı konfiqurasiyalar: `main` (əsas konteyner və ya seçici, standart `main.SiteMain`), `skip_li` (sərfiyyatı keç), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Status kodları: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Marşrut demetinin indeksləri: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Qaytarılan demetin indeksləri: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
