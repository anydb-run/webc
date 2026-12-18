# শুদ্ধ এৰে প্ৰটকলৰ ওপৰত আধাৰিত ক্লায়েণ্ট JSON ইনক্ৰিমেণ্টেল ৰাউটাৰ

একে উৎসৰ সাইট-অন্তৰ্গত লিংক আটকাই ধৰি, শুদ্ধ এৰে ডেটা লোড কৰি ৰিফ্ৰেশ নকৰাকৈ পৃষ্ঠা সলনি কৰা হয়; সমকালীন বাতিল, মেমৰী কেছ, হ'ভাৰ প্ৰিফেচ, স্ক্ৰ'ল পজিছন স্মৃতি, 404 তেই স্থানীয় পৃষ্ঠা সলনি কৰা আৰু লোডিং প্ৰগ্ৰেছ হুক সমৰ্থিত।

## ব্যৱহাৰৰ উদাহৰণ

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

## পেৰামিটাৰ আৰু এক্সপ'ৰ্ট

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ৰাউটাৰ আৰম্ভ কৰি `[go, curState, cacheClear, unmount]` ৰিটাৰ্ন কৰে
- ঐচ্ছনিক কনফিগাৰেচন: `main`（মূল কনটেইনাৰ বা ছেলেক্টৰ, ডিফল্টত `main.SiteMain`）、`skip_li`（প্ৰিফিক্স বাদ দিয়া）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- ষ্টেটাছ কোড: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- ৰাউট টুপলৰ ইণ্ডেক্স: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- ৰিটাৰ্ন টুপলৰ ইণ্ডেক্স: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
