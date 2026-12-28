# ပင်မင်ဂျီနီယာရင်း ပုံဆွဲအတွက် ချိန်တိုင်းအမှတ်အသား Overlay Layer

WebGPU ပုံဆွဲအပြင်နှင့် လိုက်လက်ပြီး အချိန်တိုင်းရင်း numeric annotation များပြသသော vector overlay။ မြင့်မားသော resolution display များတွင် ထင်ရှားမှုကို ထိန်းသိမ်းပြီး၊ ထပ်ဆင့် texture VRAM သို့ shader overhead မရှိပါ။ စကေးချုံ့လိုက်သည့်အခါ node များကို အလိုအလျောက် unmount လုပ်ပါသည်။

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)` - `host` သည် overlay ကို ဆောင်သွားသော container ဖြစ်သည်။ `spec_li` သည် annotation tuple array `[x, y, value_units, align, prefix]` ဖြစ်ပြီး၊ `align` သည် `0` (ဘယ်ဘက် justify)၊ `1` (အလယ် justify)၊ `2` (ညာဘက် justify) တို့တွင် ယူနိုင်သည်၊ `prefix` သည် optional (ဥပမာ diameter symbol `Ø `) ဖြစ်သည်။
- Options `opt` - `span` (viewbox အနားအရှည်, default `128`)၊ `font_size` (SVG user unit font size, default `3.25`)၊ `ink` (RGB normalized array)၊ `flip_y` (WebGPU positive-up coordinate system နှင့် မကိုက်ညီသည့်အတွက် Y axis ကို flip လုပ်မလုပ်, default `true`)၊ `count` (progress နှင့်အတူ rolling count လုပ်မလုပ်, default `true`)၊ `slide` (slide-in offset, default `1.6`)၊ `decimals` (decimal places, default `2`)။
- `update(prog_li, unit?, alpha?)` - အတမ်းအဆုံး `0..1` progress နှင့် အချိန်တိုင်းရင်း scale factor ဖြင့် number နှင့် position များကို update လုပ်သည်။ progress သည် `1` တွင် ခပ်နီးသောအခါ တိကျသော final value သို့ အလိုအလျောက် snap လုပ်ပြီး၊ ပြောင်းလဲမှုမရှိပါက DOM write ကို skip လုပ်သည်။ ယခု frame တွင် update ဖြစ်ပွားခဲ့မဟုတ်ကို return လုပ်သည်။
- Boundary conditions - unit suffix မပြပါ၊ count တွင် jitter ဖြစ်မှုကို ကင်းလွှာရန် monospace digits ကို အသုံးပြုသည်။ annotation အားလုံး၏ opacity သည် `0.002` ထက် မပိုလျှင် `<svg>` node ကို အလိုအလျောက် remove လုပ်သည်။ `unmount()` သည် idempotent ဖြစ်ပြီး နှစ်ကြိမ်ခေါ်လည်း တူညီသော ရလဒ်ပေးပါသည်။
