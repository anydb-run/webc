# Цэвэр массивын протоколд суурилсан клиентийн JSON нэмэлт чиглүүлэгч

Нэг гаралтай дотоод линкүүдийг хааж, цэвэр массивын өгөгдөл ачаалснаар шинэчлэлгүй хуудас солих боломжийг олгодог. Зэрэгцүүлэн цуцлах, санах ойн кэш, хөндлөн урьдчилан ачаалал, гүйлгэх байрлалыг санах, 404 алдааг тухайн байрныг нь солих, ачааллын явцын хук зэрэг функцийг дэмжинэ.

## Хэрэглээний жишээ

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

## Параметрүүд болон экспортууд

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：Чиглүүлэгчийг анхдагч байдлаар тохируулж, `[go, curState, cacheClear, unmount]` буцаан өгнө
- Сонголтын тохиргоо：`main`（гол контейнер эсвэл сонгогч, анхдагч нь `main.SiteMain`）、`skip_li`（урд нэрийг алгасах）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Статусын код：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Чиглүүлэлтийн кортежийн индекс：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Буцаах кортежийн индекс：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
