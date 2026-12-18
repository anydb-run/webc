# Sadece dizi protokolüne dayalı istemci JSON artımlı yönlendiricisi

Aynı kök alan içindeki site içi bağlantıları yakalar, yalnızca dizi verileri yükleyerek sayfayı yenilemeden geçiş yapar; eşzamanlı iptal, bellek önbelleği, imleçle ön yükleme, kaydırma konumu hatırlama, 404 durumunda yerinde geçiş ve yükleme ilerleme kancalarını destekler.

## Kullanım örneği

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

## Parametreler ve dışa aktarılanlar

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Yönlendiriciyi başlatır ve `[go, curState, cacheClear, unmount]` döndürür
- İsteğe bağlı yapılandırma: `main` (ana kapsayıcı veya seçici, varsayılan `main.SiteMain`), `skip_li` (ön ekleri atla), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Durum kodları: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Yönlendirme demeti indisleri: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Dönen demet indisleri: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
