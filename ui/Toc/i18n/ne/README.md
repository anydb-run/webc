# लेख विषय-वस्तु सारांश नेभिगेसन

`Menu` र `scrollSpy` को संयोजनमा आधारित दायाँतर्फ तैरिने सारांश कम्पोनेन्ट, लेख कन्टेनरबाट `id` भएका शीर्षकहरू स्वतः स्क्यान गर्ने, स्क्रोलसँगै हाइलाइट गर्ने र SSG स्थिर सारांशलाई सिधै हाइड्रेट गर्ने सुविधा दिन्छ।

## प्रयोग उदाहरण

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR स्वतः स्क्यानिङ रेन्डरिङ
const [setSource, setTitle, unmount] = Toc(aside, 'विषय सूची', spyScan(article_el))

// SSG स्थिर हाइड्रेसन
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## प्यारामिटर र एक्सपोर्ट

- डिफल्ट रूपमा `Toc(dom, title, src, scroll_view = window, offset = 110)` एक्सपोर्ट गरिन्छ: `src` लाई `[[id, label, level, el?], ...]` सरणीका रूपमा निश्चित गरिएको छ, जुन `spyScan` को आउटपुटसँग मेल खान्छ, र `[setSource, setTitle, unmount]` फर्काउँछ; कन्टेनरबाट स्क्यान गर्नुपर्ने अवस्थामा पहिले `spyScan(container)` कल गर्नुपर्छ
- नामित एक्सपोर्ट `tocHydrate(root, scroll_view = window, offset = 110)`：स्थिर रेन्डरिङका `.Menu.Toc` नोडहरूलाई सम्हाली स्क्रोल हाइलाइटसँग बाँध्छ, अनमाउन्ट फलन फिर्ता गर्छ
