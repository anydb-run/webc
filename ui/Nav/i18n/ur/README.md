# شفاف فلوٹنگ اسٹکی نیویگیشن بار

شفاف اور بے فریم، دونوں طرف سلاٹس والی نیویگیشن بار، جو `Lg` لی آؤٹ ٹوکنز `--w-max` اور `--pad-x` کو شیئر کرتی ہے اور نیچے کے مواد کے ساتھ بائیں اور دائیں سے ہم آہنگ رہتی ہے؛ اسکرول کنٹینر کے ساتھ نیچے اسکرول کرنے پر خودکار طور پر چھپ جاتی ہے اور اوپر اسکرول کرنے پر ابھر آتی ہے، اور `rx.hook(true)` پر مبنی `[onNav, navEmit]` برآمد کرتی ہے تاکہ پورے صفحے کو `--nav-top` وغیرہ جیسی بیرونی حالتوں کے ساتھ ہم آہنگ کیا جا سکے۔

## استعمال کی مثال

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## پیرامیٹرز اور برآمدات

- بطور ڈیفالٹ `Nav(dom, scroll_view, onState)` برآمد کرتا ہے: بائیں اور دائیں سلاٹس اور اسکرول پر ظاہر/مخفی ہونے کی نگرانی منسلک کرتا ہے، اور `[left, right, unmount]` واپس کرتا ہے۔
- نامزد برآمدات `navBind(root, scroll_view, onState)`، `onNav(fn)`، `navEmit(hide, floated)`: موجودہ نیویگیشن نوڈز کو بائنڈ کرتی ہیں اور ظاہر/مخفی ہونے کی حالت کی اطلاع مشترکہ طور پر فراہم کرتی ہیں۔
