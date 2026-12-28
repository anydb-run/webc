# math ပေါ့ပါးသော LaTeX မှ မူရင်း MathML သို့ပြောင်းလဲခြင်းနှင့် လိုအပ်သလို ဖောင့်တင်ခြင်း

JS သက်သက်ဖြင့် LaTeX ဖော်မြူလာများကို မူရင်း MathML အဖြစ် ဘာသာပြန်ကွပ်သည်။ [Markdown](../../../markdown/i18n/zh/README.md) နှင့် [scan](../../../scan/i18n/zh/README.md) တွင် သုံးစွဲသော character scanning၊ bracket pairing နှင့် escape logic များကို အတူတကွ အသုံးပြုပြီး တတိယပါတီ parser မှီခိုမှု မရှိပါ။

## ချိတ်ဆက်အသုံးပြုနည်း အဓိကအချက်များ

အနည်းဆုံးအသုံးပြုနည်းမှာ `mathml(tex)` ဖြင့် inline formula ၏ HTML စာတန်းကို ပြန်ပေးသည်။ တစ်ကြောင်းအပြည့်သီးသန့် ထားလိုပါက ဒုတိယ parameter အဖြစ် `true` ကို ပေးပါ။ ဘရောက်ဇာဘက်တွင် `mathFontEnsure(url)` ဖြင့် font များကို ဖြည့်ဆည်းနိုင်ပြီး၊ static page များတွင် `mathHeadHtml(url)` ဖြင့် header content များကို ဖန်တီးနိုင်သည်။

## အသုံးပြုပုံ

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Static site generation (SSG) တွင် formula ပါသော page များ၌သာ site.nt math.font setting အရ header tag များကို ထည့်သွင်းမည်
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## လက္ခဏာများ

- Top-level expression များကို တစ်ခုချင်း ဖတ်ရှုထုတ်ပြီး `<annotation encoding="application/x-tex">` အတွင်း formula source code ကို ထိန်းသိမ်းထားသည်။
- အပေါ်အောက်စာလုံး၊ အပိုင်းကိန်း၊ ရင်းဂဏန်း၊ မက်ထရစ်၊ `cases`၊ `align`၊ ဂရိအက္ခရာများနှင့် ကဲကုလသင်္ကေတများကို ပံ့ပိုးသည်
- Module များကို import သည့်အခါ `18s@0.2.26/m.css` ကို automatically dynamic load လုပ်သည်။ Site သည် `site.nt` ၏ `math.font` ဖြင့် setting ကို override လုပ်နိုင်ပြီး formula မပါသော page များတွင် font နှင့် script overhead လုံးဝမရှိပါ။

## Parameter များနှင့် Export များ

- Default export `mathml(tex, block = false)` — `tex` သည် LaTeX source code ဖြစ်ပြီး၊ `block` သည် truthy ဖြစ်ပါက `display="block"` ကို ထည့်သွင်းကာ မူရင်း MathML စာတန်းကို ပြန်ပေးသည်။
- `mathFontEnsure(css_url = '', doc = globalThis.document)` — document တွင် font stylesheet နှင့် basic typography rules များကို inject လုပ်ပေးသည်။ `doc` မရှိပါက `false` ပြန်ပေးသည်။ ပထမဆုံး inject သည့်အခါ `true` ပြန်ပေးပြီး၊ အပြည့်အစုံရှိပြီးသား သို့မဟုတ် အကြောင်းအရာတူညီသော style ရှိနေပါက `false` ပြန်ပေးသည်။ မတူညီသော `css_url` ပေးလိုက်ပါက ရှိပြီးသား link address ကို update လုပ်မည်။
- `mathHeadHtml(css_url = MATH_CSS_URL)` — static page header အတွက် အသုံးပြုမည့် `<link data-webc-math>` နှင့် inline `<style data-webc-math>` စာတန်းများကို ဖန်တီးပေးသည်။
- Constant များဖြစ်သော `MATH_CSS`၊ `MATH_CSS_URL` နှင့် `MATH_FONT_FAMILY` တို့ကို export လုပ်ပေးပြီး၊ အသီးသီးမှာ basic typography rules၊ default font address နှင့် font family name `m` တို့ဖြစ်သည်။
