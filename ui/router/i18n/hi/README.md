# क्लाइंट-साइड रूटिंग और पेज स्विचिंग

चार आवश्यक फ़ंक्शनों का उपयोग करके रूटिंग को इनिशियलाइज़ करें। वैकल्पिक व्यवहार कॉन्फ़िगर करने के बाद, मुख्य कंटेनर को बाइंड करने के लिए `mount(main)` कॉल करें, जिससे साइट-इंटरनल लिंकों को इंटरसेप्ट करना शुरू हो जाता है।

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## चार आवश्यक फ़ंक्शन

- `routeParse(pathname, hash)` एक ऐरे `[lang, out, hash, canonicalPath?]` लौटाता है, क्रमशः भाषा, पेज पहचानकर्ता, एंकर और कैनोनिकल पाथ।
- `pageLoad(lang, out, signal)` पेज डेटा प्राप्त करता है और `[RT_OK, page_li, side_li?]` लौटाता है। पेज न मिलने पर `[RT_NOT_FOUND, page_li]` लौटाता है, नेटवर्क विफलता पर `[RT_NET_ERR, err]` लौटाता है।
- `viewLoad(page_li, is_nf, signal)` व्यू मॉड्यूल लोड करता है; `is_nf` संकेत देता है कि यह 404 पेज है या नहीं।
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` व्यू को माउंट करता है और वर्तमान पेज के अनमाउंट फ़ंक्शन लौटा सकता है।

## वैकल्पिक व्यवहार

- `setKeepScroll(['ui/index'])` पेज पहचानकर्ता के आधार पर उन सूचियों को निर्दिष्ट करता है जिनकी स्क्रॉल स्थिति याद रखनी है। पेज छोड़ने पर पाथ और क्वेरी पैरामीटर के अनुसार स्थिति सहेजी जाती है; साधारण लिंक से वापस आने पर व्यू माउंट होते ही स्थिति बहाल हो जाती है। एंकर वाले लिंक पहले लक्ष्य पर जाते हैं, जबकि ब्राउज़र के आगे-पीछे जाने पर भी छोड़ने की स्थिति बहाल होती है।
- `setSkip(prefix_li)` उन पाथ प्रीफ़िक्स को सेट करता है जिन्हें स्किप करना है। `setHashRoute(true)` ऑफ़लाइन एंकर रूटिंग के लिए है। `setCache(false)` और `setPrefetch(false)` क्रमशः पेज कैश और होवर-प्रीफ़ेच अक्षम करते हैं।
- `setOnStart(fn)` अनुरोध से पहले `fn(url)` निष्पादित करता है, जो लोडिंग रोकने का संकेत देने वाला फ़ंक्शन लौटा सकता है। `setInitialCleanup(fn)` प्रारंभिक पेज के लिए अनमाउंट लॉजिक प्रदान करता है।
- `setOnSwap(fn)` व्यू बदलने से पहले `fn(page_li, side_li, route_li, is_nf, signal)` निष्पादित करता है। `setOnDone(fn)` पूरा होने पर `fn(url, canonicalPath, hash, is_nf)` निष्पादित करता है। `setOnError(fn)` `fn(url, err)` प्राप्त करता है।

## पेज संचालन

`go(url, force?)` नेविगेशन शुरू करता है, `curState()` वर्तमान स्थिति पढ़ता है, और `cacheClear()` कैश साफ़ करता है। एप्लिकेशन छोड़ने पर `unmount()` कॉल करें, जो लंबित अनुरोध रद्द करेगा, लिसनर हटाएगा और वर्तमान पेज को अनमाउंट करेगा।
