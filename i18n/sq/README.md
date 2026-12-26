# webc

Sistem minimalistik i komponentëve funksionalë për Web pa framework dhe zinxhir mjetesh ndërtimi.

Çdo komponent ruhet në një direktori të veçantë me kod burimor, stile, terma në shumë gjuhë dhe hyrje për parashikim; faza e ndërtimit mbështet prodhimin e artikujve ESM origjinale me zero varësi npm, të cilët mund të shkarkohen dhe modifikohen drejtpërdrejt ose të importohen online me `import` përmes URL-së.

Bazuar në [oxc-parser](https://www.npmjs.com/package/oxc-parser), rishkruan thirrjet `$i18n` gjatë kompilimit: në zhvillim merret fjala sipas emrit të çelësit, në botim sipas indezit të sipërfaqës, ndërsa ndërrimi i gjuhës përditëson tekstin e ndërfaces në vend pa u kërkuar rikarkim i faqes.

Gjatë fazës së zhvillimit, termat ngarkohen sipas kërkesës për çdo komponent dhe mbështeten përditësimet e nxehta; paketat e publikuara veçmas dhe demonstrimet e komponentëve ngarkojnë me ngadalësim sipas kërkesës paketat gjuhësore përkatëse; teksti kryesor i të gjithë sitit bashkohet sipas gjuhës në skedarë me hash përmbajtjeje, të cilët mund të ngarkohen në depozitë objektish ose të shkruhen në një direktori lokale.

## Udhëzuesi i zhvillimit

- [Procesi i zhvillimit të komponentëve](./dev.md): arkitekturë ripërdorimi me katër shtresa, krijim me skafandër, shkrim logjike dhe procesi i pranimit
- [Stilet dhe standardi i dizajnit pa vija ndarjeje](./styl.md): sistemi bazë `Lg`/`Bg`/`Btn`, parandalimi i konflikteve të emrave të klasave dhe standardi i xhamit të lëngshëm
- [Udhëzuesi për shkrim dhe debugim të demonstrimeve](./demo.md): parashikim pa backend, shumë gjuhë sipas kërkesës, përditësime të nxehta dhe listë kontrolli për pranimin në shfletues
- [Standardi i shumë gjuhëve dhe dokumentimit gjatë kompilimit](./i18n.md): formati i termave, makroja `$i18n`, rifreskimi reaktiv nga burimet dinamike të të dhënave dhe përkthimi

## Instalimi

Instalo mjetin e linjës së komandave në mënyrë globale (duhet të installoni më parë [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Gjatë zhvillimit të kodit burimor të këtij depoziti, pas instalimit të varësive mund t'i ekzekutoni shpejt përmes skriptit:

```sh
bun i
bun dev
bun test
```

## Përdorimi

Krijoni një komponent, niseni parashikimin e faqes së prezantimit, ndërtoni në dy hapa një paketë të pavarur komponenti dhe shkarkojeni në projektin konsumues:

```sh
# Krijoni skafandrin për një komponent të ri
webc new Alert

# Niseni parashikimin e faqes që prezanton të gjithë komponentët (qasja në shfletues: http://127.0.0.1:3000)
webc dev

# Niseni debugimin e izoluar të një komponenti të vetëm (qasja në shfletues: http://127.0.0.1:3000)
webc dev Copy

# Ndërtoni dhe parashikoni lokalisht një faqe statike të pavarur (HTML + Islands + paketë gjuhësore me ngarkim të ngadalësuar për demonstrimin)
webc site --preview

# Hapi i parë: Ndërtoni në dist/dl komponentë të lexueshëm, me zero varësi npm dhe të shkarkueshëm
webc dl

# Hapi i dytë: Ndërtoni nga dist/dl në dist/pub një paketë me dy shtresa, referencë online përmes URL dhe publikim në npm
webc pub

# Shkarkon komponentet dhe varësitë e tyre nga CDN ose një direktor lokal te ext/webc, pa shkarkime npm (pa ndryshuar package.json)
webc add Copy Toast
```

Mund të importohet gjithashtu drejtpërdrejt në shfletues ose në kodin frontend përmes një URL online, produkti i ndërtuar në hapin e dytë (përbërësit me vetëm stila importohen vetëm për efektet anësore):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktura e paketave

- [@webc.site/3d](../../pkg/3d/): Kompresor i shader-ëve WGSL, ngarkues Rspack dhe mjet benchmark për verifikimin WebGPU, shihni [dokumentacionin e mjeteve 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): mjet i linjës së komandave që integron skafandrin, debugimin, përkthimin, ndërtimin në dy hapa, shkarkimin me zero npm dhe procesin e paketimit të faqes statike
- [@webc.site/compile](../../pkg/compile/): kompilues i pemës sintaksore abstrakte për `$i18n`, skaner i varësive të importuara dhe verifikues i kompilimit të paketeve gjuhësore `.nt`
- [@webc.site/pugc](../../pkg/pugc/)：Kompiluesi i shablloneve Pug, gjeneron funksione renderimi HTML të serverit dhe module DOM incremental të shfletuesit
- [@webc.site/rsbuild](../../pkg/rsbuild/): shtojcë [Rsbuild](https://rsbuild.dev/) që integron verifikimin e Stylus, gjeneratorin e kodit të përbashkët dhe shndërrimin e kompilimit `$i18n`
- [@webc.site/site](../../pkg/site/): Motor i paketimeve për faqe statike dhe demonstrime bazuar në Pug dhe Markdown, shih [Ndërfacen e ndërtimit të faqes](../../pkg/site/i18n/zh/README.md)

## Direktoria e komponentëve

- `ui/<emri_i_modulit>/`: të gjithë modulat e nivelit të parë, të cilët mund të referohen dhe shkarkohen veçmas, vendosen në mënyrë të sheshtë nën [ui/](../../ui/):
  - Mjete të pastëra JS (emërtim me hark të vogël, si [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) etj.): përmbajnë vetëm `_.js` dhe `i18n/<gjuha>/README.md` (modulet që kërkojnë provim interaktiv si `dom` mund të përmbajnë edhe `demo/`), pa `_.styl`
  - Përbërësit bazë me stila (klasa `style`, emërtim PascalCase): përmbajnë vetëm `_.styl` dhe një pikë hyrjeje `_.js` me efekte anësore, pa asnjë eksport JS (importon stilat e veta dhe stilat bazë të varësive), referohen drejtpërdrejt me `import 'https://.../Load.js'`
  - Përbërësit e ndërveprimit dhe të renditjes (klasa `ui`, emërtim PascalCase): përmbajnë `_.js`, `_.styl`, `i18n/<gjuha>/README.md` dhe `demo/`, eksportojnë një ndërfaqe funksionesh të pastra për montim
  - `i18n/<gjuhë>/_.nt`: terma me çelës-vlerë të renditur në një shtresë të vetme, që mbështesin interpolimin e shablloneve [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: hyrje e pavarur për parashikim dhe terma të posaçëm për demonstrimin në `demo/i18n/<gjuhë>/_.nt`; gjatë ndërtimit të paketeve të komponentëve `dl`/`pub` dhe të paketeve gjuhësore të faqes kryesore, izolohen automatikisht dhe nuk përfshihen në faqen e parë
- `site/`: shtresa e montimit të faqes së prezantimit të komponentëve, shihni [site/](../../site/); bazohet në [site.nt](../../site/site.nt) dhe në shabllonet Pug për të montuar skeletin e të gjithë sitit dhe ishujt interaktivë

## Komponentët e integruar

### Stilet bazë

- [Badge](../../ui/Badge/): etiketë me xham të lëngshëm
- [Bg](../../ui/Bg/): sfond i pandërprerë me pëlhurë mëndafshi dhe dritë të butë
- [Btn](../../ui/Btn/): sistem i unifikuar butonash me xham të lëngshëm
- Stilet e rrjetës së dokumenteve me dy ose tre kolona
- [Hero](../../ui/Hero/): Stil i paraqitjes adaptive për ekranin e parë të faqes kryesore
- [Lg](../../ui/Lg/): materiale bazë dhe shenja dizajni me xham të lëngshëm
- [Load](../../ui/Load/): animacion rrethor ngarkimi vetëm me CSS dhe kontejner placeholder

### Komponentë interaktivë

- [Bar](../../ui/Bar/) shiriti i përparimit të ngarkimit në krye me shfaqje të vonuar
- [Back](../../ui/Back/): buton rrumbullak për kthim me xham të turbullt
- [Box](../../ui/Box/): kuti modale pop-up (mbështet maskën, butonin e mbylljes dhe mbylljen me Esc)
- [BoxMd](../../ui/BoxMd/) shfaq dokumente Markdown me shumë gjuhë në një dritare modale
- [Auth](../../ui/Auth/) menaxhon sesionet e shumë llogarive, integron lidhjen me email, telefon, hyrje nga e treta, regjistrim dhe rivendosje fjalëkalimi sipas nevojës
- [Captcha](../../ui/Captcha/) Përmes thirrjeve të kthimit, integroni Captcha-n me zgjedhje me klikim; mbështet nguljen, dritaren pop-up dhe demonstrimin jashtë lidhjes
- [Captcha.api](../../ui/Captcha.api/) Përmes HTTP-së binare, integroni Captcha-n; përfshin shembullin e serverit me Bun
- [Card](../../ui/Card/): karta dhe lista me xham të turbullt pa vija ndarjeje
- Kontejner për ndërprerjen midis tab-it të linjës së komandave dhe atij të burimit të instalimit
- Komponenti i butonit me ikonë për kopjim me një klikim (me njoftim me flluskë dhe rikthim automatik)
- [Http404](../../ui/Http404/) ofron faqe 404 interaktive me lidhje kthyese
- Butoni për ndërprerjen e gjuhëve dhe dritarja e zgjedhjes me rrëshqitje virtuale
- Fusha e hyrjes me efekt xhami të lëngshëm dhe etiketë lundruese (mbështet RTL-në dhe gjendjen e gabimit)
- [InputCode](../../ui/InputCode/) dërgon kodin e verifikimit dhe menaxhon numërimin zbritues të ripërsëritjes sipas llogarisë
- [InputPassword](../../ui/InputPassword/) kutia e hyrjes së fjalëkalimit me ndërrim shfaqje/fshihje
- Meniu anësor me xham të turbullt për navigim
- Shiriti i navigimit transparent, lundrues dhe i ngjitur sipër
- Shiriti i sipërm i navigimit reaktiv dhe meniu e tërheqshëm për pajisjet celulare
- [LinkMenu](../../ui/LinkMenu/) Menu lidhjesh të jashtme në shtizën e sipërme, mbështet ikonat e platformave dhe aksesin direkt me një lidhje
- Komponent i lehtë me efekt xhami për njoftime lundruese me flluskë
- Kontejner i lehtë me shirit rrëshqitjeje virtual mbi shtresë
- Komponent global për kërkim në panelin e komandave (mbështet ndërprerjen e gjuhës pa rifreskim)
- [DropMenu](../../ui/DropMenu/) zgjat veprimet me buton trekëndori, mbështet navigim me tastierë dhe enë rrëshqitëse
- [DropChoice](../../ui/DropChoice/) menu dropdown me zgjedhje të vetme, me shigjetë majtas që tregon opsionin aktual
- [DropGrid](../../ui/DropGrid/) zgjat menu ikona me rregullim automatik me buton trekëndori
- [DropBar](../../ui/DropBar/) grumbullon butonet e ikonave që nuk ngjiten në menu sipas gjerësisë së rreshtit
- Zgjedhësi lundrues me efekt xhami të lëngshëm (mbështet rifreskimin dinamik të opsioneve)
- Panel i tërheqshëm me xham të turbullt, që shfaqet nga e majta ose e djathta
- Komponent për ndërprerjen e tab-ëve (mbështet këndet e thelluara pa ndërprerje, përditësimin e tab-ëve dhe ruajtjen e gjendjes)
- [TagFilter](../../ui/TagFilter/) filtron kartat e vijës kohore sipas etiketës
- Shiriti anësor i kronologjisë së blogut me grupim sipas viteve dhe versioni i tërheqshëm për celularë
- Shirit i lehtë dhe i stivuar për njoftime (mbështet gjendjen normale dhe atë të gabimit)
- Panel lundrues i përmbajtjes që rrëshqet bashkë me tekstin dhe thekson pikat përkatëse

### Formatimi i përmbajtjes

- Kontejner me sfond të ndritshëm për paraqitjen e kodit dhe buton për kopjim me një klikim
- Titull i qendërzuar me gradient metalik
- Komponent i lehtë dhe i sigurt për renderimin e Markdown-it (me buton kopjimi për blloqet e kodit të hidratuara)
- Titull i vogël i ndarjes me unazë blu

### Asete 3D

- [Logo3d](../../ui/Logo3d/): Logo 3D e faqes kryesore të uebsajtit, mbështet prerje të pjerrët në hyrje, efekt rebound në hover dhe riprodhim me klikim
- [Stage3d](../../ui/Stage3d/): Kontejner për ndërrim midis kanavacës 3D dhe imazhit statik rezervë
- [Text3d](../../ui/Text3d/): Rendering i tekstit 3D shumëgjuhësh
- [TextReveal](../../ui/TextReveal/): Animacion shfaqjeje shkronjë pas shkronje dhe fjalë pas fjale
- [Word3d](../../ui/Word3d/): Logotip tekstual 3D i sinkronizuar me ikonën

### Vegla vetëm me JS

- [$i18n](../../ui/$i18n/) ngarkon paketat e gjuhëve, ndërron gjuhën dhe abonohet ndaj ndryshimeve të termave, shih [Kohëzbatimi me shumë gjuhë](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) përdor përsëri nyjet, ngjarjet dhe funksionet e shkarkimit
- [ease](../../ui/ease/): Progresi i animacionit, interpolimi dhe funksionet easing
- Përcaktimi i gjendjes së hyrjes nga tastiera dhe aktivizimi për aksesibilitet
- Ngarkim i vonuar me Intersection Observer për demonstrime ose module me kosto të lartë
- Bllokimi i lidhjeve brenda të njëjtit domen dhe shënimimi i lidhjeve të jashtme me `_blank`
- Analizues Markdown me makinë gjendjesh pa shprehje të rregullta dhe filtrues sigurie
- Kompilues TeX në MathML pa shprehje të rregullta, që ngarkohet sipas nevojës
- [net](../../ui/net/): cokon parapikun e API-së së faqes, funksionin e transportit dhe kthimin e gabimeve HTTP
- Monitorim i klikimeve jashtë elementit
- [router](../../ui/router/) menaxhon rrugëzimin në klient, ngarkimin e faqeve dhe ndërrimin e pamjeve
- Kontejner minimal për vlera reaktive dhe abonime të derivuara
- Fshehje gjatë rrëshqitjes poshtë dhe shfaqje gjatë rrëshqitjes lart
- Monitorim i pozicionit të titujve të dokumentit gjatë rrëshqitjes
- Leksim dhe shkrim i çelës-vlerave me ruajtje vendore
- [textFit](../../ui/textFit/): Matje me kanavacë jashtë ekranit dhe përshtatje e madhësisë së fontit me programim dinamik
- [textSegment](../../ui/textSegment/): Ndarje e tekstit sipas fjalëve dhe grafemave
- [wgpu](../../ui/wgpu/): Primitiva të lehta runtime WebGPU dhe fragmente shader-ësh të përbashkët

## Testimi dhe vërtetimi

Ekzekutimi i `bun test` në direktorin rrënjë të depozitës vrapon të gjithë testet, që mbulojnë:

- `$i18n` me rishkrim në kohën e kompozimit, skanimin e varësive, izolimin e kufijve të hyrjeve në `demo/` dhe vërtetimin e `.nt`
- Ekzekutimi i komponentëve pa kokë, analizuesit Markdown/MathML pa shprehje të rregullta dhe ndërprerja në kohë reale e gjuhëve
- Ndërtimi i shpërndarjes në dy hapa (`dl` -> `pub` -> `add`), rrjedha e CLI-së dhe ndërtimi i një siti të pavarur statik për paraqitje

## Konfigurimi i përkthimit

Kur ekzekutoni `webc tran` ose kaloni `--tran` në komandën e ndërtimit, përkthehen hyrjet `.nt` dhe dokumentet me anë të [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Shembull i [i18n.nt](../../i18n.nt) në direktorin rrënjë të depozitës:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Maskë për direktorinë që do të skanohet për përkthim
- `from`: Kodi i gjuhës burim
- `to`: Lista e kodeve të gjuhëve të synuara; nëse mungon, përkthehet në të gjitha gjuhët e synuara të integruara në mjet

Për shpjegimet e ndërfaqeve të çdo pakete nën-direktori dhe listën e plotë të parametrave të linjës së komandave, shihni [dokumentacionin e CLI-së](../../pkg/cli/i18n/zh/README.md).
