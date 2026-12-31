# မိုက်တော့ဘာသာ သုံးဘက်မျက်နှာ စာ

ပြန်လည်ရှင်းလင်းထားသော စာနှင့် logotype တို့ကို တစ်ပြိုင်နက်တည်း outline လုပ်ပြီး၊ draft layer ပေါ်တွင် ချောင်းလိုင်းများ တင်ကာ၊ ပိုတိုသော pad နှင့် ပိုမြင့်သော အထက်ပိုင်း hollow skeleton ကို မြှောက်တင်ပြီး၊ အောက်မှ မြင့်သို့သို့ solid color ထည့်သွင်းသည်။ ပေါင်းစည်းသောအခါ draft layer ထိန်လွန်သွားပြီး၊ ချောင်းလိုင်းများ draft layer ၏ stroke အတွင်းပိုင်းတွင်သာ ပေါ်လွင်ကာ၊ counter များ မမြင်ရသော သဘောမျိုး ဖစ်သည်။ browser သည် font, cursive နှင့် line wrapping ကို ဆောင်ရွက်ပြီး၊ များသော line များပါသော စာတမ်းတွင် glyph များ၏ အမှန်တကယ် အပေါ်အနားဖြင့် မြင့်တင်အမြင့်ကို ကန့်သတ်သည်။

[3D လိုဂိုတိပ်](../../../Word3d/i18n/zh/README.md) ဘေးမှာ စာသားပဲပါဝင်တဲ့ `.Brief` တစ်ခုထားရုံပါပဲ။ တစ်ခုတည်းသုံးတဲ့အခါ host က device၊ [လိုဂိုတိပ်လက်စွက်](../../../wgpu/draft/letter.js) နဲ့ frame loop တို့ကို ပေးမယ်။

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- initialization မတိုင်မီအထိ `pose` တွင် မျက်နှာပြင် gradient အရောင်သုံးမျိုးနှင့် အနားဘက်အရောင်များကို ရိုက်ထည့်ပါ။ ဖရိမ်တိုင်းတွင် parameters များကို update လုပ်ပြီး `draw(progress, force)` ကို ခေါ်ဆိုသည်။ ရေးသားမှု progress သည် 0 မှ 1 အထိ ယူသည်။ size၊ font နှင့် ဘာသာပြန် ပြောင်းလဲမှုများသည် host ကို re-layout ပြန်လည်လုပ်ရန် ပိုင်းဖြစ်စေသည်။
- canvas submit ဖြစ်ပြီးနောက် မူရင်း text node ကို လက်ခံယူပြီး စာသားအလွှာနုတ် တစ်လွှာ ထပ်တူလိုအပ်မှုမရှိပါ။ host မမြင်နိုင်သောအခါ သို့မဟုတ် dynamic effects ကို လျှော့ချလိုသောအခါ `hide()` ကို ခေါ်ဆိုပြီး၊ unmount ၎င်းအခါ `dispose()` ကို ခေါ်ဆိုသည်။ သားသွက်သားဝါ၊ multi-node content နှင့် canvas မဖန်တီးနိုင်သော ပတ်ဝန်းကျင်များတွင် မူရင်း layout ကို အသုံးပြုမည်။
- [ကီချိန်း ပုံတိုက်](../../js/han.js) သည် ပေါ်လွင်မှုအလိုက်အတိုင်းအတာကိုသာ ထိန်းချုပ်သည်။ hex digit တစ်စုံတစ်တွဲ တစ်ခုချင်းစီသည် horizontal နှင့် vertical coordinate များကို တိုက်ဆိုင်ပြီး၊ space သည် pen lift ကို ဖော်ပြသည်။ မဖွဲ့စည်းထားသော characters များသည် reading order နှင့် glyph အလိုက် ဖြန့်ဝေပြီး၊ ligatures နှင့် combining characters များသည် full-line layout ကို ထိန်းသိမ်းသည်။
