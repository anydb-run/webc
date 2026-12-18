# जागतिक नेटवर्क आणि इंटरफेस कॉन्फिगरेशन

`@i18n.site/icode/hix/net.js` वर आधारित हलका जागतिक कॉन्फिगरेशन आणि विनंती-साधन मॉड्यूल, `globalThis.fetch` मध्ये बदल करत नाही.

- `netConf(opt_li)`：`[की-स्थिरांक, मूल्य]` ट्युपल सूचीनुसार जागतिक API प्रीफिक्स, ट्रान्समिशन लेयर, कॅप्चा प्रोसेसर आणि त्रुटी कॉलबॅक कॉन्फिगर करणे
- `apiUrl(path)`：सापेक्ष पथ जागतिक `NET_API`（`CONF[NET_BASE]`）प्रीफिक्ससोबत जोडला जातो, पूर्ण पत्ता जसाचा तसा परततो
- `fReq` / `fTxt` / `fJson` / `fBin`：डीफॉल्टने क्रेडेन्शियल्स सोबत नेतात आणि सध्याचा `@webc.site/i18n` भाषा हेडर `accept-language` स्वयंचलितपणे जोडतात, नेटवर्क त्रुटी किंवा असफल स्थितीमध्ये `NET_ON_ERR` स्वयंचलितपणे ट्रिगर होते
- `fRaw(url, init)`：`apiUrl` जोडते, क्रेडेन्शियल्स आणि `accept-language` सोबत नेते आणि `[status, Uint8Array]` परत करते, स्वतः स्टेटस कोड वेगळा करण्याची गरज असलेल्या बाइनरी इंटरॅक्शन घटकांसाठी
- `optPick(opt_li, key)`：`[[की, मूल्य], ...]` सूचीतून नंतर लिहिलेल्या मूल्यांचे प्राधान्य देऊन कॉन्फिगरेशन मूल्य वाचते

## कॉन्फिगरेशन स्थिरांक

- `NET_API`：मुख्य API प्रीफिक्स, `set(NET_BASE, val)` मध्ये लिहिले जाते
- `NET_FETCH`：सानुकूल ट्रान्समिशन फंक्शन `(url, init) => Promise<Response>`, `null` दिलास मूळ `fetch` पुनर्स्थापित होते
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` मध्ये नोंदवलेला कॅप्चा प्रोसेसिंग फंक्शन
- `NET_ON_ERR`：जागतिक त्रुटी कॉलबॅक `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// जागतिक इंटरफेस प्रीफिक्स, कॅप्चा पॉप-अप आणि त्रुटी सूचना कॉन्फिगर करा
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
