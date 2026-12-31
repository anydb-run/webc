# မီမြင့် WebGPU runtime primitives

WebC 3D asset များအတွက် လွယ်ကူသော WebGPU runtime primitive များ။ ချောသော JS မော်ဂျူး၊ style မပါ၊ demo မပါ၊ file ချက်ချင်း import လုပ်နိုင်ပြီး tree-shaking ပံ့ပိုးသည်။ ဒိုင်ရက်ထရီကို တာဝန်အလိုက် အလွှာသုံးဖြင့် ခွဲထားသည် - အမြစ်အလွှာ core runtime၊ `geo/` geometry နှင့် path၊ `draft/` drafting၊ palette နှင့် shader fragment များ။

## Core Runtime (အမြစ်အလွှာ)

- `_.js` - `mount(host, init)` (adapter၊ device၊ device lost၊ async keep-alive၊ `onLeave` safety net နှင့် idempotent unmount ကို စီမံခန့်ခွဲ) နှင့် `observe(host, onState)` (viewport visibility၊ page hidden၊ zoom နှင့် reduced motion ကို တစ်ကြွေတည်း monitor) ကို ထုတ်ပေးသည်
- `scope.js` - LIFO resource scope factory ကို ထုတ်ပေးပြီး `[own, slot, dispose, guard]` ကို ပြန်คืนသည်။ async initialization လက်နာကျံပါက rollback၊ single resource slot အစားထိုးလွှတ်ပေးခြင်း၊ unmount ပြီးနောက် အသစ်ရင်းအမြစ် ပြီးသား ပြုစာခြင်းများကို တစ်ကြွေတည်း ကိုင်တွယ်သည်
- `loop.js` - driver loop နှင့် `READY`၊ `SKIP`၊ `STOP`၊ `NEXT` constant များကို ထုတ်ပေးသည်။ `requestAnimationFrame`၊ sleep timer wakeup၊ reduced motion pause (`pause_reduced` မှတစ်ဆင့် explicit ပိတ်နိုင်သည်) နှင့် ready state switch ကို တစ်ကြွေတည်း စီမံခန့်ခွဲသည်
- `point.js` - `pointHost`၊ `pointDoc`၊ `ndcOf` နှင့် `pointNdc` ကို ထုတ်ပေးသည်။ `dom/point.js` မှတစ်ဆင့် global pointer event များကို reuse လုပ်ပြီး၊ frame တစ်ခုလျှင် layout read တစ်ကြိမ် သို့မဟုတ်ချဉ်းကပ်ကာ၊ blur၊ leave နှင့် viewport change reset ကို တစ်ကြွေတည်း ကိုင်တွယ်သည်
- `gpu.js`：`SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（ဘိုက်အရေအတွက်ပို့လျှင် သာသနာခွဲပေးပြီး၊ ဒေတာပို့လျှင် တစ်ပြိုင်နက် upload လုပ်သည်）、`frameMake`（binding 0 ရှိ uniform များ share လုပ်ပြီး တစ်ကြိမ်တည်း submit လုပ်သည်）、`attachMake`、`textureMake`（upload မအောင်မြင်လျှင် texture ကို အလိုအလျောက် destroy လုပ်သည်）、`canvasRelease`（WebKit က အချိန်မီ reclaim လုပ်ရန် ယာယီ 2D canvas ကို သုညပြန်သတ်သည်）、`pixelScale`、`dirtySync`、`canvasSize` နှင့် `contextInit` တို့ကို export လုပ်သည်
- `pipeline.js`：`ADDITIVE`、`solidPipeline`（multiple-sampling depth pipeline）、`flatPipeline`（buffer မရှိသော single-sample flat pipeline）နှင့် `quadPipeline`（single-sample particle/fullscreen triangle-strip pipeline၊ opaque output အတွက် false ပို့လျှင် blending ကို ပိတ်သည်）တို့ကို export လုပ်သည်
- `solid.js` - single index mesh (single `GPUBuffer` သို့ ချိတ်ထည့်) နှင့် single uniform block multisample render pass ကို ပြည့်စုံစေသည်။ အတွင်းတွင် `scope.js` မှတစ်ဆင့် initialization rollback နှင့် idempotent release ကို ဖြည့်သွေ့ပြီး `[draw, stop, drop]` ကို ပြန်คืนသည်
- `target.js`：pure 2D canvas အတွက် `flatTarget` ကို အသုံးပြုပြီး depth attachment မခွဲပေးပါ။ 3D canvas သည် reusable color နှင့် depth attachment များကို စီမံပြီး၊ single-sample အခါတွင် canvas သို့ တိုက်ရိုက် write လုပ်ကာ depth attachment သာ ခွဲပေးသည်။ flat phase သို့ ဝင်သည့်အခါ သို့မဟုတ် size ပြောင်းလဲသည့်အခါ အလိုအလျောက် release လုပ်ပြီး ပြန်လည် create လုပ်သည်။ ခွဲဝေရာ မအောင်မြင်လျှင် တည်ဆောက်ပြီးသော attachment များကို အလိုအလျောက် rollback လုပ်သည်
- Node offscreen နှင့် page unload ပေါင်းစပ် listener `onDetach`၊ `onLeave` အကြောင်း [dom](../../../dom/i18n/zh/README.md) ရှိ `detach.js` ကို ကြည့်ပါ

## Geometry နှင့် Path (`geo/`)

- `geo/strip.js` - degenerate triangle များဖြင့် triangle strip ကို ချိတ်ထည့်၍ Safari သည် `0xffff` restart index တွေ့လျှင် draw pass ချင်း skip လုပ်ရသည် ကဲ့သို့သော ပြဿနာကို ကင်းရှင်းသည်
- `geo/svgPath.js` - `strokePath`၊ `tracePath`၊ `contourSpans` နှင့် `extrudeRibs` ကို ထုတ်ပေးပြီး 3D wireframe overlay layer အတွက် contour stroke နှင့် extrude rib များကို reuse လုပ်ရန် ပံ့ပိုးသည်
- `geo/pen.js` - 16×16 hex grid ပေါ် pen stroke path projection နှင့် ကပ်လျက် stroke overlap span တွက်ချက်မှု `writingSpan(from, to)` ကို ထုတ်ပေးသည်

## Drafting နှင့် Shader Fragment (`draft/`)

- `draft/_.js`：မျှဝေသုံးစွဲသော ပုံဖော်ချိန် `DRAFT_DURATION`၊ `SPACER_RATIO`၊ `ASSEMBLY_TILT`၊ `ASSEMBLY_YAW`၊ `obliqueOffset`၊ `draftTrack`၊ မျှဝေ extrude curve များ（`EXTRUDE_START`၊ `EXTRUDE_END`၊ `EXTRUSION`），အရည်မျက်နှာပြင် လှိုင်းပုံစံ（`MENISCUS`），sub-pixel မျဉ်းများ（`HATCH`），ပါးလွှာ spacer အရောင်ခြယ်မှု（`SPACER`），outline（`PEN`），ခွဲခြမ်းစိတ်ဖြာမှု line segment များ（`SEGMENT`），crosshair axes များ（`AXES`），engineering grid များ（`GRID`），အရည်မျက်နှာပြင် fill（`LIQUID_FILL`），ထိတွေ့ရာရောင်အရိပ်（`CONTACT_SHADOW`）နှင့် နီးကပ်စွာ ဆုံစည်းသော အစွန်းပိတ်မှု（`SEAM_FADE`）တို့ကို တစ်စုတည်း export လုပ်သည်
- `draft/stack.js` - pure calculation stack press function `stackPress` ကို ထုတ်ပေးပြီး top-to-bottom sequence အလိုက် `[lower, upper, cap, impact]` net gap နှင့် damped contact impact ကို တွက်ချက်သည်။ 3D badge နှင့် text press-fit အတွက် reuse လုပ်ရန် ပံ့ပိုးသည်
- `draft/letter.js` - wordmark နှင့် 3D text parameter offset (`YAW` မှ `PALETTE` တိုင်)၊ `paramsMake()`၊ `wordTheme()` နှင့် `themeApply()`၊ ထို့အပြင် wave၊ focus နှင့် stagger constant များကို တစ်ကြွေတည်း စီမံသည်
- `draft/enamel.js` - shared face shading၊ section line နှင့် lift WGSL fragment များကို ထုတ်ပေးပြီး [3D Wordmark](../../../Word3d/i18n/zh/README.md) နှင့် [3D Text](../../../Text3d/i18n/zh/README.md) အတွက် reuse လုပ်ရန် ပံ့ပိုးသည်
- `draft/wgsl.js` - shared shader fragment `ROTATE` နှင့် `BAND` ကို ထုတ်ပေးသည်
- Animation progress၊ radian ကွန်စတန့်များ နှင့် follow function များအတွက် [ease](../../../ease/i18n/zh/README.md) ကို ကြည့်ပါ၊ `../ease/_.js` မှ လိုအပ်ချက်အတိုင်း import လုပ်ပါ
