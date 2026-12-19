# ሞዳል ፑፕ-አፕ (ማስከለያ፣ የመዝጊያ ቁልፍ እና በ `Esc` መዝጋትን ይደግፋል)

የፑፕ-አፕ መስኮቱ በመሃል ይታያል፣ የካርድ ይዘት ሊስተካከል ይችላል። ካርዱን ለመዝጋት በታችኛው ክፍል ላይ ያለውን ክብ የመዝጊያ ቁልፍ ወይም የጋሻውን ጠቅ ያድርጉ። በርካታ ፑፕ-አፕ መስኮቶች ሲደራረቡ፣ `Esc`ን ሲጫኑ ከሁሉም በላይ ያለውን ብቻ ይዘጋል።

## ውስጣዊ ካርድ

`boxCard(cls?)`ን በመጠቀም ከፑፕ-አፕ መስኮቱ ጋር ተመሳሳይ መልክ ያለው ካርድ ፈጥሩ። `$add(dom, card)`ን በመጠቀም በገጹ ላይ ያስገቡ፤ ይዘቱን ደግሞ የሚጠራው ወገን ይጫናል። ውስጣዊ ካርድ ጋሻ፣ የመዝጊያ ቁልፍ ወይም የኪቦርድ ክትትል የለውም፤ ለቅጽ ቅድመ-እይታ የሚስማማ ነው።

## የተያያዙ ፑፕ-አፕ መስኮቶች

- [Confirm](https://webc.site/zh/ui/Confirm) በ`await Confirm(ርዕስ፣ መግለጫ)` በመጠቀም የተጠቃሚውን ማረጋገጥ ይጠብቃል።
- [BoxMd](https://webc.site/zh/ui/BoxMd) በ`await BoxMd(url)` በመጠቀም የMarkdown ሰነዶችን ያሳያል።
- [Auth](https://webc.site/zh/ui/Auth) የሂሳብ አስተዳደርን ይጀምራል፤ መዝገብ እና መግባትን የሚያስችሉ መንገዶችን እንደፍላጎት ከተዘጋጀ በኋላ በቀጥታ `await authOpen()`ን ይጠላል።
- [Captcha](https://webc.site/zh/ui/Captcha) `const [, open] = init(load, submit)`ን በመጠቀም፣ ከዚያም `await open()`ን ይጠላል።
- [I18n](https://webc.site/zh/ui/I18n) እና [Search](https://webc.site/zh/ui/Search) በቅደም ተከተል `i18nOpen` እና `searchOpen`ን ይሰጣሉ፤ ከጠሩ በኋላ በእጅ ለመዝጋት የሚያስችል ፋንክሽን ይመልሳሉ።

## የተጠቃሚን እርምጃ መጠበቅ

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'ማረጋገጥ'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` `done()`ን ሲጠላ ማጽደቅን ማለት ሲሆን `true`ን ይመልሳል። ጋሻ፣ የመዝጊያ ቁልፍ፣ Esc ወይም የማቋረጫ ምልክት ሁሉም `false`ን ይመልሳሉ። ሲዘጋ መጀመሪያ ይዘቱን ያስወግዳል፣ የቀድሞውን ፎከስ ይመልሳል፣ ከዚያም የመጠበቅ ሂደቱን ያጠናቅቃል።

## ፑፕ-አፕ መስኮቶችንና ውጤቶችን መቆጣጠር

- `boxDialog(render, cls, dom?)` `[result, close]`ን ይመልሳል። `done(value)`ን በመጠላት ሂደቱን ያጠናቅቃል፣ የንግድ ውጤቱንም ይመልሳል፤ `close()`ን በመጠላት ሲዘጋ `await result` `false`ን ይሰጣል።
- `boxScope(dialog)` `[open, dismiss]`ን ይመልሳል። `await open(...args)` ውጤቱን ይጠብቃል። በተያያዘው ገጽ ላይ ሲያስወግዱ `dismiss()`ን በመጠላት በዚያው ገጽ የተከፈቱትን ፑፕ-አፕ መስኮቶች ብቻ ይዘጋል፤ ከገቡት የንግድ እርምጃዎች ግን መሥራታቸውን ይቀጥላሉ።

## መዝጊያውን በራስ መቆጣጠር

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'የማሳሰቢያ ይዘት')
  $add(card, title)
  return () => {}
})
```

## የመለኪያዎች ማብራሪያ

- በነባሪ የሚወጣው `Box(render, dom?, cls?, onClose?, closable?)` በእጅ ለመዝጋት የሚያስችል ፋንክሽን `close()`ን ይመልሳል።
- `render(card, boxClose)`：የፑፕ-አፑን ይዘት ያስገባል እና የማጽዳት ኮልባክን ሊመልስ ይችላል
- `dom`：የመስፈሪያው ዒላማ ኮንቴይነር፤ በነባሪ `$root()` ይጠቀማል
- `cls`：ለሥር ጫፍ `.Box` የሚጨመር ተጨማሪ ክላስ (ለምሳሌ `Wide` ለሰፋ ያለ ፑፕ-አፕ)
- `onClose`：ፑፕ-አፑ ከተዘጋ በኋላ የሚሰጥ የማሳወቂያ ኮልባክ
- `closable`፦ ማስኩን፣ የመዝጊያ ቁልፉን እና በ`Esc` መዝጋትን መፍቀድ ወይም አለመፍቀድ፤ መነሻ እሴቱ `true` ነው።
