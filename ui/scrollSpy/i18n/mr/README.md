# स्क्रोल अँकर हायलाइट ट्रॅकिंग

लाइटवेट, शुद्ध JS स्क्रोल लिसनर; व्ह्यूपोर्ट किंवा स्क्रोल कंटेनरमध्ये सध्या वाचलेल्या शीर्षकाचा निर्देशांक वास्तविक वेळेत मोजून साइडबारमधील सामग्रीदर्शक स्वयंचलितपणे हायलाइट करतो; तसेच शीर्षकांचे स्वयंचलित स्कॅनिंग करणारे `spyScan` साधनही उपलब्ध करून देतो.

## वापराचे उदाहरण

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## पॅरामीटर आणि एक्सपोर्ट

- डिफॉल्ट एक्सपोर्ट `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` ही स्थिर element array असते, `scroll_view` वरील स्क्रॉल इव्हेंट्सचे निरीक्षण करते, जेव्हा जुळणाऱ्या element index बदलतो तेव्हा `onActive(idx, el)` callback कॉल होते, आणि cleanup function `unmount()` परतते
- नेम्ड एक्सपोर्ट `spyScan(container, sel = 'h2[id], h3[id]')`：कंटेनरमधील `id` असलेल्या शीर्षक एलिमेंट्स स्कॅन करतो आणि `[[id, text, level, el], ...]` परत करतो
