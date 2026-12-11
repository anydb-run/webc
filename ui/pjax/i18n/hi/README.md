# ज़ीरो-रिफ़्रेश SSG पेज सॉफ़्ट नेविगेशन और आइलैंड लाइफ़साइकिल

`ui/link` और Fetch + DOMParser पर आधारित प्रोग्रेसिव एन्हांसमेंट PJAX इंजन (केवल वेब प्लेटफ़ॉर्म के लिए): समान-सोर्स लक्ष्य HTML को स्वचालित रूप से पुल करता है, हेडर स्टाइल और आवश्यकतानुसार मॉड्यूल स्क्रिप्ट को सिंक करता है, पुराने पेज आइलैंड को अनमाउंट करता है और नए पेज आइलैंड को माउंट करता है।

## उपयोग का उदाहरण

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## एक्सपोर्टेड इंटरफ़ेस और कॉन्फ़िगरेशन कॉन्स्टेंट

- `pjaxInit(conf_li)` : `[[PJAX_XXX, val], ...]` के अनुसार कॉन्फ़िगरेशन पास करें (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` लौटाता है
- `pjaxHook(key, mountFn)` : कई एंट्री बंडलों में पेज आइलैंड माउंट कॉलबैक `mountFn(main, url, path, hash) => unmount` को आइडीमपोटेंट रूप से रजिस्टर करता है
- `pjaxGo(url)` : प्रोग्रामेटिक रूप से साइट के भीतर बिना रिफ़्रेश नेविगेशन ट्रिगर करता है
