# शुद्ध ऐरे प्रोटोकॉल पर आधारित क्लाइंट JSON इंक्रीमेंटल राउटर

समान-मूल वाले साइट-आंतरिक लिंक को इंटरसेप्ट करता है, शुद्ध ऐरे डेटा लोड करके बिना रिफ्रेश के पेज बदलना संभव करता है, समवर्ती रद्दीकरण, मेमोरी कैश, होवर प्रीफ़ेच, स्क्रॉल पोज़िशन मेमोरी, 404 स्थानीय स्विच और लोडिंग प्रोग्रेस हुक का समर्थन करता है।

## उपयोग उदाहरण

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

## पैरामीटर और एक्सपोर्ट

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: राउटर को इनिशियलाइज़ करता है और `[go, curState, cacheClear, unmount]` लौटाता है
- वैकल्पिक कॉन्फ़िग: `main` (मुख्य कंटेनर या सिलेक्टर, डिफ़ॉल्ट `main.SiteMain`), `skip_li` (प्रीफ़िक्स स्किप करें), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- स्टेट कोड: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- राउट टपल इंडेक्स: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- लौटाए टपल इंडेक्स: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
