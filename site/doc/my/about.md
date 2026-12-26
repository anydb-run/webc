# WebC အကြောင်း

WebC က `@webc.site/*` core primitive packages များနှင့် `ui/` ဖြန့်ဝေနိုင်သော modules များဖြင့်ဖွဲ့စည်းထားပြီး၊ «SEO-able content ကို static တိုက်ရိုက်ထုတ်ပေး၊ interactive capability ကို island hydration ဖြင့်» ဆိုသော architecture boundary ကိုကျင့်သုံးထားသည်။

## ဖော်မြူလာများကို on-demand rendering စစ်ဆေးချက်

ဤစာမျက်နှာတွင် သင်္ချာဖော်မြူလာများ ပါဝင်သဖြင့် ဆောက်လုပ်ရေးနှင့် ဖွံ့ဖြိုးတိုးတက်ရေး ဆာဗာက `site.nt` တွင် သတ်မှတ်ထားသော သင်္ချာမြှောင်းစာပုံစံ စတိုင်ရှီတ် (`18s` ၏ သီးခြား `m.css`) နှင့် မူရင်း MathML တက်ဂ်များကို အလိုအလျောက် ဖော်ထုတ်သိမြင်ပြီး လိုအပ်သလို ထည့်သွင်းပေးမည်ဖြစ်သည်။ ဖော်မြူလာမပါသော စာမျက်နှာများတွင်မူ ဖော်မြူလာဆိုင်ရာ စက်ပြုလုပ်ရေးများ သို့မဟုတ် မြှောင်းစာဒေါင်းလုဒ်ဆိုင်ရာ အပိုစွမ်းအင်ကုန်ကျမှု မဖြစ်ပေါ်စေပေ။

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
