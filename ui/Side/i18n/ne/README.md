# Side साइड ड्रअर प्यानल

ग्लास-मोर्फीज्म स्लाइड-आउट साइड ड्रअर कम्पोनेन्ट, जसमा `ui/Scroll` भर्चुअल स्क्रोलिङ, ओभरलेद्वारा बन्द गर्ने, Esc शार्टकट र मोबाइलमा स्वाइप ह्यान्डलले बन्द गर्ने सुविधा अन्तर्निहित छन्।

## प्रयोग

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ड्रअर सामग्री'
  item.onclick = close
  body.append(item)
})

side.open()
```

## प्यारामिटरहरू

- `dom`: ड्रअर नोड जडान गरिने पेरेन्ट कन्टेनर
- `side`: स्लाइड-आउट दिशा, वैकल्पिक रूपमा `'left'` (डिफल्ट), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: सामग्री रेन्डर गर्ने कलब्याक, जसले क्लिनअप फङ्सन फिर्ता गर्न सक्छ
- `onClose`: बन्द हुँदा ट्रिगर हुने कलब्याक

`{ open, close, toggle, isOpen, body, sync, unmount }` फिर्ता गर्छ।
