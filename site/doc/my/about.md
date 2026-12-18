# WebC အကြောင်း

WebC က `@webc.site/*` core primitive packages များနှင့် `ui/` ဖြန့်ဝေနိုင်သော modules များဖြင့်ဖွဲ့စည်းထားပြီး၊ «SEO-able content ကို static တိုက်ရိုက်ထုတ်ပေး၊ interactive capability ကို island hydration ဖြင့်» ဆိုသော architecture boundary ကိုကျင့်သုံးထားသည်။

## ဖော်မြူလာများကို on-demand rendering စစ်ဆေးချက်

ဤစာမျက်နှာတွင် သင်္ချာဖော်မြူလာများပါဝင်သဖြင့်၊ build နှင့် dev server များက ၎င်းတို့ကိုအလိုအလျောက်ခွဲခြားသတ်မှတ်ပြီး on-demand ဖြင့် Latin Modern Math font (`math.woff2`) နှင့် native MathML tag များကို inject ပေးမည်ဖြစ်သည်။ ဖော်မြူလာမပါသောစာမျက်နှာများတွင် formula script သို့မဟုတ် font loading overhead မဖြစ်ပေါ်စေပါ။

inline energy equation $E = mc^2$ နှင့် lift formula $L = \frac{1}{2}\rho v^2 S C_L$၊ ထို့ပြင် Gaussian integral ：

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architecture အလွှာခွဲခြမ်း

| အလွှာ | directory | တာဝန် |
| :--- | :--- | :--- |
| အောက်ခံ primitives | `pkg/` | Web DOM primitives, compile-time i18n, Rsbuild, SSG engine |
| ဖြန့်ဝေနိုင်သော modules | `ui/` | style primitives, pure JS utilities, interactive components, regex-free Markdown & MathML |
| ဝဘ်ဆိုက်အုပ်စု တည်ဆောက်ခြင်း | `site/` | `site.nt` လမ်းကြောင်းစည်းမျဉ်းများ၊ Pug အရိုးစွယ် template များ၊ ပေါ့ပါးသော dynamic island များ |
