# Кліентскі JSON-інкрементны маршрутызатар на аснове пратаколу чыстых масіваў

Перахоплівае ўнутрысайтовыя спасылкі з аднаго дамена і забяспечвае пераключэнне старонак без абнаўлення праз загрузку даных у выглядзе чыстага масіву. Падтрымлівае адмену адначасовых запытаў, аператыўную памяць, папярэднюю загрузку пры наваджанні, захаванне пазіцыі пракручвання, пераключэнне на месцы пры 404 і хукі прагрэсу загрузкі.

## Прыклад выкарыстання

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

## Параметры і экспарты

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: ініцыялізуе маршрутызатар і вяртае `[go, curState, cacheClear, unmount]`
- Даступныя налады: `main` (асноўны кантэйнер або селектар, па змаўчанні `main.SiteMain`), `skip_li` (прапусціць прэфікс), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Коды стану: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Індэксы элементаў маршрутнага картэжа: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Індэксы элементаў вяртальнага картэжа: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
