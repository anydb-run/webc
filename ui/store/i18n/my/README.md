# ဒေသတွင်း အမြဲတမ်းသိမ်းဆည်းမှု key-value ဖတ်/ရေး

ဘရောက်ဇာ `localStorage` string ဖတ်/ရေးကို ဘေးကင်းစွာ အုပ်ပုံနှုန်းထားပြီး၊ SSR သို့မဟုတ် သိမ်းဆည်းခွင့်မရှိသော ပတ်ဝန်းကျင်များနှင့်လည်း ကိုက်ညီသည်။

## အသုံးပြုနမူနာ

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## ထုတ်ပေးသော interface များ

- `storeRead(key)`: string key-value ကို ဖတ်သည်၊ သိမ်းဆည်းမှုပတ်ဝန်းကျင်မရှိပါက သို့မဟုတ် value သည် လွတ်နေပါက string ဟာသာ ပြန်ပေးသည်
- `storeWrite(key, val)`: string key-value ကို ရေးသွင်းသည်၊ `key` သည် လွတ်နေပါက သို့မဟုတ် ပတ်ဝန်းကျင်က မထောက်ပံ့ပါက အသံမထွက်ဘဲ လျစ်လျူရှုသည်
