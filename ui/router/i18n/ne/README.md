# क्लाइएण्ट साइड राउटिङ र पृष्ठ स्विचिङ

चारवटा आवश्यक फलनहरू प्रयोग गरी राउटिङ सुरु गर्नुहोस्। वैकल्पिक व्यवहार कनफिगर गरेपछि, `mount(main)` कल गरी मुख्य कन्टेनरसँग बाँध्नुहोस् र साइटभित्रका लिङ्कहरू इन्टरसेप्ट गर्न सुरु गर्नुहोस्।

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## चारवटा आवश्यक फलनहरू

- `routeParse(pathname, hash)` ले `[lang, out, hash, canonicalPath?]` फिर्ता गर्छ, क्रमशः भाषा, पृष्ठ पहिचान, एङ्कर र मानकीकृत पथ।
- `pageLoad(lang, out, signal)` ले पृष्ठ डेटा प्राप्त गर्छ र `[RT_OK, page_li, side_li?]` फिर्ता गर्छ। पृष्ठ नभेटिए `[RT_NOT_FOUND, page_li]` र नेटवर्क विफलतामा `[RT_NET_ERR, err]` फिर्ता गर्छ।
- `viewLoad(page_li, is_nf, signal)` ले भ्यु मोड्युल लोड गर्छ, `is_nf` ले यो 404 पृष्ठ हो कि होइन जनाउँछ।
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ले भ्यु माउन्ट गर्छ र यस पृष्ठको अनमाउन्ट फलन फिर्ता गर्न सक्छ।

## वैकल्पिक व्यवहारहरू

- `setKeepScroll(['ui/index'])` ले पृष्ठ पहिचानअनुसार स्क्रोल स्थान सम्झनुपर्ने सूची निर्दिष्ट गर्छ। छोड्दा पथ र क्वेरी प्यारामिटरअनुसार स्थान सेभ गरिन्छ; सामान्य लिङ्कबाट फर्कँदा भ्यु माउन्ट भएलगत्तै स्थान पुनःस्थापित हुन्छ। एङ्कर भएका लिङ्कले प्राथमिकतासाथ लक्ष्यमा पुग्छन्, र ब्राउजर अगाडि-पछाडि बटनले छोड्दाको स्थान पुनःस्थापित गर्छ।
- `setSkip(prefix_li)` ले बाईपास गर्ने पथ प्रिफिक्स सेट गर्छ। `setHashRoute(true)` अफलाइन एङ्कर राउटिङका लागि प्रयोग हुन्छ। `setCache(false)` र `setPrefetch(false)` ले क्रमशः पृष्ठ क्यास र होभर प्रिफेच बन्द गर्छन्।
- `setOnStart(fn)` ले अनुरोध अघि `fn(url)` चलाउँछ र लोड रोक्ने संकेत दिने फलन फिर्ता गर्न सक्छ। `setInitialCleanup(fn)` ले प्रारम्भिक पृष्ठको अनमाउन्ट लजिक प्रदान गर्छ।
- `setOnSwap(fn)` ले भ्यु स्वाप हुनुअघि `fn(page_li, side_li, route_li, is_nf, signal)` चलाउँछ। `setOnDone(fn)` ले सम्पन्न भएपछि `fn(url, canonicalPath, hash, is_nf)` चलाउँछ। `setOnError(fn)` ले `fn(url, err)` प्राप्त गर्छ।

## पृष्ठ सञ्चालनहरू

`go(url, force?)` ले नेभिगेसन सुरु गर्छ, `curState()` ले वर्तमान स्थान पढ्छ, `cacheClear()` ले क्यास खाली गर्छ। एप्लिकेसन छोड्दा `unmount()` कल गर्नुहोस्; यसले चलिरहेका अनुरोध रद्द गर्छ, लिसनरहरू हटाउँछ र वर्तमान पृष्ठ अनमाउन्ट गर्छ।
