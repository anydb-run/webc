# शून्य-रिफ्रेस SSG पृष्ठ सफ्ट नेभिगेसन र आइल्यान्ड जीवनचक्र

`ui/link` र Fetch + DOMParser मा आधारित प्रगतिशील बलियोकरण PJAX इन्जिन (केवल Web पक्षका लागि) : समान मूलको लक्षित HTML स्वतः खेप्छ, हेडर स्टाइल र आवश्यकताअनुसार मोडुल स्क्रिप्ट सिङ्क गर्छ, पुरानो पृष्ठ आइल्यान्ड अनमाउन्ट गर्छ र नयाँ पृष्ठ आइल्यान्ड माउन्ट गर्छ।

## प्रयोग उदाहरण

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## एक्सपोर्ट इन्टरफेस र कन्फिगर स्ट्यान्ट

- `pjaxInit(conf_li)` : `[[PJAX_XXX, val], ...]` अनुसार कन्फिगर पास गर्छ (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), र `[go, unmount]` फिर्ता गर्छ
- `pjaxHook(key, mountFn)` : धेरै एन्ट्री Bundle मा पृष्ठ आइल्यान्ड माउन्टिङ कलब्याक `mountFn(main, url, path, hash) => unmount` लाई इडेम्पोटेन्ट रूपमा दर्ता गर्छ
- `pjaxGo(url)` : प्रोग्रामाटिक रूपमा साइटभित्र शून्य-रिफ्रेस नेभिगेसन ट्रिगर गर्छ
