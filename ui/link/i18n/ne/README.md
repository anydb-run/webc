# साइटभित्र रिफ्रेसबिनाको लिंक इन्टरसेप्ट र बाहिरी लिंक नयाँ विन्डोमा खुल्ने

ब्राउजर-पक्षका लागि शुद्ध JS लिंक वर्गीकरण र क्लिक इन्टरसेप्ट टुल; समान-मूल HTML लिंकहरूलाई राउटिङ वा PJAX द्वारा रिफ्रेसबिना सम्हालिन्छ, बाहिरी लिंकहरू स्वतः नयाँ विन्डोमा खुल्छन् (केवल वेब पक्षमा लागू)।

## प्रयोग उदाहरण

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## एक्सपोर्ट इन्टरफेस

- `selfLink(a, e, skip_li)`：समान-मूल HTML लिंकको डिफल्ट नेभिगेसन रोकेर `[url, same_doc, hash]` फर्काउँछ (बाहिरी लिंकमा स्वतः `target="_blank"` र `rel="noopener noreferrer"` थपिन्छ र `null` फर्काइन्छ)
- `linkBind(root, onNav, skip_li)`：कन्टेनरमा `click` इभेन्ट प्रोक्सी गर्छ, कलब्याकको सिग्नेचर `(url, same_doc, hash, link)` हुन्छ र अनबाइन्ड फलन फर्काउँछ
- `DEFAULT_SKIP_LI`：डिफल्ट रूपमा छोडिने स्थिर स्रोत प्रिफिक्स सूची (`/static/`、`/ls/`、`/font/` आदि)
