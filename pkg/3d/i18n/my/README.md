# @webc.site/3d

WebC 3D asset များအတွက် WGSL compressor, Rspack loader နှင့် WebGPU verification benchmark ကြားသုံး command-line ကိရိယာ။ Runtime dependency မရှိ၊ browser တွင် decode လုပ်စရာမလို။

အစိတ်အပိုင်း ကြိုတင်ကြည့်ရှုမှုနှင့် ဆိုက်တည်ဆောက်မှုတို့တွင် ရောင်ခြယ်မှု ကွန်ပရက်စ်လုပ်ငန်းစဉ်ကို အတူတကွ အသုံးပြုသည်။ ကြိုတင်ကြည့်ရှုမှု ဝင်ပေါက်ကို မှတ်ဉာဏ်ထဲတွင် ဖန်တီးပြီး ယာယီစက်ပြုလုပ်ချက်များကို မရေးသားပေ။ စက်ပြုလုပ်ချက်သည် ပုံမှန်တင်ပြထားသော `import pack from '@webc.site/3d'` မှတစ်ဆင့် ကွန်ပရက်စ်ကို အသုံးပြုသည်။

## တပ်ဆင်ခြင်းနှင့် အလိုအလျင် compress လုပ်ခြင်း

optional development dependency အဖြစ် တပ်ဆင်ပါ။

```sh
bun i -D @webc.site/3d
```

`@webc.site/3d` ကို project တွင် တပ်ဆင်ပြီးပါက၊ `@webc.site/rsbuild` သည် production build လုပ်သည့်အခါ `@webc.site/3d/loader.js` ကို အလိုအလျင်သုံး၍ `*.wgsl.js` ဖိုင်အားလုံးကို compress လုပ်မည်။ ထို package မရှိသော site များအားလုံးသည် လုံးဝ အကျိုးသက်ရောက်မှု မခံရ။

## Command-line

