# webc

Einfalt rammulaust föllulegt vefþáttakerfi og smíðartæknirás.

Hver þáttur geymir frumkóða, stíl, fjöltyngdar orðalagseiningar og inngang til forskoðunar í sérstakri möppu; á smíðarstigi er hægt að framleiða upprunalega ESM-afurðir án nokkurra npm-undanháða, sem hægt er að sækja og breyta beint eða innleiða með `import` á netinu.

Í samruna er [oxc-parser](https://www.npmjs.com/package/oxc-parser) notað til að endurskrifa `$i18n`-kalli; í þróun eru orð tekin eftir lykilnafni, í útgáfu eftir hornstalu, og við tungumalskipti endurnýjast texti á stað án endurhleðslu.

Á þróunartíma eru orðalagseiningar hlaðnar að kröfu fyrir hvern þátt og hitauppfærslur eru studdar; sjálfstæðar útgáfupakkur og sýningarsýnishorn hlaða sínum tungumálapökkum að kröfu fyrir hvern þátt; aðaltexti allrar síðunnar er sameinaður eftir tungumáli í innihaldshash-skrám sem hægt er að hlaða upp í hlutgeymslu eða skrifa í staðbundna möppu.

## Þróunarleiðbeiningar

- [Ferli við þróun þátta](./dev.md): fjögurra laga endurnýtanleg bygging, stofnun smíðaramma, ritun logíku og samþykktarferli
- [Stíl- og óaðskiljanlegar hönnunarrættir](./styl.md): grunnkerfi `Lg`/`Bg`/`Btn`, forðun nafnaárekstra og reglur um fljótandi gler
- [Leiðbeiningar um ritun og villuleiðsögn sýninga](./demo.md): forskoðun án bakhliðar, fjöltyngð að kröfu, hitauppfærslur og athyglilisti fyrir vaðskynjun
- [Reglur um fjöltyngð og skjölun á þýðingartíma](./i18n.md): snið orðalagseininga, `$i18n`-stórskrift, endurnýjun gagnagrunna með hreyfanlegum gögnum og þýðing

## Uppsetning

Setjið yfirgripsmætt skipanalínutæki upp (fyrst þarf að setja upp [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Þegar þróað er úr frumkóða þessarar geymslu má keyra fljótt með skriftum eftir að undanháttum hefur verið sett upp:

```sh
bun i
bun dev
bun test
```

## Notkun

Búigið að þætti, ræsið forskoðun sýningarsíðu, smíðið sjálfstæðan þáttpakka í tveimur skrefum og sækjið hann í notandaverkefni:

```sh
# Bú til nýjan smíðaramma fyrir þátt
webc new Alert

# Ræsið forskoðun á sýningarsíðu allra þátta (farið á http://127.0.0.1:3000 í vaðskynja)
webc dev

# Ræsið einangraða villuleiðsögn fyrir einn þátt (farið á http://127.0.0.1:3000 í vaðskynja)
webc dev Copy

# Smíðið og forskoðið staðbundið sjálfstæða kyrrstöðusíðu (HTML + Islands + tungumálapakkar sem hlaðast að kröfu í sýningunni)
webc site --preview

# Skref 1: Smíðið niðurhalsfæran, læsilegan þátt án npm-undanháða í dist/dl
webc dl

# Skref 2: Úr dist/dl smíðið tvílagapakkningu með net-URL-vísun og npm-útgáfu í dist/pub
webc pub

# Niðhalda einingum og háðum hlutum frá CDN eða staðbundnum mappi í ext/webc án npm (án breytinga á package.json)
webc add Copy Toast
```

Það er einnig hægt að innflytja útkomu annars skrefis beint í vafrann eða framenda-kóðann með net-URL (hreinar stílkomponentur eru aðeins innfluttar sem aukáhrif):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakkningarbygging

- [@webc.site/3d](../../pkg/3d/): WGSL-skuggaraþjöppari, Rspack-hleðari og WebGPU-greiningarværi, sjá ítarlega [þrívíðavirkjaskjöl](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): skipanalínutæki sem sameinar smíðaramma, villuleiðsögn, þýðingu, tveggja skrefa smíð, niðursögn án npm-undanháða og pakkingu kyrrstöðusíðu
- [@webc.site/compile](../../pkg/compile/): þýðari fyrir `$i18n`-abstrakt-söguvið, skannari fyrir innleidda undanhætti og sannprófunarþýðari fyrir `.nt`-tungumálapakka
- [@webc.site/pugc](../../pkg/pugc/)：Pug-sniðsmiður, sem myndar HTML-sýnisvirkni fyrir netþjón og auknings-DOM-einingar fyrir vafra
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-viðbót sem sameinar Stylus-sannprófun, myndsamlagðan leiðsögnumyndara og umbreytingu á `$i18n`-þýðingum
- [@webc.site/site](../../pkg/site/): mótor fyrir kyrrstöðusíður og sýnisundirstöðupakka, byggt á Pug og Markdown, sjá [uppbyggingarsvæði skjala](../../pkg/site/i18n/zh/README.md)

## Möppur þátta

- `ui/<einingarnafn>/`: allar einingar sem hægt er að vísa til og sækja sjálfstætt eru settar í flata uppbyggingu undir [ui/](../../ui/):
  - Hreinar JS-þjónustur (smáöskuburður, t.d. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) o.fl.): innihalda sjálfsagt aðeins `_.js` og `i18n/<tungumál>/README.md` (skilgreindur undirstöðupakki eins og `dom` getur fengið `demo/` ef interaktív prófun er óskast), engin `_.styl`
  - Grunnstílkomponentar (`style`-flokkur, stórbókstafarhátt): innihalda aðeins `_.styl` og aukáhrifa-innflutningspunkt `_.js` án nokkurra JS-útflutninga (innflytur eigin stíl og grunnstíla sem hún er háð), beint vísuð með `import 'https://.../Load.js'`
  - Víxlverkunar- og rafröskunarkomponentar (`ui`-flokkur, stórbókstafarhátt): innihalda `_.js`, `_.styl`, `i18n/<mál>/README.md` og `demo/`, og flytja út hreint fallaviðmót fyrir festingu
  - `i18n/<tungumál>/_.nt`: einfald flöt lykil-gildi orðalagseining, styður sniðmátavíxlun með [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: sjálfstæður forskoðunarinngangur og sérstakar orðalagseiningar `demo/i18n/<tungumál>/_.nt` fyrir sýninguna; þegar `dl`/`pub` þáttpakkar og tungumálapakkar aðalsíðunnar eru smíðaðir eru þau einangruð og ekki pakkast í forsíðuna
- `site/`: samsetningarlaga fyrir sýningarsíðu þátta, sjá [site/](../../site/); byggir á [site.nt](../../site/site.nt) og Pug-sniðmátum til að setja saman heildarskegg síðunnar og víxlverkunareyjar

## Innbyggðir þættir

### Grunnstílar

- [Badge](../../ui/Badge/): merki úr fljótandi gleri
- [Bg](../../ui/Bg/): óaðskiljanlegur bakgrunnur úr silkimjúkum birtum
- [Btn](../../ui/Btn/): samræmt hnappakerfi úr fljótandi gleri
- [DocGrid](../../ui/DocGrid/)：Stílar fyrir skjálgrit með tveimur eða þremur dálkjum
- [Hero](../../ui/Hero/): Sjálfstillandi úthöfnstíll fyrir forsíðufyrstusýnsvæði
- [Lg](../../ui/Lg/): grunnefni og hönnunartákn úr fljótandi gleri
- [Load](../../ui/Load/): hrein CSS-hringlaga hleðsluanímation og staðgengilsgrípur

### Víxlverkunarþættir

- [Bar](../../ui/Bar/) toppstika með frekku sýningu
- [Back](../../ui/Back/): hringlaga afturhnappur úr mótaðri gleri
- [Box](../../ui/Box/): móðalrúmskassi (með skuggamynd, lokunartakka og lokun með Esc)
- [BoxMd](../../ui/BoxMd/) birtir fleirtungamála- Markdown-skröl í spjald
- [Auth](../../ui/Auth/) stýrir fjölreikningaumsjálum, tengir netfang, símanúmer, þriðja aðila, skráningu og endurstillingu á lykilorði eftir þörf
- [Captcha](../../ui/Captcha/) Tengist valmyndarvottun með punktvali í gegnum afturkall, styður innfellingu, sprettiglugga og netlaus sýningu
- [Captcha.api](../../ui/Captcha.api/) Tengist valmyndarvottun með tvíundarlegri HTTP, ásamt dæmi um Bun-þjóna
- [Card](../../ui/Card/): óaðskiljanlegir kortar og listar úr mótaðri gleri
- [CmdTab](../../ui/CmdTab/)：Flipaskipulag til að skipta milli skipanalínufliða og uppsprettuflutningsmálafliða
- [Copy](../../ui/Copy/)：Tikkitáknahnappur fyrir afritun með einum smelli (með sprettiglugga og sjálfvirkri endurstillingu)
- [Http404](../../ui/Http404/) veitir viðburðavirk 404-síðu og tilbaksíðuleink
- [I18n](../../ui/I18n/)：Hnappur til að skipta um tungumál og sprettigluggi með sýndarúllun fyrir val
- [Input](../../ui/Input/)：Inntaksvið í glerstíl með fljótandi merkjum (styður RTL og villustöðu)
- [InputCode](../../ui/InputCode/) sendir staðfestikóða og stýrir aftalhraða eftir reikningi
- [InputPassword](../../ui/InputPassword/) lykilorðskastlón sem skiptir á sýni og fali
- [Menu](../../ui/Menu/)：Hliðarmený í slöku gleri fyrir siglingu
- [Nav](../../ui/Nav/)：Gagnsæ fljótandi siglingarstika sem festist ofarst
- [NavMenu](../../ui/NavMenu/)：Viðbragðsvæð efsta siglingarstika og dráttarvalmynd fyrir farsíma
- [LinkMenu](../../ui/LinkMenu/) Valmynd fyrir ytri tengla í efstu spjaldi, styður vettvangstákn og beinan aðgang að einum tengli
- [Pop](../../ui/Pop/)：Léttur sprettigluggi í glerstíl fyrir tilvitnunarmerki
- [Scroll](../../ui/Scroll/)：Léttur sýndarúllunarstiki í yfirlagsskipulagi
- [Search](../../ui/Search/)：Almennur leitarhluti í skipanalínupaneli (styður tungumálaskipti án endurnýjunar)
- [DropMenu](../../ui/DropMenu/) opnar aðgerðir með þríhyrningshnappi, styður lyklaborðsstýringu og rúllunarrúm
- [DropChoice](../../ui/DropChoice/) einfalt valmynd með vinstri óhnapp sem merkir núverandi val
- [DropGrid](../../ui/DropGrid/) opnar sjálfvirkar íkónuröð með þríhyrningshnappi
- [DropBar](../../ui/DropBar/) leggur íkónuhnaða sem passa ekki saman í línu inn í valmynd
- [Select](../../ui/Select/)：Fallval í glerstíl (styður dynamíska endurnýjun valkosta)
- [Side](../../ui/Side/)：Hliðarpanel í slöku gleri sem rennur út til vinstri eða hægrar
- [Tab](../../ui/Tab/)：Flipaskipulag (styður sléttar innbúgna horn, uppfærslu flipa og varanleika)
- [TagFilter](../../ui/TagFilter/) sía tímalínuhylki eftir merki
- [Timeline](../../ui/Timeline/)：Tímalína bloggfærsla flokkaðar eftir ári með hliðarstiku og dráttarvalmynd fyrir farsíma
- [Toast](../../ui/Toast/)：Stöpuð létt skilaboðastika (styður venjulega stöðu og villustöðu)
- [Toc](../../ui/Toc/)：Fljótandi efnisyfirlit sem fylgir rúllun textans og birtir áherslu

### Innihaldsuppsetning

- [Code](../../ui/Code/)：Léttur kóðasýningarskipulag með hnappi til að afrita með einum smelli
- [H1](../../ui/H1/)：Miðstætt titilmerki með málmkenndum litabreytingum
- [Md](../../ui/Md/)：Léttur og öruggur Markdown-vörpunarhluti (með hnappi til að afrita samþættan kóða)
- [O](../../ui/O/)：Lítill undirtitill með bláum hringlaga merki til að skipta efninu í hluta

### Þrívíðargögn

- [Logo3d](../../ui/Logo3d/): Þrívíðað merki á forsíðu; styður skjör við innfærslu, sveif við haldstöðu og endurleik við smell
- [Stage3d](../../ui/Stage3d/): Gám fyrir skiptingu á þrívíðri málbyrtu og stöðugri afturmynd
- [Text3d](../../ui/Text3d/): Fleirtungumáls rúmmenna textamyndgerð
- [TextReveal](../../ui/TextReveal/): Staf- og orðvís hreyfimyndir
- [Word3d](../../ui/Word3d/): Rúmmenna stafamerki samstillt við tákn

### Hrein JS-verkfæri

- [$i18n](../../ui/$i18n/) hledd tungumálspakka, skiptir um tungumál og skráir breytingar á orðaskrá, sjá [fleirtungamála undirstöðustarf](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) endurnýtir hneta, atburði og afpöntunarfall
- [ease](../../ui/ease/): Framvindur, innmálun og mildunarfall hreyfimynda
- [key](../../ui/key/)：Greining á ástandi lyklaborðsinntaks og aðgengileg virkjun
- [lazyMount](../../ui/lazyMount/)：Sein innleiðing með sýnarstærð fyrir dýra sýningu eða einingar
- [link](../../ui/link/)：Aðgerð til að stöðva tengla á sama vettvangi og merking `_blank` fyrir ytri tengla
- [markdown](../../ui/markdown/)：Markdown-greiningaraðferð án reglulegra mynda með stöðumáta og öruggleikasíu
- [math](../../ui/math/)：TeX-að-MathML-þýðir sem hleður aðeins þegar þörf er á, án reglulegra mynda
- [net](../../ui/net/): stillir síðu-API-forskeyti, sendafall og HTTP-virðingarhvörf
- [outTap](../../ui/outTap/)：Aðgerð til að fylgjast með smellum utan elementa
- [router](../../ui/router/) ferðastíflar vafra, síðuhleðslu og skoðunarskipti
- [rx](../../ui/rx/)：Fágaður íhlutur fyrir viðbragðsvæð gildi og afleiddar áskriftir
- [scrollHide](../../ui/scrollHide/)：Fjalir efni þegar farið er niður og sýnir það þegar farið er upp
- [scrollSpy](../../ui/scrollSpy/)：Fylgist með staðsetningu yfirskrifta í skjálgri með rúllun
- [store](../../ui/store/)：Lokal varanleg gildi-lykill-geymsla og lesurhluti
- [textFit](../../ui/textFit/): Mæling á ósýndri málbyrtu og sjálfstillandi leturstærð með gagnfræðilegri áætlun
- [textSegment](../../ui/textSegment/): Skurður texta eftir orðum og stöfum
- [wgpu](../../ui/wgpu/): Léttar WebGPU-keyrslutíma frumeiningar og deildir skuggaraþættir

## Prófun og staðfesting

Keyrðu `bun test` í rót vöruhússins til að keyra allar prófanirnar, sem ná yfir:

- `$i18n` endurskráningu á þýðingartíma, háðagreiningu, aðskilnað á mörkum orða í `demo/` og `.nt`-staðfestingu
- Keyrslu án höfuðhluta, Markdown-/MathML-greiningaraðferð án reglulegra mynda og rauntímaskipti milli tungumála
- Tveggja stiga útgáfuuppbyggingu (`dl` -> `pub` -> `add`), CLI-ferli og uppbyggingu sjálfstæðrar kyrrstæðrar sýningarsíðu

## Tungumálstillit

Þegar keyrt er `webc tran` eða `--tran` er sent með uppbyggingarskipuninni eru `.nt`-orð og skjöl þýdd með [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Dæmi í [i18n.nt](../../i18n.nt) í rót vöruhússins:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：Sporvilluorð fyrir möppur sem á að leita í til þýðinga
- `from`：Kóði frumtungumálsins
- `to`：Listi yfir kóða marktungumála; ef sleppt er er þýtt yfir á öll marktungumál sem eru innbyggð í verkfærið

Nánari upplýsingar um viðmót undirpakka og fullt yfirlit yfir skipanalínustillingar má finna í [CLI-skjölunni](../../pkg/cli/i18n/zh/README.md).
