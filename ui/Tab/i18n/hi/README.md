# टैब-स्विचिंग कंपोनेंट (निर्बाध गहरे कोनों और स्थायित्व का समर्थन)

क्रॉस-प्लेटफ़ॉर्म टैब बार कंपोनेंट, जो शुद्ध नेविगेशन टॉगल, कस्टम टैब रेंडरिंग और कंटेंट पैनल के साथ सीमलेंस कॉन्केव-कॉर्नर टैब व्यू को सपोर्ट करता है।

## उपयोग उदाहरण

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

## पैरामीटर और लौटाए जाने वाले मान

- `dom`：माउंट होस्ट नोड
- `item_li`: टैब कॉन्फ़िगरेशन ऐरे `[[val, label, renderPanel?, labelRender?], ...]`, जहाँ `label` हमेशा स्ट्रिंग होता है, और `labelRender(btn)` बटन के अंदर कस्टम कंटेंट माउंट करने के लिए उपयोग होता है
- `active_val`：डिफ़ॉल्ट चयनित आइटम का मान
- `onChange(val)`：चयनित आइटम परिवर्तन पर कॉलबैक
- `store_key`：वैकल्पिक `localStorage` स्थायीकरण की कुंजी-नाम
- लौटाता है `[setVal, setLabels, unmount]`: सक्रिय रूप से टॉगल करने का फ़ंक्शन, पोज़ीशन के अनुसार टैब टेक्स्ट अपडेट करने का फ़ंक्शन `setLabels([label, ...])` और क्लीनअप फ़ंक्शन
