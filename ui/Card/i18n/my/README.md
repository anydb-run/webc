# ဆက်ဆဲ မှုန်ပြားဂလာစ်ကတ်များနှင့် စာရင်းများ

တစ်ဝက်မြှုပ် ဂလာစ်အသွင်ရှိသော လင့်ခ်/လုပ်ဆောင်ချက်ကတ်များနှင့် အလိုအလျောက်ချိန်ညှိ grid စာရင်းများဖြစ်ပြီး၊ hover လုပ်သည့်အခါ ညာဘက်တွင် လက်ပြတံသေးသေးလေး ပေါ်လာကာ active state highlight ကိုလည်း ပံ့ပိုးပေးသည်။

## အသုံးပြုပုံနမူနာ

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'တစ်ချက်နှိပ်၍ ကော်ပီ component', '/Copy']],
  ([name]) => console.log(name)
)
```

## ပါရာမီတာများနှင့် export များ

- default export `Card(dom, item_li, onPick)` က ကတ် grid ကို mount လုပ်ပေးပြီး၊ item တစ်ခုစီမှာ `[name, brief, href?]` ဖြစ်ကာ ပြန်ပေးသည်မှာ `[setList, unmount, setActive]` ဖြစ်သည်။
- named export `cardOne(dom, name, brief, href, onTap)` က ကတ်တစ်ခုကို mount လုပ်ပေးပြီး `unmount()` ကို ပြန်ပေးသည်။
