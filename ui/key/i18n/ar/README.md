# تحديد حالة إدخال لوحة المفاتيح والتفعيل التفاعلي

يوفر تحديدًا للعناصر القابلة للتحرير وربطًا بتنشيط مفاتيح Enter / Space، لاستخدامه مع الأزرار المخصصة واختصارات لوحة المفاتيح العامة.

## أمثلة الاستخدام

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## الواجهات المصدَّرة

- `isEditable(el)`: يتحقق مما إذا كانت العنصر من نوع `INPUT` أو `TEXTAREA` أو `SELECT` أو منطقة قابلة للتحرير
- `onKeyTap(el, fn)`: يربط أحداث مفاتيح `Enter` و`Space` لعقد الأزرار غير الأصلية، ويعيد دالة لإلغاء الربط
