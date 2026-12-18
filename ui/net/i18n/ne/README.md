# विश्वव्यापी नेटवर्क र इन्टरफेस कन्फिगरेसन

`@i18n.site/icode/hix/net.js` मा आधारित हल्का विश्वव्यापी कन्फिगरेसन र अनुरोध उपकरण मोड्युल, `globalThis.fetch` मा परिवर्तन गर्दैन।

- `netConf(opt_li)`：`[कुञ्जी स्थिराङ्क, मान]` टपल सूचीअनुसार विश्वव्यापी API प्रीफिक्स, ट्रान्समिसन तह, क्याप्चा प्रोसेसर र त्रुटि कलब्याक कन्फिगर गर्छ
- `apiUrl(path)`：सापेक्ष पथलाई विश्वव्यापी `NET_API`（`CONF[NET_BASE]`）प्रीफिक्ससँग जोड्छ, पूर्ण ठेगाना भए जस्तै फर्काउँछ
- `fReq` / `fTxt` / `fJson` / `fBin`：डिफल्ट रूपमा क्रेडेन्सियल बोक्छ र वर्तमान `@webc.site/i18n` भाषा हेडर `accept-language` स्वतः समावेश गर्छ, नेटवर्क वा असफल अवस्थामा स्वतः `NET_ON_ERR` ट्रिगर गर्छ
- `fRaw(url, init)`：`apiUrl` जोड्छ, क्रेडेन्सियल र `accept-language` बोक्छ र `[status, Uint8Array]` फर्काउँछ, अवस्था कोड आफैँ छुट्याउनुपर्ने बाइनरी अन्तरक्रिया कम्पोनेन्टहरूका लागि प्रयोग हुन्छ
- `optPick(opt_li, key)`：`[[कुञ्जी, मान], ...]` सूचीबाट पछि लेखिएको क्रमअनुसार कन्फिगरेसन आइटम पढ्छ

## कन्फिगरेसन आइटम स्थिराङ्कहरू

- `NET_API`：मुख्य API प्रीफिक्स, `set(NET_BASE, val)` मा लेखिन्छ
- `NET_FETCH`：कस्टम ट्रान्समिसन फलन `(url, init) => Promise<Response>`, `null` पठाए मूल `fetch` मा फर्किन्छ
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` मा दर्ता गरिएको क्याप्चा प्रोसेसिङ फलन
- `NET_ON_ERR`：विश्वव्यापी त्रुटि कलब्याक `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// विश्वव्यापी इन्टरफेस प्रीफिक्स, क्याप्चा पप-अप र त्रुटि सूचना कन्फिगर गर्नुहोस्
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
