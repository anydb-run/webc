# ಲೇಖನದ ವಿಷಯಸೂಚಿ ನ್ಯಾವಿಗೇಷನ್

`Menu` ಮತ್ತು `scrollSpy` ಸಂಯೋಜನೆಯ ಮೇಲೆ ಆಧಾರಿತ ಬಲಪಾರ್ಶ್ವದ ತೇಲುವ ವಿಷಯಸೂಚಿ ಘಟಕ; ಲೇಖನ ಕಂಟೇನರ್‌ನಿಂದ `id` ಹೊಂದಿರುವ ಶೀರ್ಷಿಕೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದು, ಸ್ಕ್ರೋಲ್-ಅನುಗುಣ ಹೈಲೈಟಿಂಗ್, ಮತ್ತು SSG ಸ್ಥಿರ ವಿಷಯಸೂಚಿಯ ನೇರ ಹೈಡ್ರೇಷನ್ ಅನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.

## ಬಳಕೆಯ ಉದಾಹರಣೆ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ಸ್ವಯಂಚಾಲಿತ ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ರೆಂಡರಿಂಗ್
const [setSource, setTitle, unmount] = Toc(aside, 'ವಿಷಯ ಸೂಚಿ', spyScan(article_el))

// SSG ಸ್ಥಿರ ಹೈಡ್ರೇಷನ್
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮತ್ತು ಎಕ್ಸ್‌ಪೋರ್ಟ್‌ಗಳು

- ಡೀಫಾಲ್ಟ್ ಆಗಿ `Toc(dom, title, src, scroll_view = window, offset = 110)` ಅನ್ನು ರಫ್ತು ಮಾಡಲಾಗಿದೆ: `src` ಅನ್ನು `[[id, label, level, el?], ...]` ಅರೆಯಾಗಿಸಲಾಗಿದೆ, ಇದು `spyScan` ಔಟ್‌ಪುಟ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗಿದೆ, ಮತ್ತು `[setSource, setTitle, unmount]` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ; ಕಂಟೇನರ್‌ನಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕಾದರೆ ಮೊದಲು `spyScan(container)` ಅನ್ನು ಕರೆಯಬೇಕು
- ನಾಮಿತ ಎಕ್ಸ್‌ಪೋರ್ಟ್ `tocHydrate(root, scroll_view = window, offset = 110)`：ಸ್ಥಿರವಾಗಿ ರೆಂಡರ್ ಮಾಡಲಾದ `.Menu.Toc` ನೋಡ್‌ಗಳನ್ನು ವಹಿಸಿಕೊಂಡು ಸ್ಕ್ರೋಲ್ ಹೈಲೈಟಿಂಗ್‌ಗಳನ್ನು ಬೈಂಡ್ ಮಾಡುತ್ತದೆ; ಅನ್‌ಮೌಂಟ್ ಫಂಕ್ಷನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
