# მსუბუქი WebGPU რუნტაიმის პრიმიტივები

WebC 3D აქტივებისთვის მსუბუქი WebGPU რუნტის პრიმიტივები. მთლიანად JS მოდულები, სტილისა და დემოების გარეშე, მხარს უჭერს ფაილის მიხედვით პირდაპირ იმპორტსა და tree-shaking ოპტიმიზაციას. დირექტორია პასუხისმგებლობის მიხედვით სამ საფენად იყოფა: ფესვის საფენის კოერულ რუნტა, `geo/` გეომეტრია და გზები, `draft/` დიზაინი, პალიტრები და shader fragment-ები.

## კოერულ რუნტა (ფესვის საფენი)

- `_.js`: ექსპორტირებს `mount(host, init)` (მართავს ადაპტერს, მოწყობილობას, მოწყობილობის დაკარგვას, აზინქრონულ ცოცხლად მართვას, `onLeave` უსაფრთხო ქსელს და იდემპოტურ განთავისებას) და `observe(host, onState)` (ერთიან მონიტორინგს viewports ხილვაობას, გვერდის დამალვას, მასშტაბირებას და შემცირებული მოძრაობის ეფექტებს)
- `scope.js`: ექსპორტირებს LIFO რესურსული სკოპის ფაბრიკას, რომელიც ბრუნავს `[own, slot, dispose, guard]` და ერთიანად მართავს აზინქრონული ინიციალიზაციის ჩარტყნის rollback-ს, ცვლადი ერთეული რესურსული სლოტის ჩანაცვლებასა და განთავისებას, ასევე განთავისების შემდეგ ახალი რესურსის მყისიერ გაქმანებას
- `loop.js`: ექსპორტირებს drive loop-ს და `READY`, `SKIP`, `STOP`, `NEXT` მუდმივებს, ერთიანად მართავს `requestAnimationFrame`-ს, ძილის ტაიმერის გამოღვიძებას, შემცირებული მოძრაობის პაუზას (რომელიც `pause_reduced`-ით მკაცრად გამორთავს) და ready-სტატუსის გადართვას
- `point.js`: ექსპორტირებს `pointHost`, `pointDoc`, `ndcOf` და `pointNdc`-ს, `dom/point.js`-ზე დაყრდნობით გლობალურ pointer event-ებს იყენებს, ყოველ frame-ში ერთი layout read-ად აკრეფს და ერთიანად მართავს focus დაკარგვას, გასვლასა და viewport ცვლილებების reset-ს
- `gpu.js`: ექსპორტირებულია `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (ბაიტების გადაცემისას მხოლოდ გამოყოფა; მონაცემთა გადაცემისას ერთდროული გამოყოფა და ატვირთვა), `frameMake` (ზიერებადი uniform, დაკავშირებული ბინდინგი 0-ზე, და ერთმაგი წარდგენა), `attachMake`, `textureMake` (ატვირთვის წარუმატებლობისას ტექსტურის ავტომატური განადგურება), `canvasRelease` (გარდამავალი 2D კანვასის ნულებად გარდაქმნა WebKit-ის სწრაფი გამოყოფის სტიმულირებისთვის), `pixelScale`, `dirtySync`, `canvasSize` და `contextInit`
- `pipeline.js`: ექსპორტირებულია `ADDITIVE`, `solidPipeline` (მრავალნიშნული სიღრმის pipeline), `flatPipeline` (ბუფერის გარეშე ერთნიშნული სიბრტყის pipeline) და `quadPipeline` (ერთნიშნული ნაწილაკების/სრულეკრანის სამკუთხაჯვარის pipeline; ოპაქური გამომავლისთვის false-ის გადაცემით შენერთების გამორთვა)
- `solid.js`: ერთი index-ის mesh-ს (ერთი `GPUBuffer`-ად გაერთიანებულს) და ერთი uniform ბლოკის multi-sample rendering channel-ს იჩუქებს, `scope.js`-ით ინიციალიზაციის rollback-სა და იდემპოტურ განთავისებას უზრუნველყოფს, ბრუნავს `[draw, stop, drop]`
- `target.js`: სუფთა 2D კანვასი `flatTarget`-ით, სიღრმის attachment-ის გამოყოფის გარეშე. 3D კანვასი მართავს ხელახლა გამოყენებად coloring-ის და depth-ის attachment-ებს; ერთნიშნულ შემთხვევაში კანვასზე პირდაპირ ჩაწერა, მხოლოდ depth attachment-ის გამოყოფა; სიბრტყის ეტაპზე ან ზომის ცვლილებისას ავტომატური გათავისება და გადაქმნა; გამოყოფის წარუმატებლობისას უკუქცევა უკვე შექმნილი attachment-ების
- Node detach და page unload-ის კომბინირებული მონიტორინგი, `onDetach`, `onLeave` — იხილეთ [dom](../../../dom/i18n/zh/README.md)-ის `detach.js`

## გეომეტრია და გზები (`geo/`)

- `geo/strip.js`: დეგენერირებული სამკუთხედებით triangle strip-ის აწყობას, Safari-ში `0xffff` index restart-ის შემთხვევაში მთლიანი draw-ის დაკარგვის თავიდან იგარჩევს
- `geo/svgPath.js`: ექსპორტირებს `strokePath`, `tracePath`, `contourSpans` და `extrudeRibs`-ს, 3D wireframe overlay-ს contour stroke-ისა და extrusion lines-ის გამოსაზოგად
- `geo/pen.js`: 16×16 hex-ის pen stroke path-ის projection-ს და adiacent stroke overlap intervals-ის გამოთვლას `writingSpan(from, to)`-ს ექსპორტირებს

## დიზაინი და shader fragment-ები (`draft/`)

- `draft/_.js`: ერთიანად ექსპორტირებს საერთო ხატვის ხანგრძლივობას `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, საერთო ამოზიდვის მრუდებს (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), სითხის ზედაპირის ტალღებს (`MENISCUS`), სუბპიქსელურ დახრილ ხაზებს (`HATCH`), თხელი შუალედური ფენის შეღებვას (`SPACER`), შტრიხს (`PEN`), ანალიზის სეგმენტებს (`SEGMENT`), ჯვარედინ კოორდინატთა ღერძებს (`AXES`), საინჟინრო ბადეს (`GRID`), სითხის ზედაპირის შევსებას (`LIQUID_FILL`), კონტაქტის ჩრდილს (`CONTACT_SHADOW`) და მჭიდროდ მიბჯენილი ვიწრო ნაკერის ჩაქრობას (`SEAM_FADE`)
- `draft/stack.js`: pure computation stack press function-ს `stackPress`-ს ექსპორტირებს, upper-to-lower order-ით net spacing `[lower, upper, cap, impact]` და damped contact impact-ის გამოთვლას, 3D badge და text press-ის გამოსაზოგად
- `draft/letter.js`: lettering და 3D text-ის parameter offset-ს (`YAW`-დან `PALETTE`-მდე) ერთიან ექსპორტს, `paramsMake()`, `wordTheme()` და `themeApply()`-ს, ასევე wave, focus და staggered-ის მუდმივებს
- `draft/enamel.js`: shared lettering shading, cross-section lines და elevation WGSL fragment-ებს ექსპორტირებს, [3D lettering](../../../Word3d/i18n/zh/README.md) და [3D text](../../../Text3d/i18n/zh/README.md) გამოსაზოგად
- `draft/wgsl.js`: shared shader fragment-ებს `ROTATE` და `BAND`-ს ექსპორტირებს
- ანიმაციის პროგრესი, რადიანის მუდმივები და დაჰყვრის ფუნქციები [ease](../../../ease/i18n/zh/README.md)-ში; `../ease/_.js`-დან საჭიროებისამებრ იმპორტი
