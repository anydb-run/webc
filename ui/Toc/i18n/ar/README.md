# دليل التنقل في هيكل المقال

مكوّن جانبي عائم على اليمين يعتمد على مزيج من `Menu` و`scrollSpy`، ويدعم المسح التلقائي للعناوين التي تحتوي على `id` من حاوية المقال، والتظليل المتزامن مع التمرير، بالإضافة إلى التهيئة المباشرة للدليل الثابت في بيئة SSG.

## أمثلة الاستخدام

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// المسح والتقديم التلقائي في CSR
const [setSource, setTitle, unmount] = Toc(aside, 'الفهرس', spyScan(article_el))

// التهيئة الثابتة في SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## المعلمات والمخرجات

- يُصدَّر افتراضيًا `Toc(dom, title, src, scroll_view = window, offset = 110)`؛ حيث تكون `src` ثابتة على شكل مصفوفة `[[id, label, level, el?], ...]`، وتتوافق مع مخرجات `spyScan`، وتُرجع `[setSource, setTitle, unmount]`؛ وعند الحاجة إلى المسح من الحاوية، يجب استدعاء `spyScan(container)` أولًا
- الإخراج المسمى `tocHydrate(root, scroll_view = window, offset = 110)`: يتولى عقد `.Menu.Toc` الناتجة عن التقديم الثابت ويربطها بالتظليل عند التمرير، ويُرجع دالة إلغاء التثبيت
