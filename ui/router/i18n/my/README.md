# အသားစာရင်းပရိုတိုကောပေါ် အခြေခံသော ကလိုင်းန့် JSON အပိုင်းလိုက်ရိုက်တာ

အတူတူမူလ origin မှ site အတွင်း link များကို ဟန့်တားပြီး အသားစာရင်းဒေတာများကို ဖွင့်သုံးခြင်းဖြင့် refresh မလိုဘဲ စာမျက်နှာပြောင်းလဲမှုကို အကောင်အထည်ဖော်ပေးသည်။ တစ်ပြိုင်နက်ဖြတ်တောက်ခြင်း၊ memory cache၊ hover prefetch၊ scroll position မှတ်တမ်း၊ 404 မူလနေရာတွင် ပြောင်းလဲခြင်းနှင့် loading progress hooks များကို ပံ့ပိုးသည်။

## အသုံးပြုနမူနာ

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## ပါရာမီတာများနှင့် ပြန်ပို့မှုများ

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ရိုက်တာကို စတင်တည်ဆောက်ပြီး `[go, curState, cacheClear, unmount]` ကို ပြန်ပို့သည်
- ရွေးချယ်နိုင်သော configuration များ：`main`（အဓိက container သို့မဟုတ် selector၊ default ဟာ `main.SiteMain`）、`skip_li`（prefix ကို လျစ်လျူရှုခြင်း）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Status code များ：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Route tuple index များ：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- ပြန်ပို့သည့် tuple index များ：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
