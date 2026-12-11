# دليل التنقل في هيكل المقال

مكوّن جانبي عائم على اليمين يعتمد على مزيج من `Menu` و`scrollSpy`، ويدعم المسح التلقائي للعناوين التي تحتوي على `id` من حاوية المقال، والتظليل المتزامن مع التمرير، بالإضافة إلى التهيئة المباشرة للدليل الثابت في بيئة SSG.

## أمثلة الاستخدام

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// المسح والتقديم التلقائي في CSR
const [setSource, setTitle, unmount] = Toc(aside, 'الفهرس', article_el)

// التهيئة الثابتة في SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## المعلمات والمخرجات

- الإخراج الافتراضي هو `Toc(dom, title, src, scroll_view = window, offset = 110)`: تقبل `src` عنصر حاوية أو مصفوفة من النمط `[[label, id, level], ...]`، وتُرجع `[setSource, setTitle, unmount]`
- الإخراج المسمى `tocHydrate(root, scroll_view = window, offset = 110)`: يتولى عقد `.Menu.Toc` الناتجة عن التقديم الثابت ويربطها بالتظليل عند التمرير، ويُرجع دالة إلغاء التثبيت
