# Lagani WebGPU primitivi za vrijeme izvođenja

Lagani WebGPU runtime primitivi za WebC 3D assete. Čisti JS moduli, bez stilova ni demoa, s podrškom za izravni uvoz po datotekama i treeshake optimizaciju. Direktorij je po odgovornostima podijeljen u tri sloja: korenski sloj – centralni runtime, `geo/` – geometrija i putanje, `draft/` – iscrtavanje, palete i shader fragmenti.

## Centralni runtime (korenski sloj)

- `_.js`: izvozi `mount(host, init)` (upravljanje adapterom, uređajem, gubitkom uređaja, asinhronim održavanjem, `onLeave` mrežom sigurnosti i idempotentnim ukidanjem) te `observe(host, onState)` (jednoliko praćenje vidljivosti u vidnom polju, skrivenosti stranice, skaliranja i smanjenih dinamičkih efekata)
- `scope.js`: izvozi LIFO tvornicu opsega resursa, vraća `[own, slot, dispose, guard]`, jednoliko obrađuje povlačenje pri neuspjehu asinhronog početka, zamjenu i oslobađanje varijabilnih jednoresursnih slotova te instantno uništavanje novih resursa nakon ukidanja
- `loop.js`: izvozi vozački ciklus te konstante `READY`, `SKIP`, `STOP`, `NEXT`, jednoliko upravlja `requestAnimationFrame`, buđenjem zaspijalog tajmera, pauziranjem smanjenih dinamičkih efekata (može se izričito isključiti preko `pause_reduced`) te prebacivanjem spremnog stanja
- `point.js`: izvozi `pointHost`, `pointDoc`, `ndcOf` te `pointNdc`, temeljeno na `dom/point.js` – ponovna upotreba globalnih događaja pokazivača, svakog se okvira spaja u jedno čitanje rasporeda i jednoliko obrađuje gubitak fokusa, odlazak iz vidnog polja i reset pri promjeni vidnog polja
- `gpu.js`: izvozi `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (automatsko uništavanje teksture pri neuspjehu prijenosa), `canvasRelease` (poništanje privremenog 2D platna radi poticanja WebKita na pravovremeno oslobađanje), `pixelScale`, `dirtySync`, `canvasSize` te `contextInit`
- `pipeline.js`: izvozi `ADDITIVE`, `solidPipeline` (višestruko-uzorkovna dubinska cijev), `flatPipeline` (nespremljena jedno-uzorkovna ravninska cijev) i `quadPipeline` (jedno-uzorkovna čestična/celezaslonska trokutno-pojasna cijev)
- `solid.js`: enkapsulira jedne indeksirane mreže (spojene u jedan `GPUBuffer`) i višestruko-uzorkovanu render kanalu s jednim uniform blokom, unutrašnjim putem `scope.js` jamči povlačenje inicializacije i idempotentno oslobađanje, vraća `[draw, stop, drop]`
- `target.js`: upravlja ponovno upotrebljivim višestruko-uzorkovanim prilogama boje/dubine, automatski oslobađa i rekonstruira pri ulasku u ravninsku fazu ili promjeni dimenzija, automatski povlači već izgrađene priloge pri neuspjehu dodjele
- Kombinirano praćenje izvan-ekranskog čvora i ukidanja stranice – `onDetach`, `onLeave` – vidi `detach.js` u [dom](../../../dom/i18n/zh/README.md)

## Geometrija i putanje (`geo/`)

- `geo/strip.js`: spajanje trokutnih traka degeneriranim trokutima, izbjegavanje problema u Sfiru gdje susretanje s indeksom `0xffff` za ponovno pokretanje rezultira odbačenjem cijelog crtačkog poziva
- `geo/svgPath.js`: izvozi `strokePath`, `tracePath`, `contourSpans` te `extrudeRibs`, za ponovnu upotrebu u trodimenzionalnim žičanim preklapajućim slojevima – kontura crtanja i ekstruzijski spojevi
- `geo/pen.js`: izvozi 16×16 heksadecimalne projekcije redoslijeda poteza kistom te izračun preklapajućih intervale susjednih poteza `writingSpan(from, to)`

## Iscrtavanje i shader fragmenti (`draft/`)

- `draft/_.js`: jednoliko izvozi zajedničko trajanje iscrtavanja `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, zajedničke ekstruzijske krivulje (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), valove površine tekućine (`MENISCUS`), subpikselne kose crte (`HATCH`), bojanje tankih razmikača (`SPACER`), crtanje (`PEN`), analitične segmente (`SEGMENT`), ukrštne koordinatne osi (`AXES`), inženjersku mrežu (`GRID`), ispunjavanje površine tekućine (`LIQUID_FILL`), sjenicu pri dodiru (`CONTACT_SHADOW`) te usko prilažanje ruba (`SEAM_FADE`)
- `draft/stack.js`: izvozi čistoj-računovodstvenu funkciju za preklapanje `stackPress`, po redoslijedu odozgo dolje izračunava čisti razmak i prigušeni udarni kontakt `[lower, upper, cap, impact]`, za ponovnu upotrebu u trodimenzionalnim amblemima i tiskanom složenju
- `draft/letter.js`: jednoliko upravlja parametrima i pomacima tipografskih logotipa i trodimenzionalnog teksta (`YAW` do `PALETTE`), `paramsMake()`, `wordTheme()` te `themeApply()`, kao i konstante valova, fokusa i faznih razlika
- `draft/enamel.js`: izvozi zajedničke WGSL fragmente za bojanje glazure, presječne crte i podizanje, za ponovnu upotrebu u [Trodimenzionalni logotip](../../../Word3d/i18n/zh/README.md) i [Trodimenzionalni tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: izvozi zajedničke shader fragmente `ROTATE` i `BAND`
- Za animacijski napredak, radijanske konstante i funkcije praćenja vid. [ease](../../../ease/i18n/zh/README.md), uvoz po potrebi iz `../ease/_.js`
