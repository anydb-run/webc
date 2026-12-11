# ಶೂನ್ಯ ರಿಫ್ರೆಶ್ SSG ಪುಟದ ಸಾಫ್ಟ್ ಜಂಪ್ ಮತ್ತು ಐಸ್‌ಲ್ಯಾಂಡ್ ಜೀವನಚಕ್ರ

`ui/link` ಮತ್ತು Fetch + DOMParser ಆಧಾರಿತ ಪ್ರೋಗ್ರೆಸಿವ್ ಎನ್‌ಹ್ಯಾನ್ಸ್‌ಡ್ PJAX ಎಂಜಿನ್ (ವೆಬ್‌ಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ): ಸಮಾನ ಮೂಲದ ಗುರಿ HTML ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಡೆಯುತ್ತದೆ, ಹೆಡರ್ ಶೈಲಿಗಳು ಮತ್ತು ಅಗತ್ಯಾನುಸಾರ ಮಾಡ್ಯೂಲ್ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳನ್ನು ಸಮನ್ವಯಿಸುತ್ತದೆ, ಹಳೆಯ ಪುಟದ ಐಸ್‌ಲ್ಯಾಂಡ್ ಅನ್ನು ಅನ್‌ಮೌಂಟ್ ಮಾಡಿ ಹೊಸ ಪುಟದ ಐಸ್‌ಲ್ಯಾಂಡ್ ಅನ್ನು ಮೌಂಟ್ ಮಾಡುತ್ತದೆ.

## ಬಳಕೆಯ ಉದಾಹರಣೆ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಇಂಟರ್‌ಫೇಸ್ ಮತ್ತು ಕಾನ್ಫಿಗರೇಶನ್ ಸ್ಥಿರಾಂಕಗಳು

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` ರೂಪದಲ್ಲಿ ಕಾನ್ಫಿಗರೇಶನ್‌ಗಳನ್ನು ನೀಡಿ (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- `pjaxHook(key, mountFn)`: ಹಲವು ಎಂಟ್ರಿ ಬಂಡಲ್‌ಗಳಲ್ಲಿ ಪುಟದ ಐಸ್‌ಲ್ಯಾಂಡ್ ಮೌಂಟ್ ಕಾಲ್‌ಬ್ಯಾಕ್ `mountFn(main, url, path, hash) => unmount` ಅನ್ನು ಐಡೆಂಪೋಟೆಂಟಲ್‌ಾಗಿ ನೋಂದಾಯಿಸುತ್ತದೆ
- `pjaxGo(url)`: ಪ್ರೋಗ್ರಾಂಮಾಟಿಕ್ ರೀತಿಯಲ್ಲಿ ಸೈಟ್‌ನೊಳಗಿನ ರಿಫ್ರೆಶ್ ಇಲ್ಲದ ಜಂಪ್ ಅನ್ನು ಪ್ರೇರೇಪಿಸುತ್ತದೆ
