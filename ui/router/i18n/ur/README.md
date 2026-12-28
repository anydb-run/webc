# کلائنٹ سائیڈ روٹنگ اور صفحہ تبدیلی

چار لازمی فنکشنز کے ذریعے روٹنگ انیشیلائز کریں۔ اختیاری طرزِ عمل کی تشکیل کے بعد، `mount(main)` کال کر کے مرکزی کنٹینر بائنڈ کریں اور سائٹ کے اندرونی لنکس کو انٹرسیپٹ کرنا شروع کریں۔

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## چار لازمی فنکشنز

- `routeParse(pathname, hash)` آرے واپس کرتا ہے `[lang, out, hash, canonicalPath?]`، بالترتیب زبان، صفحے کی شناخت، اینکر اور معیاری پاتھ۔
- `pageLoad(lang, out, signal)` صفحے کا ڈیٹا حاصل کرتا ہے اور `[RT_OK, page_li, side_li?]` واپس کرتا ہے۔ صفحہ نہ ملنے پر `[RT_NOT_FOUND, page_li]`، نیٹ ورک ناکامی پر `[RT_NET_ERR, err]` واپس کرتا ہے۔
- `viewLoad(page_li, is_nf, signal)` ویو ماڈیول لوڈ کرتا ہے؛ `is_nf` بتاتا ہے کہ آیا یہ 404 صفحہ ہے۔
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ویو ماؤنٹ کرتا ہے اور اس صفحے کے اَن ماؤنٹ فنکشن واپس کر سکتا ہے۔

## اختیاری طرزِ عمل

- `setKeepScroll(['ui/index'])` صفحے کی شناخت کے مطابق ان صفحات کی فہرست مقرر کرتا ہے جن کی اسکرول پوزیشن یاد رکھنی ہے۔ چھوڑتے وقت پاتھ اور کوئری پیرامیٹرز کے مطابق پوزیشن محفوظ کی جاتی ہے؛ عام لنکس پر واپسی کے دوران ویو ماؤنٹ ہوتے ہی پوزیشن بحال ہو جاتی ہے۔ اینکر والے لنکس پہلے مطلوبہ مقصد پر جاتے ہیں، جبکہ براؤزر کے آگے اور پیچھے جانے پر بھی چھوڑتے وقت کی پوزیشن بحال رہتی ہے۔
- `setSkip(prefix_li)` ان پاتھ پریفکسز کو مقرر کرتا ہے جنہیں نظرانداز کرنا ہے۔ `setHashRoute(true)` آف لائن اینکر روٹنگ کے لیے ہے۔ `setCache(false)` اور `setPrefetch(false)` بالترتیب صفحہ کی کیش اور ہوفر پر پیشگی فچ کو غیر فعال کرتے ہیں۔
- `setOnStart(fn)` درخواست سے پہلے `fn(url)` چلاتا ہے، جو لوڈنگ روکنے کا اشارہ دینے والا فنکشن واپس کر سکتا ہے۔ `setInitialCleanup(fn)` ابتدائی صفحے کے اَن ماؤنٹ منطق فراہم کرتا ہے۔
- `setOnSwap(fn)` ویو تبدیل ہونے سے پہلے `fn(page_li, side_li, route_li, is_nf, signal)` چلاتا ہے۔ `setOnDone(fn)` مکمل ہونے پر `fn(url, canonicalPath, hash, is_nf)` چلاتا ہے۔ `setOnError(fn)` کو `fn(url, err)` موصول ہوتا ہے۔

## صفحہ آپریشنز

`go(url, force?)` نیویگیشن شروع کرتا ہے، `curState()` موجودہ مقام پڑھتا ہے، `cacheClear()` کیش صاف کرتا ہے۔ ایپلیکیشن چھوڑتے وقت `unmount()` کال کریں تاکہ زیرِ عمل درخواستیں منسوخ ہوں، لسنرز ہٹ جائیں اور موجودہ صفحہ اَن ماؤنٹ ہو۔
