# किबोर्ड इनपुट अवस्था पहिचान र एक्सेसिबिलिटी ट्रिगर

सम्पादनयोग्य इनपुट तत्त्व पहिचान र Enter / Space किबोर्ड सक्रियण बाइन्डिङ उपलब्ध गराउँछ, जसलाई कस्टम बटन र ग्लोबल शर्टकटमा प्रयोग गर्न सकिन्छ।

## प्रयोग उदाहरण

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## निर्यात इन्टरफेस

- `isEditable(el)`: नोड `INPUT`, `TEXTAREA`, `SELECT` वा सम्पादनयोग्य क्षेत्र हो कि होइन भनी जाँच गर्छ
- `onKeyTap(el, fn)`: गैर-नेटिभ बटन नोडमा `Enter` र `Space` कुञ्जी ट्रिगर बाइन्ड गर्छ र अनबाइन्ड फलन फर्काउँछ
