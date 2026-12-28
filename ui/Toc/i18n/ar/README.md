# دليل التنقل في هيكل المقال

مكوّن جانبي عائم على اليمين يعتمد على مزيج من `Menu` و`scrollSpy`، ويدعم المسح التلقائي للعناوين التي تحتوي على `id` من حاوية المقال، والتظليل المتزامن مع التمرير، بالإضافة إلى التهيئة المباشرة للدليل الثابت في بيئة SSG.

## نقاط أساسية للربط

قم أولًا بتركيب النص الأساسي، ثم مرّر نتيجة `spyScan(article)` إلى الفهرس. بعد تبديل المقال، استدعِ `init(title, src)`، وسيستبدل المكوّن مستمع التمرير القديم. عند استخدام حاوية تمرير مخصصة، مرّر الحاوية نفسها إلى الفهرس. عند إلغاء التركيب، استدعِ `unmount()`.

## أمثلة الاستخدام

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// المسح والتقديم التلقائي في CSR
const [init, unmount] = Toc(aside)
init('الفهرس', spyScan(article_el))

// التهيئة الثابتة في SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## المعلمات والمخرجات

- تُرجع `Toc(dom, scroll_view = window, offset = 110)` القيمة `[init, unmount]`.
- يُحدّث `init(title, src)` العنوان والفهرس بشكل متزامن. و`src` مصفوفة بالصيغة `[[id, label, level, el?], ...]`، متوافقة مع مخرجات `spyScan`.
- الإخراج المسمى `tocHydrate(root, scroll_view = window, offset = 110)`: يتولى عقد `.Menu.Toc` الناتجة عن التقديم الثابت ويربطها بالتظليل عند التمرير، ويُرجع دالة إلغاء التثبيت
