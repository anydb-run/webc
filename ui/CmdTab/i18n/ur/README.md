# کثیر ماخذ کمانڈ سوئچنگ پینل

`Tab`، `Select`، `Code` اور `store` کو ملا کر بننے والے مرکب کمانڈ پریزنٹیشن پینل۔ یہ ٹیب کے عنوان میں اندرونی ڈراپ ڈاؤن انتخاب، کمانڈ آؤٹ پٹ کا حقیقی وقت میں مربوط، اور مقامی ترجیحات کی مستقل بقا کی سہولت دیتا ہے۔

## استعمال کی مثال

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'آن لائن'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'مقامی'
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

## پیرامیٹرز اور واپسی قدریں

- `dom`: ماؤنٹ ہونے والا میزبان نوڈ
- `tab_li`：ٹیب ٹیپل فہرست `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`، جس میں `opt_li` ایک `[[value, label, meta?], ...]` ٹیپل فہرست ہے
- `active_val`: ڈیفالٹ فعال ٹیب کی کلیدی قدر
- `store_key`: اختیاری، منتخب ٹیب کی مستقل کلیدی نام
- واپسی `[setLabels, refresh, unmount]`: ٹیبز کے عناوین کا متحرک اپ ڈیٹ، کمانڈ مواد کی زبردستی تازہ کاری، اور ان ماؤنٹ صفائی فنکشن
