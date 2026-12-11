# Side ಪಾರ್ಶ್ವ ಡ್ರಾಯರ್ ಪ್ಯಾನೆಲ್

ಗ್ಲಾಸ್‌ಮಾರ್ಫಿಸಂ ಸ್ಲೈಡ್-ಔಟ್ ಪಾರ್ಶ್ವ ಡ್ರಾಯರ್ ಘಟಕ, ಇದರಲ್ಲಿ `ui/Scroll` ವರ್ಚುವಲ್ ಸ್ಕ್ರೋಲಿಂಗ್ ಮತ್ತು ಓವರ್ಲೇ ಮುಚ್ಚುವಿಕೆ, Esc ಶಾರ್ಟ್‌ಕಟ್ ಹಾಗೂ ಮೊಬೈಲ್‌ನಲ್ಲಿ ಸ್ವೈಪ್ ಗೆಸ್ಚರ್‌ನಿಂದ ಮುಚ್ಚುವಿಕೆ ಒಳಗೊಂಡಿದೆ.

## ಬಳಕೆ

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ಡ್ರಾಯರ್ ವಿಷಯ'
  item.onclick = close
  body.append(item)
})

side.open()
```

## ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು

- `dom`: ಡ್ರಾಯರ್ ನೋಡ್ ಅನ್ನು ಅಳವಡಿಸುವ ಪಿತೃ ಕಂಟೇನರ್
- `side`: ಸ್ಲೈಡ್-ಔಟ್ ದಿಕ್ಕು, ಆಯ್ಕೆಗಳು `'left'` (ಡೀಫಾಲ್ಟ್), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: ವಿಷಯ ರೆಂಡರಿಂಗ್ ಕಾಲ್‌ಬ್ಯಾಕ್, ಸ್ವಚ್ಛತಾ ಫಂಕ್ಷನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಬಹುದು
- `onClose`: ಮುಚ್ಚುವಾಗ ಪ್ರಚೋದಿಸಲಾಗುವ ಕಾಲ್‌ಬ್ಯಾಕ್

`{ open, close, toggle, isOpen, body, sync, unmount }` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.
