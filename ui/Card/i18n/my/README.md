# ဆက်ဆဲ မှုန်ပြားဂလာစ်ကတ်များနှင့် စာရင်းများ

တစ်ဝက်မြှုပ် ဂလာစ်အသွင်ရှိသော လင့်ခ်/လုပ်ဆောင်ချက်ကတ်များနှင့် အလိုအလျောက်ချိန်ညှိ grid စာရင်းများဖြစ်ပြီး၊ hover လုပ်သည့်အခါ ညာဘက်တွင် လက်ပြတံသေးသေးလေး ပေါ်လာကာ active state highlight ကိုလည်း ပံ့ပိုးပေးသည်။

## ချိတ်ဆက်မှု၏ အဓိကအချက်များ

`Card(dom)` ကို ခေါ်ဆို၍ mount လုပ်ပြီးနောက် `init(item_li, index?)` ဖြင့် သာမန် link များကို ဖော်ပြသည့်အခါ browser သည် ချိတ်ဆက်မှုကို ကိုင်တွယ်ပေးသည်။ `onPick(item, index)` ကို ပို့ဆောင်လိုက်လျှင် click ချိန်တွင် ပထမဆုံး selected item ကို ပြောင်းလဲပြီး မူရင်း item နှင့် index ကို callback သို့ hand off ပြီး app က navigation ကို ချိန်တွယ်သည်။ `setActive(-1)` ဖြင့် highlight ကို ဖယ်ရှားပြီး page မှ ထွက်သွားချိန်တွင် `unmount()` ကို ခေါ်ဆိုရမည်။

## အသုံးပြုပုံနမူနာ

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'တစ်ချက်နှိပ်၍ component ကူးယူရန်', '/Copy']], 0)
```

## ပါရာမီတာများနှင့် export များ

- `Card(dom, onPick?)` က `[init, setActive, unmount]` ကို return လုပ်သည်။ item တစ်ခုချင်းစီသည် `[name, brief, href?]` ပုံစံဖြစ်သည်။ `init` တွင် index ကို မဖော်ပြပါက မြှောက်သုံးနိုင်ဆဲ selected position ကို ထိန်းသိမ်းထားမည်။
- named export `cardOne(dom, name, brief, href, onTap)` က ကတ်တစ်ခုကို mount လုပ်ပေးပြီး `unmount()` ကို ပြန်ပေးသည်။
- `.Card > .Name` အတွက် အပြိုင် flex layout အသုံးပြုပြီး wrap ခွင့်ရှိသည်၊ ခေါင်းစဉ်အနားတွင် status tag များကို အပြိုင်ပြသရန် လွယ်ကူစေသည်
- `.Card.Draft`：draft state variant၊ dashed amber thin border နှင့် ပေါ့ပါးသော နွေးရင့် glass background အသုံးပြုထားပြီး，development mode တွင် မချထားသေးသော items များကို ခွဲခြားရန် သုံးသည်
