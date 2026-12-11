# Side बाजूचा ड्रॉअर पॅनेल

काचेसारखा दिसणारा बाजूचा ड्रॉअर घटक, ज्यात `ui/Scroll` व्हर्च्युअल स्क्रोलिंग, मास्कद्वारे बंद करणे, Esc शॉर्टकट आणि मोबाइलवरील स्वाइप हँडजेस्टद्वारे बंद करणे यांचा समावेश आहे.

## वापर

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ड्रॉअर मजकूर'
  item.onclick = close
  body.append(item)
})

side.open()
```

## पॅरामीटर

- `dom`: ड्रॉअर नोड जोडण्यासाठीचे पालक कंटेनर
- `side`: बाहेर सरकण्याची दिशा; पर्याय `'left'` (डीफॉल्ट), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: मजकूर रेंडर करण्यासाठीचा कॉलबॅक; क्लीनअप फंक्शन परत करू शकतो
- `onClose`: बंद होताना ट्रिगर होणारा कॉलबॅक

`{ open, close, toggle, isOpen, body, sync, unmount }` परत करते.
