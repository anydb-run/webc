# ಟ್ಯಾಬ್ ಪೇನಲ್ ಸ್ವಿಚ್ ಕಂಪೋನೆಂಟ್ (ಐಚ್ಛಿಕ ಪೇನಲ್‌ಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಶಾಶ್ವತ ಸಂಗ್ರಹಣೆಗೆ ಬೆಂಬಲ)

ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಟ್ಯಾಬ್ ಬಾರ್ ಕಂಪೋನೆಂಟ್; ಶುದ್ಧ ನ್ಯಾವಿಗೇಷನ್ ಟ್ಯಾಬ್ ಸ್ವಿಚ್ ಮತ್ತು ವಿಷಯಯುಕ್ತ ಪೇನಲ್‌ಗಳ ಟ್ಯಾಬ್ ವ್ಯೂ ಅನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.

## ಬಳಕೆಯ ಉದಾಹರಣೆ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮತ್ತು ಮರುಪಾವತಿ ಮೌಲ್ಯಗಳು

- `dom`: ಅಂಟಿಸುವ ಹೋಸ್ಟ್ ನೋಡ್
- `item_li`: ಟ್ಯಾಬ್ ಕಾನ್ಫಿಗರೇಷನ್ ಅರೆ `[[val, label, renderPanel?], ...]`; ಇದರಲ್ಲಿ `label` ಸ್ಟ್ರಿಂಗ್ ಅಥವಾ ಫಂಕ್ಷನ್ ಆಗಿರಬಹುದು
- `active_val`: ಡೀಫಾಲ್ಟ್ ಆಗಿ ಆಯ್ಕೆಮಾಡಲಾದ ಐಟಂನ ಮೌಲ್ಯ
- `onChange(val)`: ಆಯ್ಕೆಮಾಡಿದ ಐಟಂ ಬದಲಾದಾಗ ಕರೆಯಲಾಗುವ ಕಾಲ್‌ಬ್ಯಾಕ್
- `store_key`: ಐಚ್ಛಿಕ `localStorage` ಶಾಶ್ವತ ಸಂಗ್ರಹಣೆ ಕೀ ಹೆಸರು
- ಮರುಪಾವತಿ ಮೌಲ್ಯ `[setVal, unmount]`: ಸಕ್ರಿಯವಾಗಿ ಸ್ವಿಚ್ ಮಾಡುವ ಫಂಕ್ಷನ್ ಮತ್ತು ಸ್ವಚ್ಛತಾ ಫಂಕ್ಷನ್
