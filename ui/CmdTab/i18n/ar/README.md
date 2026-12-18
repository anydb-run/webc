# لوحة تبديل الأوامر متعددة المصادر

لوحة عرض أوامر مركبة تجمع بين `Tab` و`Select` و`Code` و`store`، تدعم إدراج قوائم منسدلة ضمن عناوين علامات التبويب، والربط الفوري لمخرجات الأوامر، والحفاظ الدائم على التفضيلات المحلية.

## أمثلة على الاستخدام

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'متصل'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'محلي'
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## المعلمات والقيم المُرجعة

- `dom`: العقدة المضيفة التي يتم ربط الواجهة بها
- `tab_li`: قائمة متجهات التبويبات `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`، حيث `opt_li` قائمة متجهات `[[value, label, meta?], ...]`
- `active_val`: مفتاح علامة التبويب التي يتم تفعيلها افتراضيًا
- `store_key`: مفتاح اختياري للحفاظ على اختيار علامة التبويب بشكل دائم
- تُرجع `[setLabels, refresh, unmount]`: دوال لتحديث عناوين علامات التبويب ديناميكيًا، وإجبار محتوى الأوامر على التحديث، ودالة إلغاء التثبيت والتنظيف