- `webc-3d mesh <အာသံလမ်းစွဲအင်တာဖက်ထဲ...>`: ထုတ်လုပ်ထားသော index၊ segment နယ်နိမိတ်နှင့် Safari စိတ်ချင်းညီမှုကို စစ်ဆေးသည်၊ browser ဖွင့်ရန် မလို
- `webc-3d pack <shader.wgsl.js> [-o <out>]` - shader ကို compress လုပ်ပြီး raw / gzip / Brotli size နှင့် compression ratio ကို ထုတ်သည်
- `webc-3d check <shader.wgsl.js...>`: `--browser chrome|webkit|safari|both|all` ကို အသုံးပြု၍ ဘရောင်စီးရွေးချယ်နိုင်သည် (default `chrome`၊ `both` ဆိုသည်မှာ headless `chrome` နှင့် offscreen `webkit` ကို ပေါင်းစပ်သုံးခြင်းဖြစ်သည်)၊ expanded state နှင့် minified state နှစ်ခုလုံးကို တစ်ပြိုင်နက် compile ပြုလုပ်ပြီး၊ error သို့မဟုတ် warning ရှိပါက non-zero exit code ဖြင့် terminate ခြင်း
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: asset directory ထဲရှိ `bench.js` ကို ဖတ်ပြီး shader size၊ initialization၊ CPU နှင့် WebGPU execution time တို့ကို တိုင်းတာခြင်း
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: `bench.js` အတိုင်း အဆင့်အလိုက် screenshot ထုတ်ပြီး၊ `--diff` ကို specify လျှင် pixel error statistics ကို ထုတ်ပေးခြင်း
- `webc-3d preview <assetDir> [-p 3200]` - ရောင်/အနက် background toggle နှင့် frame rate ပြသချက်တို့ပါသော real-time preview service ကို စတင်သည်
- `webc-3d audit <target>`: build directory သို့မဟုတ် URL ကို စစ်ဆေးသည်။ default ဟာ headless `chrome` ကို အသုံးပြုပြီး၊ `--browser webkit` သုံးလျှင် macOS offscreen WebKit ကို run၊ `--browser both` သုံးလျှင် headless dual-engine ကို run ခြင်း။ `--paths` ဖြင့် page များကို specify၊ `--viewports` ဖြင့် viewport များကို specify၊ `--wait` ဖြင့် ready ဖြစ်ပြီးမှ မီလီဆကင် (milliseconds) ကို specify။ stereo title ရှိသော homepage သည် outline drawing ပြီးနောက် glyph contrast ကို နှိုင်းယှဉ်စစ်ဆေးသည် (URL mode တွင် initial loading errors ကို capture မရနိုင်)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ဖြင့် ကွန်ပေါင်းနင့်ကို တိုက်ရိုက် စိစစ်အတည်ပြုသည်၊ ဆိုက်တီ တည်ဆောက်မှုနှင့် စာမျက်နှာ စစ်ဆေးမှုကို ချန်လှပ်သည်။ အန်မေးရှင်းကို သီးသန့် ကြည့်ရှုလိုပါက `webc-3d preview ui/Captcha3d` ကို ပစ်လွှတ်နိုင်ပြီး၊ ဖင်မာကို နှိပ်၍ ပြန်လည်ဖွင့်နိုင်သည်။ ကွန်ပေါင်းနင့်၏ `bench.js` တွင် `cssHeight` ဖြင့် အမြင့်ကို သတ်မှတ်နိုင်ကာ၊ `fixture()` ကို အသုံးပြု၍ Bun တွင် နမူနာ ဘိုက်များကို ဖန်တီးနိုင်ပြီး၊ ဗရောဆာရှိ `poseMake(data)` သည် ထိုနမူနာကို လက်ခံသည်။
- `webc-3d verify <build directory> <asset directory...> -o <output directory>`: delivery မတိုင်မီ mesh၊ shader၊ benchmark၊ keyframes နှင့် actual page တို့ကို စစ်ဆေးပြီး၊ same round မှာ headless browser သို့မဟုတ် Safari automation window တစ်ခုကို reuse ပြီး၊ process ပြီးဆုံးချိန်၊ error ဖြစ်ချိန် သို့မဟုတ် interruption signal ရရှိချိန်တွင် release ခြင်း။ default ဟာ headless dual-engine `both` (`chrome` + offscreen `webkit`) ဖြစ်ပြီး၊ `--browser safari` သို့မဟုတ် `all` ကို explicitly specify လျှင်သာ actual Safari window ကို launch လုပ်ခြင်း။ `WEBC_SAFARI_DRIVER=mcp` သုံး၍ system MCP driver ကို invoke၊ `WEBC_SAFARI_DRIVER=tp` သုံး၍ tech preview version ကို အသီးသန့် verify။ failure ဖြစ်ပါက non-zero status ဖြင့် return ခြင်း
- Offscreen `webkit` driver source code သည် `native/webkit/` တွင် ရှိပြီး၊ first run တွင် automatically `zig cc` ကို သုံး၍ (fallback `/usr/bin/clang` ဖြင့်) compile ပြီး `.cache/webkit-runner` တွင် cache သိမ်းခြင်း
- Safari automation မှာ authorization မရလျှင် tool သည် non-interactive authorization ကို တစ်ခ

## Shader စည်းမျဉ်းများ

- English identifier, decimal floating-point constant နှင့် line comment များသာ သုံးပါ။ Block comment သုံးပါက compress လုပ်၍ မရပါ။
- Entry name များ (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`)၊ property name များနှင့် vector component များကို မပြောင်းလဲဘဲ ထားပါ။
- Compression rule များကို ပြောင်းလဲပြီးပါက၊ `webc-3d check` နှင့် `webc-3d shot --diff` ဖြင့် compile နှင့် visual equivalence ကို စစ်ဆေးပါ။
