# பல்மொழி மாற்றப் பொத்தான் மற்றும் மெய்நிகர் உருட்டல் தேர்வு டோல்-அப்

`@i18n.site/lang` மொழிப் பட்டியலை ஒருங்கிணைத்து, `Box` மற்றும் `Scroll` ஆகியவற்றை இணைத்து புதுப்பிப்பு இல்லாத மொழி மாற்ற அனுபவத்தை வழங்குகிறது.

## பயன்பாட்டு எடுத்துக்காட்டு

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## இன்டர்ஃபேஸ் விளக்கம்

- இயல்பு ஏற்றுமதி `I18n(dom, code_li, pop_dom, onPick)`: மொழி ஐகான் பொத்தானை இணைத்து `unmount()` ஐ திரும்பித் தருகிறது
- பெயரிடப்பட்ட ஏற்றுமதி `i18nOpen(pop_dom, code_li, onPick, onClose)`: நேரடியாக மொழித் தேர்வு டோல்-அப்களை திறக்கிறது
