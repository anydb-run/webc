# 3D canvas နှင့် static fallback ပုံ

WebGPU ကို တိုက်ရိုက် အစပိတ်မည်၊ placeholder ပုံ မသွန်းထုတ်၊ timeout မထားမည်။ Reduced motion သက်သာထားခြင်း၊ WebGPU မရရှိနိုင်ခြင်း၊ initialization သို့ drawing မအောင်မြင်ခြင်း၊ နှင့် device ဆုံးရှုံးခြင်း တို့ဖြစ်သည့်အခါသာ JS ဖြင့် `<img class="StageFallback">` ကို dynamic ချိတ်ဆက်ပြီး၊ ပထမ frame ပြန်လည်ရောက်ရှိပါက ကိုယ်ပိုင်ဖယ်ရှားမည်။

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`：JS `import` ဖြင့် ထည့်သွင်းထားသော static fallback SVG လိပ်စာ။ CSS တွင် `::before` သို့မဟုတ် `--stage-image` ကို အသုံးပြုမည် မဟုတ်တော့။

- `poseMake()`။ ဤ instance ၏ animation state ကို ဖန်တီးသည်။
- `render(device, canvas, pose)`။ async ဖြင့် `[draw, stop, drop]` ပြန်လည်ပေးသည်။ screen submit မလုပ်နိုင်ပါက `draw(force, rect)` က `false` ပြန်လည်ပေးသည်။ `drop()` ကို static ကာလတွင် temporary render attachment များကို release လုပ်ရန် သုံးနိုင်သည်။
- `animate(host, pose, frame, hide, connect)`။ driver loop နှင့် input ကို bind လုပ်ပြီး cleanup function ပြန်လည်ပေးသည်။ `frame(force, rect, idle)` က falsy ပြန်လည်ပေးပါက ယခု frame `SKIP` ပြန်လည်ပေးပြီး၊ static frame ဆိုလျှင် `STOP` ပြန်လည်ပေးသည်။ `hide?.()` ကို viewport ထွက်ခြင်း၊ page ဖုံးသွားခြင်း သို့မဟုတ် motion reduce ခဲ့စဉ် sync reset လုပ်ရန် အသုံးပြုသည်။
- `companion`：optional companion canvas (ဥပမာ [3D wordmark](../../../Word3d/i18n/zh/README.md))၊ `(device, host, pose)` ကို input ဟယူပြီး `[sync, release, reset, connect, rest]` ကို return ပေးသည် (နောက်ဆုံးနှစ်ခုကို skip နိုင်သည်)။ Companion canvas မှာ failure ဖြစ်ရင် main canvas ဆက်လည်ပတ်ခြင်းကို မသက်ရောက်။
- Initial mount ပြုလုပ်ချိန်မှာ reduced motion effect ကို enable လုပ်ထားရင် component က device မျှောင့်မတောင်းဘဲ၊ motion effect ပြန်ရရှိမှ initialize လုပ်မည်။ Device unavailable၊ initialization မလိုက်၊ rendering exception၊ သို့မဟုတ် device lost ဖြစ်ချိန်မှာ static image ကို retain လုပ်ပြီး auto retry မလုပ်။
- Idempotent unmount function `unmount()` ကို return ပေးသည်။ Async initialization ပြီးတော့ချိန်အတွင်းမှာ unmount လုပ်ရင်လည်း loop ပြန်မစတင်ပါ။

## လိုအပ်သလို Scene ကို lazy load ချခြင်း

အိမ်စာ view တွင် `Stage3d/lazy.js` မှ `lazyStage` ကို import လုပ်ပါ။ renderer、mesh နှင့် shader များ၏ import များကို scene module ထဲသို့ ထည့်သွင်းပြီး၊ default export သည် container ကို လက်ခံကာ unload function ပြန်ပေးသော mount function ဖြစ်သည်။ view တွင် static layout style များကို ကြိုတင် import လုပ်ထားသည်။

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

ဘရောက်ဆာတွင် WebGPU မရှိခြင်း သို့မဟုတ် အသုံးပြုသူက reduced motion ကို ဖွင့်ထားခြင်းဖြစ်လျှင် fallback ပုံကိုသာ ပြသသည်။ reduced motion ကို ပြန်လည်ဖျက်ပြီးနောက် scene ကို lazy load လုပ်ရန် စတင်သည်။ import မအောင်မြင်ပါက fallback ပုံကို ဆက်လက်သိမ်းဆည်းပြီး၊ unload လုပ်ပြီးနောက်မှ အောင်မြင်သော import သည် animation ကို မစတင်ပေးပါ။
