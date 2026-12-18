# مكوّن التبديل بين علامات التبويب (يدعم الزوايا المقعرة السلسة والحفظ الدائم)

مكوّن شريط علامات متعدد المنصات، يدعم التبديل البسيط للتنقّل، وتخصيص عرض العلامات، وعرض علامات تبويب بزوايا مقعرة سلسة مع لوحات محتوى.

## مثال على الاستخدام

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## المعلمات والقيم المُعادة

- `dom`：عقدة المضيف للتثبيت عليها
- `item_li`: مصفوفة تكوين العلامات `[[val, label, renderPanel?, labelRender?], ...]`، يكون `label` ثابتًا كنصّ سلسلي، ويُستخدم `labelRender(btn)` لتثبيت محتوى مخصّص داخل الزرّ.
- `active_val`：قيمة العنصر المحدد افتراضياً
- `onChange(val)`：دالة الاستدعاء عند تغيير العنصر المحدد
- `store_key`：اسم مفتاح استمرارية `localStorage` (اختياري)
- تُرجِع `[setVal, setLabels, unmount]`: دالة التبديل النشط، ودالة تحديث نصّ العلامة حسب الموقع `setLabels([label, ...])`، ودالة التنظيف.
