# क्लायंट-साइड रूटिंग आणि पृष्ठ स्विचिंग

चार आवश्यक फंक्शन्सद्वारे रूटिंग इनिशियलाइझ करा. पर्यायी वर्तन कॉन्फिगर केल्यानंतर, मुख्य कंटेनरशी बाइंड करण्यासाठी `mount(main)` कॉल करा आणि साइटमधील लिंक्स इंटरसेप्ट करण्यास सुरुवात करा.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## चार आवश्यक फंक्शन्स

- `routeParse(pathname, hash)` हे `[lang, out, hash, canonicalPath?]` परत करते; अनुक्रमे भाषा, पृष्ठ ओळख, अँकर आणि कॅनोनिकल पाथ.
- `pageLoad(lang, out, signal)` हे पृष्ठाचा डेटा मिळवते आणि `[RT_OK, page_li, side_li?]` परत करते. पृष्ठ सापडले नाही तर `[RT_NOT_FOUND, page_li]` आणि नेटवर्क त्रुटी झाल्यास `[RT_NET_ERR, err]` परत करते.
- `viewLoad(page_li, is_nf, signal)` हे व्ह्यू मॉड्यूल लोड करते; `is_nf` हे 404 पृष्ठ आहे की नाही ते दर्शवते.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` हे व्ह्यू माउंट करते आणि सध्याच्या पृष्ठासाठी अनमाउंट फंक्शन परत करू शकते.

## पर्यायी वर्तन

- `setKeepScroll(['ui/index'])` हे पृष्ठ ओळखीनुसार स्क्रॉल स्थान जतन करायच्या सूचीत नमूद करते. पृष्ठ सोडताना पाथ आणि क्वेरी पॅरामीटरनुसार स्थान जतन केले जाते; सामान्य लिंकवर परतल्यास व्ह्यू माउंट झाल्यानंतर ते त्वरित पुनर्स्थापित होते. अँकर असलेल्या लिंकसाठी प्राधान्याने लक्ष्यावर जाऊन स्थान ठरवले जाते; ब्राउझरचे फॉरवर्ड आणि बॅक क्रियाकलापही सोडतानाचे स्थान पुनर्स्थापित करतात.
- `setSkip(prefix_li)` हे वगळायच्या पाथ प्रीफिक्सेस सेट करते. `setHashRoute(true)` हे ऑफलाइन अँकर रूटिंगसाठी वापरले जाते. `setCache(false)` आणि `setPrefetch(false)` अनुक्रमे पृष्ठ कॅशिंग आणि होव्हर प्रीफेचिंग बंद करतात.
- `setOnStart(fn)` हे विनंतीपूर्वी `fn(url)` चालवते आणि लोडिंग थांबवण्यासाठी फंक्शन परत करू शकते. `setInitialCleanup(fn)` हे प्रारंभिक पृष्ठासाठी अनमाउंट लॉजिक प्रदान करते.
- `setOnSwap(fn)` हे व्ह्यू बदलण्यापूर्वी `fn(page_li, side_li, route_li, is_nf, signal)` चालवते. `setOnDone(fn)` हे पूर्ण झाल्यानंतर `fn(url, canonicalPath, hash, is_nf)` चालवते. `setOnError(fn)` हे `fn(url, err)` स्वीकारते.

## पृष्ठ क्रिया

`go(url, force?)` हे नेव्हिगेशन सुरू करते; `curState()` हे सध्याचे स्थान वाचते आणि `cacheClear()` हे कॅश साफ करते. अॅप सोडताना `unmount()` कॉल करा; त्यामुळे प्रलंबित विनंत्या रद्द होतात, लिसनर्स काढले जातात आणि सध्याचे पृष्ठ अनमाउंट होते.
