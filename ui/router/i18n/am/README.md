# በንጹሕ የአሬይ ፕሮቶኮል ላይ የተመሠረተ የክላይንት JSON ኢንክሪመንታል ራውተር

ከአንድ ሶርስ የሚመጡ የድር ገጽ ሊንኮችን ይከታተላል፤ ንጹሕ የአሬይ መረጃን በመጫን ያለ ሪሌድ ገጽ መቀየርን ያስፈውሻል፤ ተመሳሳይ ጊዜ መሰረዝ፣ የሜሞሪ ካሽ፣ በሆቨር ጊዜ ቅድመ-መሳብ፣ የስክሮል ቦታ መታወስ፣ 404 በቦታው ላይ መቀየር እና የመጫን ሂደት ሃክስን ይደግፋል።

## የአጠቃቀም ምሳሌ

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

## መለኪያዎች እና ውጤቶች

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`፦ ራውተሩን ይጀምራል እና `[go, curState, cacheClear, unmount]`ን ይመልሳል
- አማራጭ ኮንፊገሬሽን፦ `main`（ዋናው ኮንቴይነር ወይም ምርጫ፣ በነባሪ `main.SiteMain`）、`skip_li`（ፕሬፊክስን መሰረዝ）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- የሁኔታ ኮዶች፦ `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- የራውት ቱፕል ኢንዴክሶች፦ `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- የመመልሻ ቱፕል ኢንዴክሶች፦ `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
