# التنقل للأمام والرجوع داخل نفس الحاوية

عند فتح الصفحة التالية في كل مرة، امسح أولاً عقد الصفحة السابقة ومستمعاتها. عند الرجوع، استدعِ الدالة المحددة لإعادة بناء الصفحة دون تخزين محتويات النماذج مثل كلمات المرور ورموز التحقق مؤقتًا.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'التفاصيل' : 'القائمة', 'الرجوع إلى القائمة')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'عرض التفاصيل')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` يثبّت صفحة جديدة ويُرجع `[header, un_li]`. أضف دالة مسح هذه الصفحة إلى `un_li`.
- عند الحاجة إلى عنوان، استدعِ `header()` مرة واحدة. استخدم `init(title, backLabel)` لتحديث النصوص، أو ضع شريط التسميات داخل `head`. استدعِ `setBack(fn)` لتغيير عملية الرجوع، ومرّر `undefined` لإخفاء زر الرجوع.
- `nav.back()` يؤدي نفس وظيفة النقر على زر الرجوع. عند مغادرة الحاوية، استدعِ `nav.unmount()`.
