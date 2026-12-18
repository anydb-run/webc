# ಶುದ್ಧ ಅರೆ ಪ್ರೋಟೋಕಾಲ್ ಆಧಾರಿತ ಕ್ಲೈಂಟ್ JSON ಇಂಕ್ರಿಮೆಂಟಲ್ ರೂಟರ್

ಒಂದೇ ಮೂಲದ ಸೈಟ್‌ನೊಳಗಿನ ಲಿಂಕ್‌ಗಳನ್ನು ತಡೆಹಿಡ್ದು, ಶುದ್ಧ ಅರೆ ದತ್ತಾಂಶವನ್ನು ಲೋಡ್ ಮಾಡುವ ಮೂಲಕ ರಿಫ್ರೆಶ್ ಮಾಡದೆ ಪುಟ ಬದಲಾವಣೆ ಸಾಧಿಸಲಾಗುತ್ತದೆ; ಸಮಕಾಲಿಕ ರದ್ದತಿ, ಮೆಮೊರಿ ಕ್ಯಾಶ್, ಹೋವರ್ ಪ್ರಿಫೆಚ್, ಸ್ಕ್ರೋಲ್ ಸ್ಥಾನ ನೆನಪು, 404 ಇದೇ ಸ್ಥಳದಲ್ಲಿ ಬದಲಾವಣೆ ಮತ್ತು ಲೋಡಿಂಗ್ ಪ್ರಗತಿ ಹುಕ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.

## ಬಳಕೆ ಉದಾಹರಣೆ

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

## ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮತ್ತು ಎಕ್ಸ್‌ಪೋರ್ಟ್‌ಗಳು

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})` : ರೂಟರ್ ಅನ್ನು ಆರಂಭಿಸಿ `[go, curState, cacheClear, unmount]` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- ಐಚ್ಛಿಕ ಕಾನ್ಫಿಗರೇಶನ್‌ಗಳು: `main` (ಮುಖ್ಯ ಕಂಟೇನರ್ ಅಥವಾ ಸೆಲೆಕ್ಟರ್, ಡೀಫಾಲ್ಟ್ `main.SiteMain`), `skip_li` (ಪ್ರೀಫಿಕ್ಸ್ ಹಿಂಟಡುಹಾಕು), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- ಸ್ಥಿತಿ ಕೋಡ್‌ಗಳು: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- ರೂಟಿಂಗ್ ಟಪಲ್ ಸೂಚ್ಯಂಕಗಳು: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- ಹಿಂತಿರುಗುವ ಟಪಲ್ ಸೂಚ್ಯಂಕಗಳು: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
