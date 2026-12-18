# خالص اَری پروٹوکول پر مبنی کلائنٹ JSON انکریمنٹل روٹر

یک ہی ڈومین کے اندرونی لنکس کو انٹرسیپٹ کرکے، خالص اَری ڈیٹا لوڈ کر کے بغیر ریفریش کیے صفحہ تبدیل کرتا ہے، اور ہم وقت کینسلیشن، میموری کیش، ہوور پر پریفیچ، اسکرول پوزیشن میموری، 404 پر مقامی تبدیلی اور لوڈنگ پروگریس ہکس کی سہولت فراہم کرتا ہے۔

## استعمال کی مثال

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

## پیرامیٹرز اور ایکسپورٹس

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：روٹر کو انیشلائز کرتا ہے اور `[go, curState, cacheClear, unmount]` واپس کرتا ہے
- اختیاری کانسفیگریشن：`main`（مرکزی کنٹینر یا سلیکٹر، ڈیفالٹ `main.SiteMain`）、`skip_li`（پریفکس کو سکیپ کرنا）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- اسٹیٹس کوڈز：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- روٹ ٹیپل کے انڈیکس：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- واپس کیے گئے ٹیپل کے انڈیکس：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
