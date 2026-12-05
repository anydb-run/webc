# ಬಹುಭಾಷೆ ಬದಲಾವಣೆ ಬಟನ್ ಮತ್ತು ವರ್ಚುವಲ್ ಸ್ಕ್ರೋಲ್ ಆಯ್ಕೆ ಪಾಪ್-ಅಪ್

`@i18n.site/lang` ಭಾಷಾ ಪಟ್ಟಿಯನ್ನು ಸಂಯೋಜಿಸಿ, `Box` ಮತ್ತು `Scroll` ಜೊತೆಗೆ ರಿಫ್ರೇಶ್ ಇಲ್ಲದೆ ಭಾಷೆ ಬದಲಾವಣೆ ಅನುಭವವನ್ನು ನೀಡಲಾಗುತ್ತದೆ.

## ಬಳಕೆಯ ಉದಾಹರಣೆ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ಇಂಟರ್‌ಫೇಸ್ ವಿವರಣೆ

- ಡೀಫಾಲ್ಟ್ ಆಗಿ `I18n(dom, code_li, pop_dom, onPick)` ಅನ್ನು ರಫ್ತು ಮಾಡುತ್ತದೆ: ಭಾಷಾ ಐಕಾನ್ ಬಟನ್ ಅನ್ನು ಮೌಂಟ್ ಮಾಡಿ `unmount()` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- `i18nOpen(pop_dom, code_li, onPick, onClose)` ಅನ್ನು ನಾಮ ನಿರ್ದೇಶಿತವಾಗಿ ರಫ್ತು ಮಾಡಿ: ನೇರವಾಗಿ ಭಾಷಾ ಆಯ್ಕೆ ವಿಂಡೋವನ್ನು ಪಾಪ್-ಅಪ್ ಮಾಡುತ್ತದೆ
