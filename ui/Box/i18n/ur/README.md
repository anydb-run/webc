# موڈل پاپ آؤٹ (اوورلی، کلوز بٹن اور Esc سے بند کرنے کی سہولت)

پاپ اَپ مرکز میں نمایاں ہوتا ہے، کارڈ کا مواد حسبِ ضرورت تبدیل کیا جا سکتا ہے۔ کارڈ کے نیچے والے گول بند کرنے کے بٹن یا اوورلے پر کلک کر کے اسے بند کیا جا سکتا ہے۔ متعدد پاپ اَپس آپس پر چڑھے ہوں تو `Esc` دبائے ہوئے صرف سب سے اوپر والا پاپ اَپ بند ہوگا۔

## اندرونی کارڈ

`boxCard(cls?)` کال کر کے ایسا کارڈ بنائیں جس کا مظہر پاپ اَپ کے مشترک ہو۔ اسے صفحے میں `$add(dom, card)` سے شامل کریں؛ مواد کو کال کرنے والے فریق کو منسلک کرنا ہوگا۔ اندرونی کارڈ میں نہ تو اوورلے ہوتا ہے، نہ بند کرنے کا بٹن، نہ کی بورڈ لسنر؛ یہ فارم پیش نظارے کے لیے موزوں ہے۔

## پہلے سے منسلک پاپ اَپس

- [Confirm](https://webc.site/zh/ui/Confirm) میں `await Confirm(عنوان, وضاحت)` استعمال کر کے صارف کی تصدیق کا انتظار کیا جا سکتا ہے۔
- [BoxMd](https://webc.site/zh/ui/BoxMd) میں `await BoxMd(url)` استعمال کر کے Markdown دستاویز دکھائی جا سکتی ہے۔
- [Auth](https://webc.site/zh/ui/Auth) میں اکاؤنٹ مینجمنٹ کو انیشلائز کریں، حسبِ ضرورت لاگ اِن طریقے رجسٹر کریں، پھر براہِ راست `await authOpen()` کال کریں۔
- [Captcha](https://webc.site/zh/ui/Captcha) میں `const [, open] = init(load, submit)` استعمال کریں، پھر `await open()` کال کریں۔
- [I18n](https://webc.site/zh/ui/I18n) اور [Search](https://webc.site/zh/ui/Search) بالترتیب `i18nOpen` اور `searchOpen` فراہم کرتے ہیں؛ انہیں کال کرنے پر دستی بند کرنے کا فنکشن واپس ملتا ہے۔

## صارف کی کارروائی کا انتظار

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'تصدیق کریں'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` میں `done()` کال کر کے منظوری ظاہر کی جاتی ہے اور یہ `true` واپس کرتا ہے۔ اوورلے، بند کرنے کا بٹن، Esc یا اَنسل سگنل میں سے کسی ایک کی وجہ سے بند ہونے پر `false` واپس کیا جاتا ہے۔ بند ہوتے وقت پہلے مواد کو اَن ماؤنٹ اور اصل فوکس بحال کیا جاتا ہے، پھر انتظار ختم کیا جاتا ہے۔

## پاپ اَپس اور نتائج کا انتظام

- `boxDialog(render, cls, dom?)`، `[result, close]` واپس کرتا ہے۔ `done(value)` کال کر کے عمل مکمل کریں اور کاروباری نتیجہ واپس کریں؛ `close()` کال کر کے بند کرنے پر `await result` سے `false` حاصل ہوگا۔
- `boxScope(dialog)`، `[open, dismiss]` واپس کرتا ہے۔ `await open(...args)` سے نتیجے کا انتظار کریں۔ متعلقہ صفحہ اَن ماؤنٹ ہونے پر `dismiss()` کال کریں؛ اس سے صرف اسی صفحے پر کھولے گئے پاپ اَپ بند ہوں گے، جبکہ پہلے ہی جمع شدہ کاروباری عمل جاری رہیں گے۔

## بندش کا خود انتظام

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'نوید مواد')
  $add(card, title)
  return () => {}
})
```

## پیرامیٹرز کی وضاحت

- ڈیفالٹ ایکسپورٹ `Box(render, dom?, cls?, onClose?, closable?)` دستی بند کرنے کا فنکشن `close()` واپس کرتا ہے۔
- `render(card, boxClose)` : موڈل مواد منٹھ کرنا اور صفائی کلاژر واپس دینے کی سہولت
- `dom` : منٹھنگ کا مقصد کینٹینر، پہلے سے طے شدہ `$root()` استعمال ہوتا ہے
- `cls` : روٹ نوڈ `.Box` پر لگنے والی اضافی کلاس نام (جیسے `Wide` بڑا موڈل)
- `onClose` : موڈل بند ہونے کے بعد کی اطلاع بحاوث
- `closable`: کیا ماسک، بند کرنے کے بٹن اور `Esc` سے بند کرنے کی اجازت ہے، ڈیفالٹ `true`
