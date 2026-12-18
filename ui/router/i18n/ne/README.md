# शुद्ध ऐरे प्रोटोकलमा आधारित क्लाइएन्ट JSON इनक्रिमेन्टल राउटर

समान मूलका साइटभित्रका लिङ्कहरू रोकिएर, शुद्ध ऐरे डेटा लोड गरेर बिना रिफ्रेश पृष्ठ परिवर्तन गर्छ। यसले समानान्तर रद्दीकरण, मेमोरी क्यास, होभर प्रिफेच, स्क्रोल स्थिति स्मरण, 404 मा स्थानीय परिवर्तन र लोडिङ प्रगति हुकलाई समर्थन गर्छ।

## प्रयोग उदाहरण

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

## प्यारामिटर र एक्सपोर्ट

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: राउटर इनिसियलाइज गरी `[go, curState, cacheClear, unmount]` फिर्ता गर्छ
- वैकल्पिक कन्फिगरेसन: `main` (मुख्य कन्टेनर वा सिलेक्टर, डिफल्ट `main.SiteMain`), `skip_li` (प्रिफिक्स छोड्ने), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- स्टेटस कोड: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- राउट टपल इन्डेक्स: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- फिर्ता टपल इन्डेक्स: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
