# वैश्विक नेटवर्क और इंटरफ़ेस कॉन्फ़िगरेशन

`@i18n.site/icode/hix/net.js` पर आधारित हल्का वैश्विक कॉन्फ़िगरेशन और रिक्वेस्ट टूल मॉड्यूल, जो `globalThis.fetch` को संशोधित नहीं करता।

- `netConf(opt_li)`: `[की-स्थिरांक, मान]` ट्यूपल सूची के अनुसार वैश्विक API उपसर्ग, ट्रांसमिशन लेयर, कैप्चा प्रोसेसर और त्रुटि कॉलबैक कॉन्फ़िगर करता है
- `apiUrl(path)`: सापेक्ष पथ को वैश्विक `NET_API` (`CONF[NET_BASE]`) उपसर्ग के साथ जोड़ता है, पूर्ण पता ज्यों का त्यों लौटाता है
- `fReq` / `fTxt` / `fJson` / `fBin`: डिफ़ॉल्ट रूप से क्रेडेंशियल संलग्न करता है और वर्तमान `@webc.site/i18n` भाषा हेडर `accept-language` स्वतः जोड़ता है; नेटवर्क या गैर-सफल स्थिति में `NET_ON_ERR` स्वतः ट्रिगर होता है
- `fRaw(url, init)`: `apiUrl` जोड़ता है, क्रेडेंशियल और `accept-language` संलग्न करता है और `[status, Uint8Array]` लौटाता है; उन बाइनरी इंटरैक्शन घटकों के लिए जो स्टेटस कोड स्वयं अलग करना चाहते हैं
- `optPick(opt_li, key)`: `[[की, मान], ...]` सूची से पश्चात-लिखित ओवरराइट क्रम के अनुसार कॉन्फ़िगरेशन आइटम पढ़ता है

## कॉन्फ़िगरेशन आइटम स्थिरांक

- `NET_API`: मुख्य API उपसर्ग, `set(NET_BASE, val)` में लिखा जाता है
- `NET_FETCH`: कस्टम ट्रांसमिशन फ़ंक्शन `(url, init) => Promise<Response>`; `null` पास करने पर मूल `fetch` पुनर्स्थापित होता है
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` को पंजीकृत कैप्चा प्रोसेसिंग फ़ंक्शन
- `NET_ON_ERR`: वैश्विक त्रुटि कॉलबैक `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// वैश्विक इंटरफ़ेस उपसर्ग, कैप्चा पॉप-अप और त्रुटि संकेत कॉन्फ़िगर करें
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
