# Scroll အောက်သို့ရွှေ့လျှင် hide၊ အပေါ်သို့ရွှေ့လျှင် show

Scroll container ၏ ဦးတည်ချက်ကို monitor လုပ်ပြီး debounce threshold ဖြင့် navigation bar သို့မဟုတ် floating toolbar ၏ hide/show အခြေအနေကို trigger လုပ်သည်။

## အသုံးပြုနည်းဥပမာ

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## ပါရာမီတာများနှင့် return value များ

- `scroll_view`：scroll ကို monitor လုပ်သည့် container element
- `onChange(hide)`：အခြေအနေပြောင်းလဲမှု callback၊ အောက်သို့ scroll လျှင် hide မှာ `true`၊ အပေါ်သို့ scroll လျှင် show မှာ `false` ပို့သည်
- `offset = 48`：အပေါ်ဘက် safe threshold၊ scroll distance သည် ဤတန်ဖိုးထက် မကျော်လွန်လျှင် အမြဲ show ထားမည်
- `delta = 6`：debounce step threshold၊ အသေးစား jitter ကို filter လုပ်ပြီး မကြာခဏ flicker ဖြစ်မှုကို ရှောင်ရှားသည်
- cleanup function `unmount()` ကို return လုပ်သည်၊ scroll listener ကို unbind လုပ်ရန်အသုံးပြုသည်
