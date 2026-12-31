# ႁပ်ပေါ်မှု အခြေအနေနှင့် ပလပ်ဂျင် အတည်တမ်းပေးခြင်း

`user` သည် UI ကိုယ်အပေါင်းမရှိ、style မရှိသော script-only infrastructure ဖြစ်ပြီး [Auth](../Auth/) နှင့် plugin ပြောင်းလဲနိုင်သော ႁပ်ပေါ်မှု component များ ([AuthMail](../AuthMail/)၊ [AuthSms](../AuthSms/)၊ [AuthOauth](../AuthOauth/)၊ [AuthAccount](../AuthAccount/) အစရှိသည်များ) အတွက် account အခြေအနေမျှဝေခြင်း、tab များကြား broadcast နှင့် protocol ကွန်စတန့်များကို ပေးအပ်သည်။

## အကြမ်းဖမ်း အခြေအနေနှင့် session interface

- `USER_ID` - လက်ရှိ ႁပ်ပေါ်ထားသော user ID ဖြစ်ပြီး ႁပ်ပေါ်ခြင်းမရှိလျှင် `0` ဖြစ်သည်
- `USER` - လက်ရှိ user row array `[uid, name, state, via, account?, avatar?]` ဖြစ်ပြီး ႁပ်ပေါ်ခြင်းမရှိလျှင် `null` ဖြစ်သည်
- `USER_LI` - device တွင် account စာရင်း snapshot ဖြစ်သည်
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` - account backend interface ကို bind လုပ်သည်
- `onAuth(renderUser, showError?)` - account ပြောင်းလဲမှုကို subscribe လုပ်ပြီး ပထမဆုံး subscribe မှတစ်ဆင့် ချက်ချင်း query ချိတ်ဆက်ကာ ယခင် snapshot ကို replay လုပ်သည်
- `authRefresh()` - လက်ရှိ account snapshot ကို refresh လုပ်ပြီး same-origin tab များကို အသိပေးသည်
- `setBroadcast(name)` - `BroadcastChannel` tab များကြား invalidation notification ကို enable သို့မဟုတ် disable လုပ်သည်
- `use(...plugin_li)` - plugin ID အရ plugin ကို register သို့မဟုတ် replace လုပ်ပြီး ကိုယ်တိုင် register ထားသောကြောင်းကိုသာ unregister လုပ်သော cleanup function ကို return လုပ်သည်
- `pluginLi()` / `onPlugin(fn)` - လက်ရှိ register ထားသော plugin စာရင်းကို ဖတ်ရှုခြင်း သို့မဟုတ် subscribe လုပ်ခြင်း
- `sessionNew(onState?)` - လုံးဝ စာမချိတ်သော session နှင့် plugin register instance ကို ဖန်တီးပြီး demo နှင့် multi-instance အခြေအနေများအတွက် အသုံးပြုသည်

## Protocol ကွန်စတန့်များ

status code များ、mode နံပါတ်များနှင့် array index ကွန်စတန့်များအားလုံးကို `./ui/user/_.js` မှ တစ်ပြေးတည်း import လုပ်ပြီး pure array tuple communication ကို အသုံးပြုကာ object interface မရှိ -

- ရလဒ်နှင့် အခြေအနေ - `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Mode နှင့် plugin နံပါတ်များ - `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugin အမျိုးအစားများ - `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Account row index များ - `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
