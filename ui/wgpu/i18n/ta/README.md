# லேசான WebGPU இயக்கக் கால அடிப்படைகள்

WebC 3D அசெட்‌களுக்கு இலகுவான WebGPU நடைநேர மூல அம்சங்கள். தூய JS module-கள், வடிவமைப்பும் விளக்கக் காட்சிகளும் இல்லை; கோப்பு வாரி நேரடி import மற்றும் tree-shaking ஆதரவு உள்ளது. கோப்பு அமைப்பு பணியின்படி மூன்று அடுக்குகளாகப் பிரிக்கப்பட்டுள்ளது: மூல அடுக்கு — மைய நடைநேரம், `geo/` — இயல்பியல் மற்றும் பாதைகள், `draft/` — வரைபடம், நிறப் பலகைகள் மற்றும் சேடர் துண்டுகள்.

## மைய நடைநேரம் (மூல அடுக்கு)

- `_.js`: `mount(host, init)` (adapter, device, device loss, async keep-alive, `onLeave` safety net, idempotent unload மேலாண்மை) மற்றும் `observe(host, onState)` (viewport visibility, page hidden, zoom, reduced motion விளைவுகளை ஒருங்கிணைந்து கண்காணிப்பு) export செய்கிறது
- `scope.js`: LIFO resource scope factory, `[own, slot, dispose, guard]` திருப்புகிறது; async init fail rollback, mutable single resource slot replace/release, unload பின் new resource immediate destroy — இவை அனைத்தையும் ஒருங்கிணைந்து handle செய்கிறது
- `loop.js`: drive loop மற்றும் `READY`, `SKIP`, `STOP`, `NEXT` constants export; `requestAnimationFrame`, sleep timer wake, reduced motion pause (`pause_reduced` மூலம் explicitly disable செய்யலாம்), ready state switch — இவை அனைத்தையும் ஒருங்கிணைந்து manage செய்கிறது
- `point.js`: `pointHost`, `pointDoc`, `ndcOf`, `pointNdc` export; `dom/point.js` அடிப்படையில் global pointer events reuse, ஒவ்வொரு frame-லும் single layout read ஆக merge, blur, leave, viewport change reset — இவை அனைத்தையும் ஒருங்கிணைந்து handle செய்கிறது
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (upload fail texture auto destroy), `canvasRelease` (temporary 2D canvas zero to prompt WebKit timely GC), `pixelScale`, `dirtySync`, `canvasSize`, `contextInit` export செய்கிறது
- `pipeline.js`-ல் `ADDITIVE`, `solidPipeline` (பன்ம மாதிரி ஆழ் ஊற்று), `flatPipeline` (குவித இல்லா ஒற்றை மாதிரி தள ஊற்று) மற்றும் `quadPipeline` (ஒற்றை மாதிரி துகள்/முழுத் திரை முக்கோண தொடர் ஊற்று) ஆகியவை ஏற்றுமதி
- `solid.js`: single index mesh (single `GPUBuffer` ஆக merge) மற்றும் single uniform block multisample render pass encapsulate; internally `scope.js` மூலம் init rollback மற்றும் idempotent release guarantee, `[draw, stop, drop]` திருப்புகிறது
- `target.js`: reusable multisample color/depth attachments manage; flat stage enter அல்லது size change ஆகியவற்றில் auto release/rebuild, allocation fail ஆகியவற்றில் auto rollback established attachments
- node off-screen மற்றும் page unload combined listen `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) இல் உள்ள `detach.js` காண்க

## Geometry மற்றும் Paths (`geo/`)

- `geo/strip.js`: degenerate triangle மூலம் triangle strip join, Safari `0xffff` restart index full draw discard issue avoid செய்கிறது
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans`, `extrudeRibs` export; 3D wireframe overlay layer contour stroke மற்றும் extrude line reuse
- `geo/pen.js`: 16×16 hex stroke order path projection மற்றும் adjacent stroke overlap interval computation `writingSpan(from, to)` export செய்கிறது

## Drafting மற்றும் Shader Snippets (`draft/`)

- `draft/_.js`: shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniscus ripple (`MENISCUS`), sub-pixel hatch (`HATCH`), thin spacer shading (`SPACER`), stroke (`PEN`), analysis segment (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`), fit narrow seam fade (`SEAM_FADE`) — unified export செய்கிறது
- `draft/stack.js`: pure computation stack press function `stackPress` export; top-to-bottom order `[lower, upper, cap, impact]` net spacing மற்றும் damped contact impact computation, 3D logo மற்றும் text press-fit reuse
- `draft/letter.js`: logo மற்றும் 3D text parameter offsets (`YAW` to `PALETTE`), `paramsMake()`, `wordTheme()`, `themeApply()`, மற்றும் wave, focus, stagger constants — unified export செய்கிறது
- `draft/enamel.js`: shared letter shading, cross-section line மற்றும் lift WGSL snippets export; [3D Logo](../../../Word3d/i18n/zh/README.md) மற்றும் [3D Text](../../../Text3d/i18n/zh/README.md) reuse
- `draft/wgsl.js`: shared shader snippets `ROTATE` மற்றும் `BAND` export செய்கிறது
- இயக்க முன்னேற்றம், அடம் மாறிலிகள் மற்றும் பின்தொடர் சார்புகள் [ease](../../../ease/i18n/zh/README.md)-ல் காணலாம்; `../ease/_.js`-லிருந்து தேவைப்படி இறக்குமதி செய்யவும்
