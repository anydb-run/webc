# Lagani WebGPU primitivi za vrijeme izvođenja

Lagani WebGPU runtime primitivi za WebC 3D assete. Čisti JS moduli, bez stilova ni demoa, s podrškom za izravni uvoz po datotekama i treeshake optimizaciju. Direktorij je po odgovornostima podijeljen u tri sloja: korenski sloj – centralni runtime, `geo/` – geometrija i putanje, `draft/` – iscrtavanje, palete i shader fragmenti.

## Centralni runtime (korenski sloj)

- `_.js`: izvozi `mount(host, init)` (upravljanje adapterom, uređajem, gubitkom uređaja, asinhronim održavanjem, `onLeave` mrežom sigurnosti i idempotentnim ukidanjem) te `observe(host, onState)` (jednoliko praćenje vidljivosti u vidnom polju, skrivenosti stranice, skaliranja i smanjenih dinamičkih efekata)
- `scope.js`: izvozi LIFO tvornicu opsega resursa, vraća `[own, slot, dispose, guard]`, jednoliko obrađuje povlačenje pri neuspjehu asinhronog početka, zamjenu i oslobađanje varijabilnih jednoresursnih slotova te instantno uništavanje novih resursa nakon ukidanja
- `loop.js`: izvozi vozački ciklus te konstante `READY`, `SKIP`, `STOP`, `NEXT`, jednoliko upravlja `requestAnimationFrame`, buđenjem zaspijalog tajmera, pauziranjem smanjenih dinamičkih efekata (može se izričito isključiti preko `pause_reduced`) te prebacivanjem spremnog stanja
- `point.js`: izvozi `pointHost`, `pointDoc`, `ndcOf` te `pointNdc`, temeljeno na `dom/point.js` – ponovna upotreba globalnih događaja pokazivača, svakog se okvira spaja u jedno čitanje rasporeda i jednoliko obrađuje gubitak fokusa, odlazak iz vidnog polja i reset pri promjeni vidnog polja
- `gpu.js`: izvozi `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (pri prijenosu broja bajtova samo dodjeljuje, pri prijenosu podataka istodobno ih prenosi), `frameMake` (dijeli uniforme vezane na točku 0 i šalje u jednom potezu), `attachMake`, `textureMake` (automatski uništava teksturu ako prijenos ne uspije), `canvasRelease` (poništava privremeni 2D canvas kako WebKit pravodobno oslobodi resurse), `pixelScale`, `dirtySync`, `canvasSize` i `contextInit`
- `pipeline.js`: izvozi `ADDITIVE`, `solidPipeline` (pipeline s višestrukim uzorkovanjem dubine), `flatPipeline` (ravan pipeline s jednim uzorkovanjem bez međuspremnika) i `quadPipeline` (pipeline s jednim uzorkovanjem za čestice/punoekranske trokutne pojaseve; za neprozirni izlaz prenosi se false kako bi se isključilo miješanje)
- `solid.js`: enkapsulira jedne indeksirane mreže (spojene u jedan `GPUBuffer`) i višestruko-uzorkovanu render kanalu s jednim uniform blokom, unutrašnjim putem `scope.js` jamči povlačenje inicializacije i idempotentno oslobađanje, vraća `[draw, stop, drop]`
- `target.js`: za čisto 2D platno koristi `flatTarget` i ne dodjeljuje privitak dubine. Za 3D platno upravlja ponovno upotrebljivim privicima boje i dubine; pri jednom uzorkovanju izravno piše u platno i dodjeljuje samo privitak dubine, a pri prelasku u ravanu fazu ili promjeni dimenzija automatski ih oslobađa i ponovno izrađuje. Ako dodjela ne uspije, automatski vraća već izrađene privitke
- Kombinirano praćenje izvan-ekranskog čvora i ukidanja stranice – `onDetach`, `onLeave` – vidi `detach.js` u [dom](../../../dom/i18n/zh/README.md)

## Geometrija i putanje (`geo/`)

- `geo/strip.js`: spajanje trokutnih traka degeneriranim trokutima, izbjegavanje problema u Sfiru gdje susretanje s indeksom `0xffff` za ponovno pokretanje rezultira odbačenjem cijelog crtačkog poziva
- `geo/svgPath.js`: izvozi `strokePath`, `tracePath`, `contourSpans` te `extrudeRibs`, za ponovnu upotrebu u trodimenzionalnim žičanim preklapajućim slojevima – kontura crtanja i ekstruzijski spojevi
- `geo/pen.js`: izvozi 16×16 heksadecimalne projekcije redoslijeda poteza kistom te izračun preklapajućih intervale susjednih poteza `writingSpan(from, to)`

## Iscrtavanje i shader fragmenti (`draft/`)

- `draft/_.js`: objedinjeno izvozi dijeljena trajanja crtanja `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, dijeljene krivulje izvlačenja (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), valovanje površine tekućine (`MENISCUS`), subpikselske kose crte (`HATCH`), bojenje tankih razmjernih slojeva (`SPACER`), obris (`PEN`), analitičke segmente (`SEGMENT`), križne osi (`AXES`), inženjersku mrežu (`GRID`), ispunjavanje površine tekućine (`LIQUID_FILL`), kontaktne sjene (`CONTACT_SHADOW`) i sužavanje ruba uz prianjanje (`SEAM_FADE`)
- `draft/stack.js`: izvozi čistoj-računovodstvenu funkciju za preklapanje `stackPress`, po redoslijedu odozgo dolje izračunava čisti razmak i prigušeni udarni kontakt `[lower, upper, cap, impact]`, za ponovnu upotrebu u trodimenzionalnim amblemima i tiskanom složenju
- `draft/letter.js`: jednoliko upravlja parametrima i pomacima tipografskih logotipa i trodimenzionalnog teksta (`YAW` do `PALETTE`), `paramsMake()`, `wordTheme()` te `themeApply()`, kao i konstante valova, fokusa i faznih razlika
- `draft/enamel.js`: izvozi zajedničke WGSL fragmente za bojanje glazure, presječne crte i podizanje, za ponovnu upotrebu u [Trodimenzionalni logotip](../../../Word3d/i18n/zh/README.md) i [Trodimenzionalni tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: izvozi zajedničke shader fragmente `ROTATE` i `BAND`
- Za animacijski napredak, radijanske konstante i funkcije praćenja vid. [ease](../../../ease/i18n/zh/README.md), uvoz po potrebi iz `../ease/_.js`
