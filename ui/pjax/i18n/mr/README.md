# शून्य-रिफ्रेश SSG पृष्ठांचे सॉफ्ट रीडायरेक्शन आणि आइलँड जीवनचक्र

`ui/link` आणि Fetch + DOMParser वर आधारित प्रोग्रेसिव्ह एन्हान्समेंट PJAX इंजिन (केवळ Web साठी)：समान मूळातील लक्ष्य HTML स्वयंचलितपणे मिळवते, हेडर स्टाईल आणि आवश्यकतेनुसार मॉड्यूल स्क्रिप्ट समक्रमित करते, जुने पृष्ठ-आइलँड अनमाउंट करून नवीन पृष्ठ-आइलँड माउंट करते।

## वापराचे उदाहरण

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## एक्सपोर्ट इंटरफेस आणि कॉन्फिगरेशन स्थिरांक

- `pjaxInit(conf_li)`：`[[PJAX_XXX, val], ...]` स्वरूपात कॉन्फिगरेशन द्या (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), परत `[go, unmount]` देते
- `pjaxHook(key, mountFn)`：अनेक एंट्री-पॉइंट Bundle मध्ये पृष्ठ-आइलँड माउंटिंग कॉलबॅक `mountFn(main, url, path, hash) => unmount` ची इडेम्पोटेंट नोंदणी करते
- `pjaxGo(url)`：प्रोग्रॅमॅटिकली साइट-अंतर्गत रिफ्रेश-मुक्त नेव्हिगेशन ट्रिगर करते
