# მსუბუქი WebGPU რუნტაიმის პრიმიტივები

WebC 3D აქტივებისთვის მსუბუქი WebGPU რუნტის პრიმიტივები. მთლიანად JS მოდულები, სტილისა და დემოების გარეშე, მხარს უჭერს ფაილის მიხედვით პირდაპირ იმპორტსა და tree-shaking ოპტიმიზაციას. დირექტორია პასუხისმგებლობის მიხედვით სამ საფენად იყოფა: ფესვის საფენის კოერულ რუნტა, `geo/` გეომეტრია და გზები, `draft/` დიზაინი, პალიტრები და shader fragment-ები.

## კოერულ რუნტა (ფესვის საფენი)

- `_.js`: ექსპორტირებს `mount(host, init)` (მართავს ადაპტერს, მოწყობილობას, მოწყობილობის დაკარგვას, აზინქრონულ ცოცხლად მართვას, `onLeave` უსაფრთხო ქსელს და იდემპოტურ განთავისებას) და `observe(host, onState)` (ერთიან მონიტორინგს viewports ხილვაობას, გვერდის დამალვას, მასშტაბირებას და შემცირებული მოძრაობის ეფექტებს)
- `scope.js`: ექსპორტირებს LIFO რესურსული სკოპის ფაბრიკას, რომელიც ბრუნავს `[own, slot, dispose, guard]` და ერთიანად მართავს აზინქრონული ინიციალიზაციის ჩარტყნის rollback-ს, ცვლადი ერთეული რესურსული სლოტის ჩანაცვლებასა და განთავისებას, ასევე განთავისების შემდეგ ახალი რესურსის მყისიერ გაქმანებას
- `loop.js`: ექსპორტირებს drive loop-ს და `READY`, `SKIP`, `STOP`, `NEXT` მუდმივებს, ერთიანად მართავს `requestAnimationFrame`-ს, ძილის ტაიმერის გამოღვიძებას, შემცირებული მოძრაობის პაუზას (რომელიც `pause_reduced`-ით მკაცრად გამორთავს) და ready-სტატუსის გადართვას
- `point.js`: ექსპორტირებს `pointHost`, `pointDoc`, `ndcOf` და `pointNdc`-ს, `dom/point.js`-ზე დაყრდნობით გლობალურ pointer event-ებს იყენებს, ყოველ frame-ში ერთი layout read-ად აკრეფს და ერთიანად მართავს focus დაკარგვას, გასვლასა და viewport ცვლილებების reset-ს
- `gpu.js`: ექსპორტირებს `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (upload ჩარტყნისას ტექსტურის ავტომატურ განაქმანებას), `canvasRelease` (პროვიზორული 2D canvas-ს ნულში აქცევს, რომ WebKit-მა კარიკად გათავისება მოხდეს), `pixelScale`, `dirtySync`, `canvasSize` და `contextInit`-ს
- `pipeline.js`: ექსპორტად `ADDITIVE`, `solidPipeline` (მრავალნიმუშიანი სიღრმის პაიპლაინი), `flatPipeline` (უბუფერო ერთნიმუშიანი სწორფლაკური პაიპლაინი) და `quadPipeline` (ერთნიმუშიანი ნაწილაკების/სრული ეკრანის სამკუთხედების ლენტი პაიპლაინი)
- `solid.js`: ერთი index-ის mesh-ს (ერთი `GPUBuffer`-ად გაერთიანებულს) და ერთი uniform ბლოკის multi-sample rendering channel-ს იჩუქებს, `scope.js`-ით ინიციალიზაციის rollback-სა და იდემპოტურ განთავისებას უზრუნველყოფს, ბრუნავს `[draw, stop, drop]`
- `target.js`: multi-sample color/depth attachment-ის კორმანდვადი მართვას, plane-ში შესვლისას ან ზომის ცვლილებისას ავტომატურ განთავისებასა და მისამაგებს, განაწილების ჩარტყნისას უკვე აგებულ attachment-ის ავტომატურ rollback-ს
- Node detach და page unload-ის კომბინირებული მონიტორინგი, `onDetach`, `onLeave` — იხილეთ [dom](../../../dom/i18n/zh/README.md)-ის `detach.js`

## გეომეტრია და გზები (`geo/`)

- `geo/strip.js`: დეგენერირებული სამკუთხედებით triangle strip-ის აწყობას, Safari-ში `0xffff` index restart-ის შემთხვევაში მთლიანი draw-ის დაკარგვის თავიდან იგარჩევს
- `geo/svgPath.js`: ექსპორტირებს `strokePath`, `tracePath`, `contourSpans` და `extrudeRibs`-ს, 3D wireframe overlay-ს contour stroke-ისა და extrusion lines-ის გამოსაზოგად
- `geo/pen.js`: 16×16 hex-ის pen stroke path-ის projection-ს და adiacent stroke overlap intervals-ის გამოთვლას `writingSpan(from, to)`-ს ექსპორტირებს

## დიზაინი და shader fragment-ები (`draft/`)

- `draft/_.js`: ერთიან ექსპორტს shared drafting duration-ს `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`-ს, shared extrusion curve-ს (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniscus ripples-ს (`MENISCUS`), sub-pixel oblique lines-ს (`HATCH`), thin spacer shading-ს (`SPACER`), stroke outline-ს (`PEN`), analysis segments-ს (`SEGMENT`), cross coordinate axes-ს (`AXES`), engineering grid-ს (`GRID`), liquid fill-ს (`LIQUID_FILL`), contact shadow-ს (`CONTACT_SHADOW`) და fitting narrow edge fade-ს (`SEAM_FADE`)
- `draft/stack.js`: pure computation stack press function-ს `stackPress`-ს ექსპორტირებს, upper-to-lower order-ით net spacing `[lower, upper, cap, impact]` და damped contact impact-ის გამოთვლას, 3D badge და text press-ის გამოსაზოგად
- `draft/letter.js`: lettering და 3D text-ის parameter offset-ს (`YAW`-დან `PALETTE`-მდე) ერთიან ექსპორტს, `paramsMake()`, `wordTheme()` და `themeApply()`-ს, ასევე wave, focus და staggered-ის მუდმივებს
- `draft/enamel.js`: shared lettering shading, cross-section lines და elevation WGSL fragment-ებს ექსპორტირებს, [3D lettering](../../../Word3d/i18n/zh/README.md) და [3D text](../../../Text3d/i18n/zh/README.md) გამოსაზოგად
- `draft/wgsl.js`: shared shader fragment-ებს `ROTATE` და `BAND`-ს ექსპორტირებს
- ანიმაციის პროგრესი, რადიანის მუდმივები და დაჰყვრის ფუნქციები [ease](../../../ease/i18n/zh/README.md)-ში; `../ease/_.js`-დან საჭიროებისამებრ იმპორტი
