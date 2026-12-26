# نافذة منبثقة (تدعم طبقة التعتيم، وزر الإغلاق، والإغلاق باستخدام مفتاح Esc)

تُعرض النافذة المنبثقة في منتصف الشاشة ويمكن تخصيص محتوى البطاقة. انقر على زر الإغلاق الدائري أسفل البطاقة أو على الطبقة المظلمة لإغلاقها. عند تكديس نوافذ منبثقة متعددة، يضغط `Esc` لإغلاق النافذة العلوية فقط.

## البطاقات المضمنة

استدعِ `boxCard(cls?)` لإنشاء بطاقة تشترك في المظهر مع النافذة المنبثقة. استخدم `$add(dom, card)` لإدراجها في الصفحة، ويترك المحتوى ليطبّقه المستدعي. لا تملك البطاقات المضمنة طبقة مظلمة أو زر إغلاق أو مستمع لوحة مفاتيح، وهي مناسبة لمعاينة النماذج.

## نوافذ منبثقة مرتبطة مسبقًا

- [Confirm](https://webc.site/zh/ui/Confirm) ينتظر تأكيد المستخدم عبر `await Confirm(العنوان، الشرح)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) يعرض مستند Markdown عبر `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) يُهيئ إدارة الحسابات، وبعد تسجيل طرق تسجيل الدخول حسب الحاجة، يمكن استدعاء `await authOpen()` مباشرةً.
- [Captcha](https://webc.site/zh/ui/Captcha) يستخدم `const [, open] = init(load, submit)`، ثم يستدعي `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) و [Search](https://webc.site/zh/ui/Search) يوفران `i18nOpen` و `searchOpen` على التوالي، وعند الاستدعاء يُرجعان دالة للإغلاق اليدوي.

## انتظار إجراء المستخدم

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'تأكيد'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` استدعاء `done()` يعني الموافقة ويُرجع `true`. الطبقة المظلمة أو زر الإغلاق أو Esc أو إشارة الإلغاء كلها تُرجع `false`. عند الإغلاق، يُزال المحتوى أولاً ويُستعاد التركيز الأصلي ثم ينتهي الانتظار.

## إدارة النوافذ المنبثقة والنتائج

- `boxDialog(render, cls, dom?)` يُرجع `[result, close]`. استدعاء `done(value)` يُكمل العملية ويُرجع نتيجة العمل، واستدعاء `close()` عند الإغلاق تُرجع `await result` القيمة `false`.
- `boxScope(dialog)` يُرجع `[open, dismiss]`. `await open(...args)` ينتظر النتيجة. عند إزالة الصفحة التابعة، استدعاء `dismiss()` يُغلق فقط النوافذ المنبثقة التي فتحتها هذه الصفحة، بينما تستمر عمليات العمل المُرسلة بالفعل.

## التحكم اليدوي في الإغلاق

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'محتوى التنبيه')
  $add(card, title)
  return () => {}
})
```

## شرح المعلمات

- التصدير الافتراضي `Box(render, dom?, cls?, onClose?, closable?)` يُرجع دالة الإغلاق اليدوي `close()`.
- `render(card, boxClose)`：يُثبّت محتوى النافذة المنبثقة ويمكنه إرجاع إغلاق للتنظيف
- `dom`: حاوية الاستهداف التي سيتم التثبيت فيها، ويُستخدم `$root()` افتراضيًا
- اسم الفئة الإضافي المُلحق بالعقدة الجذرية `.Box` (مثل `Wide` لنافذة منبثقة عريضة)
- `onClose`：إشعار الاستدعاء بعد إغلاق النافذة المنبثقة
- `closable`: ما إذا كان يُسمح بالإغلاق عبر القناع أو زر الإغلاق أو مفتاح `Esc`، والافتراضي هو `true`
