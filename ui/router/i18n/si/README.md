# ශුද්ධ ඇරේ ප්‍රොටෝකෝලය මත පදනම් වූ පාරිභෝගික JSON ඉන්ක්‍රිමෙන්ටල් රවුටරය

එකම මූලාශ්‍රයේ දේශීය සබැඳි අවහිර කර, ශුද්ධ ඇරේ දත්ත ආයාත් කිරීමෙන් නැවුම් නොකර පිටුව මාරු කිරීම සිදු කරයි; සමකාලීන අවලංගු කිරීම, මතක කැෂ්, හෝවර් පූර්ව-ආයාත්, ස්ක්‍රෝල් ස්ථාන මතකය, 404 එම ස්ථානයේම මාරු කිරීම සහ ආයාත් ප්‍රගති හුක් සඳහා සහාය දක්වයි.

## භාවිත උදාහරණය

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

## පරාමිති සහ අපනයන

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：රවුටරය ආරම්භ කර `[go, curState, cacheClear, unmount]` ආපසු ලබා දෙයි
- විකල්ප සැකසුම්：`main`（මූලික කොන්ටේනරය හෝ තෝරන්නා, ඩිෆෝල්ට් `main.SiteMain`）、`skip_li`（පූර්වපදය නොසලකා හැරීම）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- අවස්ථා කේත：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- රවුටින් ටුපල් දර්ශක：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- ආපසු ලැබෙන ටුපල් දර්ශක：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
