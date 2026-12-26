# မီမြင့် WebGPU runtime primitives

WebC 3D asset များအတွက် လွယ်ကူသော WebGPU runtime primitive များ။ ချောသော JS မော်ဂျူး၊ style မပါ၊ demo မပါ၊ file ချက်ချင်း import လုပ်နိုင်ပြီး tree-shaking ပံ့ပိုးသည်။ ဒိုင်ရက်ထရီကို တာဝန်အလိုက် အလွှာသုံးဖြင့် ခွဲထားသည် - အမြစ်အလွှာ core runtime၊ `geo/` geometry နှင့် path၊ `draft/` drafting၊ palette နှင့် shader fragment များ။

## Core Runtime (အမြစ်အလွှာ)

- `_.js` - `mount(host, init)` (adapter၊ device၊ device lost၊ async keep-alive၊ `onLeave` safety net နှင့် idempotent unmount ကို စီမံခန့်ခွဲ) နှင့် `observe(host, onState)` (viewport visibility၊ page hidden၊ zoom နှင့် reduced motion ကို တစ်ကြွေတည်း monitor) ကို ထုတ်ပေးသည်
- `scope.js` - LIFO resource scope factory ကို ထုတ်ပေးပြီး `[own, slot, dispose, guard]` ကို ပြန်คืนသည်။ async initialization လက်နာကျံပါက rollback၊ single resource slot အစားထိုးလွှတ်ပေးခြင်း၊ unmount ပြီးနောက် အသစ်ရင်းအမြစ် ပြီးသား ပြုစာခြင်းများကို တစ်ကြွေတည်း ကိုင်တွယ်သည်
- `loop.js` - driver loop နှင့် `READY`၊ `SKIP`၊ `STOP`၊ `NEXT` constant များကို ထုတ်ပေးသည်။ `requestAnimationFrame`၊ sleep timer wakeup၊ reduced motion pause (`pause_reduced` မှတစ်ဆင့် explicit ပိတ်နိုင်သည်) နှင့် ready state switch ကို တစ်ကြွေတည်း စီမံခန့်ခွဲသည်
- `point.js` - `pointHost`၊ `pointDoc`၊ `ndcOf` နှင့် `pointNdc` ကို ထုတ်ပေးသည်။ `dom/point.js` မှတစ်ဆင့် global pointer event များကို reuse လုပ်ပြီး၊ frame တစ်ခုလျှင် layout read တစ်ကြိမ် သို့မဟုတ်ချဉ်းကပ်ကာ၊ blur၊ leave နှင့် viewport change reset ကို တစ်ကြွေတည်း ကိုင်တွယ်သည်
- `gpu.js` - `SAMPLES`၊ `DEPTH`၊ `INDEX_FORMAT`၊ `STRIDE`၊ `OVER`၊ `bufferMake`၊ `attachMake`၊ `textureMake` (upload လက်နာကျံပါက texture ကို auto destroy)၊ `canvasRelease` (temp 2D canvas ကို zero ပြုလုပ်၍ WebKit ကို ချဉ်းကပ်စေရန်)၊ `pixelScale`၊ `dirtySync`၊ `canvasSize` နှင့် `contextInit` ကို ထုတ်ပေးသည်
- `pipeline.js` မှ `ADDITIVE`၊ `solidPipeline` (multi-sample depth pipeline)၊ `flatPipeline` (buffer မပါ single-sample flat pipeline) နှင့် `quadPipeline` (single-sample particle/fullscreen triangle strip pipeline) ကို export ပြုလုပ်သည်
- `solid.js` - single index mesh (single `GPUBuffer` သို့ ချိတ်ထည့်) နှင့် single uniform block multisample render pass ကို ပြည့်စုံစေသည်။ အတွင်းတွင် `scope.js` မှတစ်ဆင့် initialization rollback နှင့် idempotent release ကို ဖြည့်သွေ့ပြီး `[draw, stop, drop]` ကို ပြန်คืนသည်
- `target.js` - reusable multisample color/depth attachment များကို စီမံခန့်ခွဲသည်။ planar stage သို့ ရောက်ရသို့မဟုတ် size ပြောင်းလဲချိန်တွင် auto release + rebuild လုပ်ပြီး၊ allocation လက်နာကျံပါက ယခင် build လုပ်ထားသော attachment များကို auto rollback လုပ်သည်
- Node offscreen နှင့် page unload ပေါင်းစပ် listener `onDetach`၊ `onLeave` အကြောင်း [dom](../../../dom/i18n/zh/README.md) ရှိ `detach.js` ကို ကြည့်ပါ

