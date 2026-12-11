# مضمون کی فہرستِ مطالبات کا خاکہ نیویگیشن

`Menu` اور `scrollSpy` کے امتزاج پر مبنی دائیں جانب تیرتا ہوا فہرستِ مطالبات کمپوننٹ، جو مضمون کے کنٹینر سے خودکار طور پر `id` والے عنوانات اسکین کرتا ہے، اسکرولنگ کے ساتھ نمایاں کرنے کی سہولت دیتا ہے، اور SSG کے ساکن فہرستِ مطالبات کو براہِ راست ہائیڈریٹ کرتا ہے۔

## استعمال کی مثال

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR خودکار اسکیننگ اور رینڈرنگ
const [setSource, setTitle, unmount] = Toc(aside, 'فہرست', article_el)

// SSG ساکن ہائیڈریشن
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پیرامیٹرز اور ایکسپورٹس

- ڈیفالٹ ایکسپورٹ `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` کنٹینر عنصر یا `[[label, id, level], ...]` دونوں کو سپورٹ کرتا ہے، اور `[setSource, setTitle, unmount]` واپس کرتا ہے۔
- نامزد ایکسپورٹ `tocHydrate(root, scroll_view = window, offset = 110)`: یہ ساکن رینڈرنگ کے `.Menu.Toc` نوڈ کو سنبھالتا ہے اور اسکرولنگ کے ساتھ نمایاں کرنے کی سہولت منسلک کرتا ہے، اور انماؤنٹ فنکشن واپس کرتا ہے۔
