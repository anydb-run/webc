# مربع إدخال يمكن عرض كلمة المرور فيه

شغّل `webc add InputPassword`. يعيد المكوّن استخدام الوسم العائم ومربع الإدخال الأصلي من [Input](https://webc.site/zh/ui/Input). انقر على أيقونة العين في الجهة اليمنى للتبديل بين إظهار كلمة المرور وإخفائها، مع الاحتفاظ بقيمة الإدخال وموضع المؤشر.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('كلمة مرور جديدة', 'أدخل كلمة المرور الجديدة')
```

- `InputPassword(dom, value?, cls?)` يخفي كلمة المرور افتراضيًا، وتكون القيمة الأولية فارغة. تدعم `cls` أنماط [Input](https://webc.site/zh/ui/Input) مثل `Sm` و`Err`.
- يستخدم تسجيل الدخول افتراضيًا `current-password`. عند التسجيل أو إعادة تعيين كلمة المرور، اضبط `input.autocomplete` على `new-password`.
- `init(label, hint?)` يحدّث الوسم وتلميح التركيز دفعة واحدة، وإذا حُذف التلميح فسيُزال التلميح القديم. يمكن استدعاؤه ضمن مستدعِ `$i18n`. يحدّث المكوّن بنفسه نص قراءة الشاشة لزر العرض.
- عند ضبط `input.disabled = true`، يُخفى زر العرض. استدعاء `unmount()` يمسح كلمة المرور، ويحذف العقدة والمستمعات.
