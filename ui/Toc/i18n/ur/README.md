# مضمون کی فہرستِ مطالبات کا خاکہ نیویگیشن

`Menu` اور `scrollSpy` کے امتزاج پر مبنی دائیں جانب تیرتا ہوا فہرستِ مطالبات کمپوننٹ، جو مضمون کے کنٹینر سے خودکار طور پر `id` والے عنوانات اسکین کرتا ہے، اسکرولنگ کے ساتھ نمایاں کرنے کی سہولت دیتا ہے، اور SSG کے ساکن فہرستِ مطالبات کو براہِ راست ہائیڈریٹ کرتا ہے۔

## استعمال کی مثال

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR خودکار اسکیننگ اور رینڈرنگ
const [setSource, setTitle, unmount] = Toc(aside, 'فہرست', spyScan(article_el))

// SSG ساکن ہائیڈریشن
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پیرامیٹرز اور ایکسپورٹس

- ڈیفالٹ ایکسپورٹ `Toc(dom, title, src, scroll_view = window, offset = 110)` ہے: `src` لازماً `[[id, label, level, el?], ...]` ایری ہوگا، جو `spyScan` کے آؤٹ پٹ سے مطابقت رکھتا ہے، اور یہ `[setSource, setTitle, unmount]` واپس کرتا ہے؛ اگر کنٹینر سے اسکین کرنا ہو تو پہلے `spyScan(container)` کال کریں۔
- نامزد ایکسپورٹ `tocHydrate(root, scroll_view = window, offset = 110)`: یہ ساکن رینڈرنگ کے `.Menu.Toc` نوڈ کو سنبھالتا ہے اور اسکرولنگ کے ساتھ نمایاں کرنے کی سہولت منسلک کرتا ہے، اور انماؤنٹ فنکشن واپس کرتا ہے۔
