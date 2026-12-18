# শুধুমাত্র অ্যারে-প্রোটোকলভিত্তিক ক্লায়েন্ট-সাইড JSON ইনক্রিমেন্টাল রাউটার

একই ডোমেইনের সাইট-ইনটের্নাল লিংক ইন্টারসেপ্ট করে, শুধুমাত্র অ্যারে ডেটা লোড করে রিফ্রেশ-বিহীন পৃষ্ঠা-সুইচিং সম্ভব; সমান্তরাল ক্যান্সেলেশন, মেমোরি ক্যাশ, হোভার প্রিফেচ, স্ক্রল পজিশন মেমোরি, 404 ইন-প্লেস সুইচ এবং লোডিং প্রগ্রেস হুক সাপোর্ট।

## ব্যবহারের উদাহরণ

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

## প্যারামিটার ও এক্সপোর্ট

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：রাউটার ইনিশিয়ালাইজ করে এবং `[go, curState, cacheClear, unmount]` রিটার্ন করে
- ঐচ্ছিক কনফিগারেশন: `main`（প্রধান কনটেইনার বা সিলেক্টর, ডিফল্ট `main.SiteMain`）、`skip_li`（প্রিফিক্স স্কিপ）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- স্ট্যাটাস কোড: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- রাউট টুপল ইনডেক্স: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- রিটার্ন টুপল ইনডেক্স: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
