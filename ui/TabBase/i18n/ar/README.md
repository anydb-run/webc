# تنقّل بالشارات يمكن تخصيص شكله

تشترك [Tab](https://webc.site/zh/ui/Tab) و [TabLine](https://webc.site/zh/ui/TabLine) في حالة التحديد هذه وعمليات لوحة المفاتيح. عند الحاجة إلى تنقّل بالشارات فقط، يمكن استخدامه مباشرةً.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'يوم'], ['week', 'أسبوع']],
  'day',
  (value, keyboard) => show(value)
)
```

- كل عنصر على التوالي: قيمة، شارة، و `render(button, label)` اختيارية. يمكن أن تُرجِع دالة العرض دالة تنظيف.
- تتنقّل أسهم اليسار واليمين بشكل دوري، بينما تُحدِّد `Home` و `End` العنصر الأول والأخير. تستخدم أزرار الشارات `.TabBtn`، ويُضاف `.A` عند التحديد.
- لا يُشغِّل `setVal(value, false)` عند التبديل المعلمة الرابعة `onChange(value, keyboard)`. تُستخدم المعلمة الخامسة `onSelect(value, index, previous)` لمزامنة العرض الخارجي، كما يُنفَّذ عند التهيئة والتبديل الصامت. يكون فهرس العنصر السابق عند الاستدعاء الأول -1.
- حدِّث الشارات في مكانها باستخدام `setLabels(labels)`، وعند إلغاء التثبيت استدعِ `unmount()`.

## المعاملات والتصدير

- تُرجِع `TabBase(dom, item_li, active_val, onChange, onSelect)` الكائن `{ nav, setVal, setLabels, unmount }`. كل عنصر في `item_li` على شكل `[value, label = '', render?]`، ويمكن أن تُرجِع `render(button, label)` دالة تنظيف. عند غياب `active_val`، يُحدَّد العنصر الأول.
- يُشغَّل `onChange(value, keyboard)` عند تبديل المستخدم، حيث تدلّ `keyboard` على التبديل عبر لوحة المفاتيح. يُشغَّل `onSelect(value, index, previous)` بعد التهيئة وتبديل المستخدم والتبديل الصامت، ويكون فهرس العنصر السابق عند التهيئة -1.
- تُحدِّث `setVal(value, notify = true, keyboard = false)` القيمة المُحدَّدة، ولا يُستدعى `onChange` عندما تكون `notify` كاذبة. تُحدِّث `setLabels(label_li)` نصوص الشارات حسب الفهرس، وتبقى العناصر غير المُقدَّمة كما هي.