## Geometry နှင့် Path (`geo/`)

- `geo/strip.js` - degenerate triangle များဖြင့် triangle strip ကို ချိတ်ထည့်၍ Safari သည် `0xffff` restart index တွေ့လျှင် draw pass ချင်း skip လုပ်ရသည် ကဲ့သို့သော ပြဿနာကို ကင်းရှင်းသည်
- `geo/svgPath.js` - `strokePath`၊ `tracePath`၊ `contourSpans` နှင့် `extrudeRibs` ကို ထုတ်ပေးပြီး 3D wireframe overlay layer အတွက် contour stroke နှင့် extrude rib များကို reuse လုပ်ရန် ပံ့ပိုးသည်
- `geo/pen.js` - 16×16 hex grid ပေါ် pen stroke path projection နှင့် ကပ်လျက် stroke overlap span တွက်ချက်မှု `writingSpan(from, to)` ကို ထုတ်ပေးသည်

## Drafting နှင့် Shader Fragment (`draft/`)

- `draft/_.js` - shared drafting duration `DRAFT_DURATION`၊ `SPACER_RATIO`၊ `ASSEMBLY_TILT`၊ `ASSEMBLY_YAW`၊ `TILT_BASE`၊ `TILT_SPAN`၊ `TILT_SETTLE`၊ `TILT_BACK`၊ `OBLIQUE_ANGLE`၊ `obliqueOffset`၊ `draftTrack`၊ shared extrusion curve (`EXTRUDE_START`၊ `EXTRUDE_END`၊ `extrusion`၊ `EXTRUSION`)၊ liquid meniscus (`MENISCUS`)၊ subpixel hatch (`HATCH`)၊ thin spacer shading (`SPACER`)၊ stroke (`PEN`)၊ analysis segment (`SEGMENT`)၊ cross axes (`AXES`)၊ engineering grid (`GRID`)၊ liquid fill (`LIQUID_FILL`)၊ contact shadow (`CONTACT_SHADOW`) နှင့် narrow seam fade (`SEAM_FADE`) ကို တစ်ကြွေတည်း ထုတ်ပေးသည်
- `draft/stack.js` - pure calculation stack press function `stackPress` ကို ထုတ်ပေးပြီး top-to-bottom sequence အလိုက် `[lower, upper, cap, impact]` net gap နှင့် damped contact impact ကို တွက်ချက်သည်။ 3D badge နှင့် text press-fit အတွက် reuse လုပ်ရန် ပံ့ပိုးသည်
- `draft/letter.js` - wordmark နှင့် 3D text parameter offset (`YAW` မှ `PALETTE` တိုင်)၊ `paramsMake()`၊ `wordTheme()` နှင့် `themeApply()`၊ ထို့အပြင် wave၊ focus နှင့် stagger constant များကို တစ်ကြွေတည်း စီမံသည်
- `draft/enamel.js` - shared face shading၊ section line နှင့် lift WGSL fragment များကို ထုတ်ပေးပြီး [3D Wordmark](../../../Word3d/i18n/zh/README.md) နှင့် [3D Text](../../../Text3d/i18n/zh/README.md) အတွက် reuse လုပ်ရန် ပံ့ပိုးသည်
- `draft/wgsl.js` - shared shader fragment `ROTATE` နှင့် `BAND` ကို ထုတ်ပေးသည်
- Animation progress၊ radian ကွန်စတန့်များ နှင့် follow function များအတွက် [ease](../../../ease/i18n/zh/README.md) ကို ကြည့်ပါ၊ `../ease/_.js` မှ လိုအပ်ချက်အတိုင်း import လုပ်ပါ
