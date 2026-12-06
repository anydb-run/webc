# ကမ္ဘာလုံးဆိုင်ရာ command panel ရှာဖွေရေး component

အုန်းပုံစံ frosted glass ရှာဖွေရေးခလုတ်နှင့် ပေါ်လာသော filter panel တို့ပေါင်းစပ်ထားပြီး `/` နှင့် `Cmd+K` shortcut များ၊ keyboard ဖြင့် အပေါ်အောက်ရွေးချယ်နိုင်ခြင်းနှင့် mobile device soft keyboard သို့ အလိုအလျောက်လိုက်ဖက်ညီသော layout ကို ပံ့ပိုးပေးသည်။

## အသုံးပြုနမူနာ

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'တစ်ချက်နှိပ်၍ copy လုပ်နိုင်သော component', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameter များနှင့် export များ

- အလိုအလျောက် export လုပ်ထားသည်မှာ `Search(dom, listGet, pop_dom, onPick)` ဖြစ်သည်။ ရှာဖွေရေးခလုတ်နှင့် ကမ္ဘာလုံးဆိုင်ရာ shortcut များကို mount လုပ်ပြီး `unmount()` ကို ပြန်ပေးသည်။
- နာမည်ပေး export လုပ်ထားသည်မှာ `searchOpen(pop_dom, listGet, onPick, onClose)` ဖြစ်သည်။ ရှာဖွေရေး panel ကို တိုက်ရိုက်ပေါ်လာစေပြီး ပိတ်ရန် function ကို ပြန်ပေးသည်။
- `listGet`：array သို့မဟုတ် `[name, brief, href?]` list ကို ပြန်ပေးသော synchronous/asynchronous function ကို ပံ့ပိုးသည်။
