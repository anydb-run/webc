# टॅब स्विचिंग घटक (सुरळीत अंतर्गत कोपऱ्यांसह आणि स्थायित्व समर्थित)

क्रॉस-प्लॅटफॉर्म टॅब बार घटक, जे केवळ नेव्हिगेशन स्विचिंग, कस्टम टॅब रेंडरिंग आणि कंटेंट पॅनेलसह सुरळीत कॉन्केव्ह-कॉर्नर टॅब दृश्यांना समर्थन देते.

## वापराचे उदाहरण

```js
const [setVal, setLabels, unmount] = Tab(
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

## पॅरामीटर्स आणि परतावा मूल्य

- `dom`：माउंटिंगसाठी होस्ट नोड
- `item_li`：टॅब कॉन्फिगरेशन अॅरे `[[val, label, renderPanel?, labelRender?], ...]`，`label` हे निश्चितपणे स्ट्रिंग असते, आणि `labelRender(btn)` चा वापर बटणाच्या आत कस्टम कंटेंट माउंट करण्यासाठी केला जातो
- `active_val`：डीफॉल्ट निवडलेल्या आयटमचे मूल्य
- `onChange(val)`：निवडलेला आयटम बदलल्यावरचा कॉलबॅक
- `store_key`：पर्यायी `localStorage` स्थायीकरण की नाव
- `[setVal, setLabels, unmount]` परत होते: सक्रिय स्विच फंक्शन, स्थानानुसार टॅब मजकूर अपडेट करण्यासाठी `setLabels([label, ...])` फंक्शन आणि क्लीनअप फंक्शन
