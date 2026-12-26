# एक ही कंटेनर में आगे बढ़ना और वापस जाना

अगला पेज खोलने पर पहले पिछले पेज के नोड और लिसनर साफ़ करें। वापस आने पर निर्दिष्ट फ़ंक्शन कॉल करके पेज पुनर्निर्मित करें; पासवर्ड, वेरिफ़िकेशन कोड आदि फ़ॉर्म डेटा को कैश न करें।

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'विवरण' : 'सूची', 'सूची पर वापस')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'विवरण देखें')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` नया पेज माउंट करता है और `[header, un_li]` लौटाता है। इस पेज का क्लीनअप फ़ंक्शन `un_li` में जोड़ें।
- शीर्षक की आवश्यकता होने पर `header()` एक बार कॉल करें। `init(title, backLabel)` से टेक्स्ट अपडेट करें, या टैब बार को `head` में रखें। `setBack(fn)` कॉल करके वापसी क्रिया बदलें; `undefined` पास करके वापसी बटन छिपाएँ।
- `nav.back()` का असर वापसी बटन पर क्लिक जैसा ही है। कंटेनर छोड़ने पर `nav.unmount()` कॉल करें।
