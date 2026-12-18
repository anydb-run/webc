# शुद्ध ऐरे प्रोटोकॉलवर आधारित क्लायंट-साइड JSON इन्क्रीमेंटल राउटर

समान मूळवरील साइट-अंतर्गत लिंक्स अडवून, शुद्ध ऐरे डेटा लोड करून रिफ्रेशशिवाय पृष्ठस्विचिंग साध्य होते; समकालिक रद्दीकरण, मेमरी कॅशिंग, होव्हर प्रीफेच, स्क्रोल स्थान स्मरण, 404 स्थानिक स्विचिंग आणि लोडिंग प्रगती हुक्स समर्थित आहेत.

## वापराचे उदाहरण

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

## पॅरामीटर आणि निर्यात

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: राउटर इनिशियलाइझ करून `[go, curState, cacheClear, unmount]` परत करते
- ऐच्छिक कॉन्फिग: `main` (मुख्य कंटेनर किंवा सिलेक्टर, डीफॉल्ट `main.SiteMain`), `skip_li` (प्रीफिक्स वगळा), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- स्थिती कोड: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- रूट टपल इंडेक्स: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- परतीचा टपल इंडेक्स: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
