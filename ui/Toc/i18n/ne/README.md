# लेख विषय-वस्तु सारांश नेभिगेसन

`Menu` र `scrollSpy` को संयोजनमा आधारित दायाँतर्फ तैरिने सारांश कम्पोनेन्ट, लेख कन्टेनरबाट `id` भएका शीर्षकहरू स्वतः स्क्यान गर्ने, स्क्रोलसँगै हाइलाइट गर्ने र SSG स्थिर सारांशलाई सिधै हाइड्रेट गर्ने सुविधा दिन्छ।

## प्रयोग उदाहरण

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR स्वतः स्क्यानिङ रेन्डरिङ
const [setSource, setTitle, unmount] = Toc(aside, 'विषय-वस्तु सारांश', article_el)

// SSG स्थिर हाइड्रेसन
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## प्यारामिटर र एक्सपोर्ट

- डिफल्ट एक्सपोर्ट `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` ले कन्टेनर एलिमेन्ट वा `[[label, id, level], ...]` लाई समर्थन गर्छ, फिर्ता `[setSource, setTitle, unmount]`
- नामित एक्सपोर्ट `tocHydrate(root, scroll_view = window, offset = 110)`：स्थिर रेन्डरिङका `.Menu.Toc` नोडहरूलाई सम्हाली स्क्रोल हाइलाइटसँग बाँध्छ, अनमाउन्ट फलन फिर्ता गर्छ
