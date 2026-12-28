# شريط تنقل علوي عائم وشفاف

شريط تنقل شفاف عديم الحدود مع فتحتين جانبيتين، يتشارك رموز تخطيط `Lg` الخاصة بـ `--w-max` و`--pad-x` لمحاذاة المحتوى أدناه يمينًا ويسارًا، ويدعم الانكماش التلقائي عند التمرير لأسفل والظهور عند التمرير لأعلى، كما يُصدِّر `[onNav, navEmit]` المبني على `rx.hook(true)` لربط حالة خارجية مثل `--nav-top` مع الصفحة بأكملها.

## نقاط أساسية للتكامل

`dom` لوضع شريط التنقل، و`scroll_view` هي الحاوية التي يحدث فيها التمرير فعليًا. يُربط المحتوى الأيسر والأيمن بالعقدتين المُرجعتين على التوالي. الدالة الاختيارية `onState(hidden, floated)` تستقبل حالات الإخفاء والظهور والتعليق. عند إزالة الصفحة، يُنظَّف كلٌّ من المكونات الفرعية والاشتراكات الخارجية وشريط التنقل على حدة.

## مثال على الاستخدام

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## المعلمات والمُصدَّرات

- يُصدَّر افتراضيًا `Nav(dom, scroll_view, onState)`: يثبّت الفتحتين الجانبيتين ويستمع إلى الظهور/الاختفاء عند التمرير، ويُرجع `[left, right, unmount]`
- يُصدَّر بالاسم `navBind(root, scroll_view, onState)` و`onNav(fn)` و`navEmit(hide, floated)`: يربط عقد التنقل الموجودة ويشارك إشعارات حالة الظهور والاختفاء
