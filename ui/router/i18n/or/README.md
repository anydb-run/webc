# ଶୁଦ୍ଧ ଆରେ ପ୍ରୋଟୋକଲ୍‌ ଆଧାରିତ କ୍ଲାଏଣ୍ଟ JSON ଇନ୍କ୍ରିମେଣ୍ଟାଲ୍ ରାଉଟର୍

ସମାନ ମୂଳରୁ ଆସୁଥିବା ସାଇଟ୍‌ ଲିଙ୍କ୍‌ଗୁଡ଼ିକୁ ଅଟକାଇ, ଶୁଦ୍ଧ ଆରେ ଡାଟା ଲୋଡ୍‌ କରି ବିନା ରିଫ୍ରେଶ୍‌ରେ ପୃଷ୍ଠା ବଦଳାଏ, ଏବଂ ସମକାଳୀନ ବାତିଲ, ମେମୋରି କ୍ୟାଶ୍‌, ହୋଭର୍‌ ପ୍ରିଫେଚ୍‌, ସ୍କ୍ରୋଲ୍‌ ସ୍ଥିତି ସ୍ମୃତି, 404 ସ୍ଥାନରେ ପୃଷ୍ଠା ବଦଳ ଏବଂ ଲୋଡ୍‌ ପ୍ରଗତି ହୁକ୍‌କୁ ସମର୍ଥନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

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

## ପାରାମିଟର୍‌ ଓ ଏକ୍ସପୋର୍ଟ୍

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ରାଉଟର୍‌କୁ ଆରମ୍ଭ କରି `[go, curState, cacheClear, unmount]` ଫେରାଏ
- ବୈକଳ୍ପିକ କନଫିଗରେସନ୍‌: `main`（ମୁଖ୍ୟ କଣ୍ଟେନର୍‌ କିମ୍ବା ସିଲେକ୍ଟର୍‌, ଡିଫଲ୍ଟ `main.SiteMain`）、`skip_li`（ପ୍ରିଫିକ୍ସ୍‌କୁ ଛାଡ଼ିବା）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- ଷ୍ଟେଟସ୍‌ କୋଡ୍‌: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- ରାଉଟ୍‌ ଟୁପଲ୍‌ ଇଣ୍ଡେକ୍ସ୍‌: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- ଫେରାଉଥିବା ଟୁପଲ୍‌ ଇଣ୍ଡେକ୍ସ୍‌: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
