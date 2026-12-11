# Side साइड ड्रॉअर पैनल

ग्लास-मिमिक्री स्लाइड-आउट साइड ड्रॉअर कंपोनेंट, जिसमें `ui/Scroll` वर्चुअल स्क्रॉलिंग, मास्क क्लोज़र, Esc शॉर्टकट और मोबाइल स्वाइप-टू-क्लोज़ गेस्चर इनबिल्ट हैं।

## उपयोग

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ड्रॉअर की सामग्री'
  item.onclick = close
  body.append(item)
})

side.open()
```

## पैरामीटर

- `dom`: ड्रॉअर नोड को माउंट करने वाला पैरेंट कंटेनर
- `side`: स्लाइड-आउट दिशा, विकल्प `'left'` (डिफ़ॉल्ट), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: कंटेंट रेंडरिंग कॉलबैक, जो क्लीनअप फ़ंक्शन लौटा सकता है
- `onClose`: बंद होने पर ट्रिगर होने वाला कॉलबैक

`{ open, close, toggle, isOpen, body, sync, unmount }` लौटाता है।
