# லேசான WebGPU இயக்கக் கால அடிப்படைகள்

WebC 3D அசெட்‌களுக்கு இலகுவான WebGPU நடைநேர மூல அம்சங்கள். தூய JS module-கள், வடிவமைப்பும் விளக்கக் காட்சிகளும் இல்லை; கோப்பு வாரி நேரடி import மற்றும் tree-shaking ஆதரவு உள்ளது. கோப்பு அமைப்பு பணியின்படி மூன்று அடுக்குகளாகப் பிரிக்கப்பட்டுள்ளது: மூல அடுக்கு — மைய நடைநேரம், `geo/` — இயல்பியல் மற்றும் பாதைகள், `draft/` — வரைபடம், நிறப் பலகைகள் மற்றும் சேடர் துண்டுகள்.

## மைய நடைநேரம் (மூல அடுக்கு)

- `_.js`: `mount(host, init)` (adapter, device, device loss, async keep-alive, `onLeave` safety net, idempotent unload மேலாண்மை) மற்றும் `observe(host, onState)` (viewport visibility, page hidden, zoom, reduced motion விளைவுகளை ஒருங்கிணைந்து கண்காணிப்பு) export செய்கிறது
- `scope.js`: LIFO resource scope factory, `[own, slot, dispose, guard]` திருப்புகிறது; async init fail rollback, mutable single resource slot replace/release, unload பின் new resource immediate destroy — இவை அனைத்தையும் ஒருங்கிணைந்து handle செய்கிறது
- `loop.js`: drive loop மற்றும் `READY`, `SKIP`, `STOP`, `NEXT` constants export; `requestAnimationFrame`, sleep timer wake, reduced motion pause (`pause_reduced` மூலம் explicitly disable செய்யலாம்), ready state switch — இவை அனைத்தையும் ஒருங்கிணைந்து manage செய்கிறது
- `point.js`: `pointHost`, `pointDoc`, `ndcOf`, `pointNdc` export; `dom/point.js` அடிப்படையில் global pointer events reuse, ஒவ்வொரு frame-லும் single layout read ஆக merge, blur, leave, viewport change reset — இவை அனைத்தையும் ஒருங்கிணைந்து handle செய்கிறது
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (பைட் எண்ணிக்கையை வழங்கினால் உரைப்பீடு மட்டும்; தரவை வழங்கினால் உரைப்பீடு + பதிவேற்றம் இரண்டும்), `frameMake` (bind 0 இல் uniform ஐப் பகிர்வது, ஒருமுறை சமர்ப்பிப்பு), `attachMake`, `textureMake` (பதிவேற்றம் தோல்வியடைந்தால் texture ஐத் தானாக அழிப்பது), `canvasRelease` (WebKit இன் மீட்பைத் தூண்ட டெம்பரரி 2D canvas ஐப் பூஜ்ஜியமாக்குவது), `pixelScale`, `dirtySync`, `canvasSize` மற்றும் `contextInit` ஆகியவற்றை வெளியீடு செய்கிறது
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (பலமுறை மாதிரிப்பீடு ஆழ pipeline), `flatPipeline` (வெளியீடு இல்லாத ஒற்றை மாதிரிப்பீடு தள pipeline) மற்றும் `quadPipeline` (ஒற்றை மாதிரிப்பீடு துகள்/முழுத்திரை முக்கோணப் பட்டை pipeline, ஆபாக் வெளியீட்டிற்கு false ஐ வழங்கி கலப்பை அணைக்க வேண்டும்) ஆகியவற்றை வெளியீடு செய்கிறது
- `solid.js`: single index mesh (single `GPUBuffer` ஆக merge) மற்றும் single uniform block multisample render pass encapsulate; internally `scope.js` மூலம் init rollback மற்றும் idempotent release guarantee, `[draw, stop, drop]` திருப்புகிறது
- `target.js`: தூய 2D canvas-க்கு `flatTarget` பயன்படுத்தப்படுகிறது; ஆழ attachment உரைப்பீடு செய்யப்படுவதில்லை. 3D canvas ஆக இருக்கும்போது மீள்பயன்படுத்தக்கூடிய நிற மற்றும் ஆழ attachments களை நிர்வாகம் செய்கிறது; ஒற்றை மாதிரிப்பீடு நிலையில் நேரடியாக canvas-க்கு எழுதப்படுகிறது, ஆழ attachment மட்டுமே உரைப்பீடு செய்யப்படுகிறது; தள நிலைக்கு மாறும்போது அல்லது அளவு மாற்றமடையும்போது தானாக அகற்றி மறுஉரைப்பீடு செய்யப்படுகிறது; உரைப்பீடு தோல்வியடைந்தால் உருவாக்கப்பட்ட attachments கள் தானாக rollback செய்யப்படுகின்றன
- node off-screen மற்றும் page unload combined listen `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) இல் உள்ள `detach.js` காண்க

## Geometry மற்றும் Paths (`geo/`)

- `geo/strip.js`: degenerate triangle மூலம் triangle strip join, Safari `0xffff` restart index full draw discard issue avoid செய்கிறது
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans`, `extrudeRibs` export; 3D wireframe overlay layer contour stroke மற்றும் extrude line reuse
- `geo/pen.js`: 16×16 hex stroke order path projection மற்றும் adjacent stroke overlap interval computation `writingSpan(from, to)` export செய்கிறது

## Drafting மற்றும் Shader Snippets (`draft/`)

- `draft/_.js` பகிர்வு வரைவு நேரம் `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, பகிர்வு எடுத்துருவாக்க வளைவுகள் (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), திரவ மேற்பரப்பு அலைகள் (`MENISCUS`), அடிப்பிக்சல் சாய்கோடுகள் (`HATCH`), மெல்லிய இடைவெளி வண்ணமயமாக்கல் (`SPACER`), விளிம்புருவாக்கம் (`PEN`), பகுப்பாய்வு வரித்துண்டுகள் (`SEGMENT`), குறுக்கு ஆய அச்சுகள் (`AXES`), பொறியியல் வலையமைப்பு (`GRID`), திரவ நிரப்பல் (`LIQUID_FILL`), தொடர்பு நிழல் (`CONTACT_SHADOW`) மற்றும் ஒட்டும் குறுகிய விளிம்பு மறைவு (`SEAM_FADE`) ஆகியவற்றை ஒருங்கிணைந்து ஏற்றுமதி செய்கிறது
- `draft/stack.js`: pure computation stack press function `stackPress` export; top-to-bottom order `[lower, upper, cap, impact]` net spacing மற்றும் damped contact impact computation, 3D logo மற்றும் text press-fit reuse
- `draft/letter.js`: logo மற்றும் 3D text parameter offsets (`YAW` to `PALETTE`), `paramsMake()`, `wordTheme()`, `themeApply()`, மற்றும் wave, focus, stagger constants — unified export செய்கிறது
- `draft/enamel.js`: shared letter shading, cross-section line மற்றும் lift WGSL snippets export; [3D Logo](../../../Word3d/i18n/zh/README.md) மற்றும் [3D Text](../../../Text3d/i18n/zh/README.md) reuse
- `draft/wgsl.js`: shared shader snippets `ROTATE` மற்றும் `BAND` export செய்கிறது
- இயக்க முன்னேற்றம், அடம் மாறிலிகள் மற்றும் பின்தொடர் சார்புகள் [ease](../../../ease/i18n/zh/README.md)-ல் காணலாம்; `../ease/_.js`-லிருந்து தேவைப்படி இறக்குமதி செய்யவும்
