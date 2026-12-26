# webc

Sîstema komponentên webê yên fonksiyonel, minimalîst û bê çarçove, bi zincîra amûlên avakirinê.

Her komponent di katalogeke sererxwe de çavkanî, şêwe, terîmên pirzimanî û daxuya pêşandînê hildigire; di pileyê avakirinê de derxistina hilberên ESM yên xwezayî yên bi serbestiya sifir npm, ku rasterast dikarin werin daxwazkirin û guherandin an jî bi URL-ê online `import` werin bikarhatin, piştgirî tê dayîn.

Li ser bingeha [oxc-parser](https://www.npmjs.com/package/oxc-parser) di dema kompîlasyonê de bangên `$i18n` ji nû ve binivîse, di dema pêşkeftinê de peyv li gor navê kilîdê bigire, di dema weşandinê de li gor îndeksa rêzê bigire, di dema guherandina ziman de nivîsarên navrûyê li cihê xwe nûve bike bêyî ku rûpel ji nû ve were barkirin.

Di pileyê pêşveçûnê de terîm li gorî komponentê bi hewce tê barkirin û nûvekirina garm tê piştgirîkirin; pakên weşanê sererxwe û nîşanandina komponentê her yek li gorî komponentê bi hewce pakê zimanî yê têrêşkewe bi barkirina dereng hildigirin; nivîsê sereke yê hemû sitayê li gorî ziman dikeve yek û dibe pelê hasha naverokê, bi vî awayî dikare were bihevkirin bo depoya objektan an jî di katalogeke herêmî de were nivîsandin.

## Rênameya Pêşveçûnê

- [Pêvajoya pêşveçûna komponentê](./dev.md): Arşîtektura çar qatan a ji nû ve bikaranînê, afirandina scaffold, nivîsandina lojîk û pêvajoya pejîrandinê
- [Şêwe û rêbaza dizayna bêdûv](./styl.md): Sîstema bingehîn a `Lg`/`Bg`/`Btn`, astengiya cotê navên klas û rêbaza şûşeya şil
- [Rênameya nivîsîn û guheztina nîşandanê](./demo.md): Pêşandîna sifir backend, pirzimanî bi hewce, nûvekirina garm û lîsteya pejîrandina gerokê
- [Rêbaza pirzimanî ya dema kompîlasyonê û belgeyî](./i18n.md): Forma terîman, makroya `$i18n`, nûvekirina bersivdayî ya çavkaniya daneyê dinamik û wergerran

## Sazkirin

Sazkirina global a amûla rêzvegerokê (divê pêşî [Bun](https://bun.sh/) were sazkirin):

```sh
bun i -g @webc.site/cli
```

Dema li ser çavkaniya vê qovê xwe pêşve diçin, piştî sazkirina girêdanan bi skriptekê bi lez dikare were destpêkirin:

```sh
bun i
bun dev
bun test
```

## Bikaranîn

Afirandina komponentê, destpêkirina pêşandîna sitayê nîşander, avakirina du qatî ya pakê komponentê sererxwe û daxwazkirina wê bo projeya bikarhêner:

```sh
# Afirandina scaffold-a komponenta nû
webc new Alert

# Destpêkirina pêşandîna sitayê nîşander a hemû komponentan (gerok serê http://127.0.0.1:3000)
webc dev

# Destpêkirina guheztina komponenta yekane ya veqetandî (gerok serê http://127.0.0.1:3000)
webc dev Copy

# Avakirin û pêşandîna herêmî ya sitayê statîk sererxwe (HTML + Islands + pakê zimanî ya nîşandanê ya barkirina dereng)
webc site --preview

# Qat 1: Avakirina komponentên xwendinbar, sifir girêdana npm, ku dikarin werin daxwazkirin bo dist/dl
webc dl

# Qat 2: Ji dist/dl avakirina pakê du qatî yê referansên URL-ê online û weşana npm bo dist/pub
webc pub

# Komponent û mijarên wan ji CDN an jî pêlga herêmî, bê npm, ber bi ext/webc ve bar dike (package.json neguhêrin)
webc add Copy Toast
```

Herwiha dikare rasterast di gerokê an koda pêşve de bi rêya URL-ya serhêl berhema avakirina gavê duyemîn were importkirin (pêkhateyên tenê şêwazê tenê wekî bandora alî tên importkirin):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pêka birêya pakêtan

- [@webc.site/3d](../../pkg/3d/)：Amûra kompresiyona shader-a WGSL, loader-a Rspack û benchmark-a lêkolîna WebGPU, ji bo zêdetir [dokumentasyona amûlên 3D](../../pkg/3d/i18n/zh/README.md) binêre
- [@webc.site/cli](../../pkg/cli/): Amûla rêzvegerokê, entegrasyona scaffold, guheztin, wergerran, avakirina du qatî, daxwazkirina sifir npm û pêvajoya pakkirina sitayê statîk
- [@webc.site/compile](../../pkg/compile/): Kompîlatorekî darê sentaxa abstrakt a `$i18n`, skanerê girêdanên import û kontrolkerê kompîlasyona pakê zimanî `.nt`
- [@webc.site/pugc](../../pkg/pugc/)：Kompîlatora şablonên Pug, fonksiyonên renderkirina HTMLê yên aliyê serverê û modûlên DOMê yên zêdekirî yên aliyê gerokê diafirîne
- [@webc.site/rsbuild](../../pkg/rsbuild/): Plûna [Rsbuild](https://rsbuild.dev/) ya entegrekirina kontrola Stylus, çêkerê destpêka giştî û veguhertina kompîlasyona `$i18n`
- [@webc.site/site](../../pkg/site/): Motorîna rûpelên statîk û pakêtên demoyê li ser Pug û Markdown, ji bo zêdetir ji [navbera avakirina rûpelan](../../pkg/site/i18n/zh/README.md)

## Kataloga komponentan

- `ui/<nav_modûlê>/`: Hemû modûlên yekemîn yên ku bi sererxwe dikarin werin referans û daxwazkirin, bi awayekî hevseng li jêr [ui/](../../ui/) hatine rûnkirin:
  - Amênasî JS-ê saf (bi navkirina şiklê camelCase, wek [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) hwd.): bi awayekî xweber tenê `_.js` û `i18n/<ziman>/README.md` dihewîne (modûlên ku hewceya ceribandinê ne wek `dom` dikarin `demo/` jî bi xwe bibînin), `_.styl` tune
  - Pêkhateyên bingehîn ên şêwazê (klasa `style`, navkirina PascalCase): tenê `_.styl` û `_.js`-ya ketina bandora alî ku tu derxistina JS nake (şêwazên xwe û yên girêdayî import dike), bi awayê `import 'https://.../Load.js'` rasterast tên referanskirin
  - Pêkhateyên interaktîf û rêzkirinê (klasa `ui`, navkirina PascalCase): `_.js`, `_.styl`, `i18n/<ziman>/README.md` û `demo/` dihewînin, interfaceya girêdana fonksiyonên saf derdixin
  - `i18n/<ziman>/_.nt`: Terîmên klav-bera yek qat, piştgirî dide şopandina şablonê ya [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: Daxuya sererxwe ya pêşandînê û terîmên `demo/i18n/<ziman>/_.nt` yên taybet ji bo nîşandanê, dema pakên `dl`/`pub` yên komponentê û pakê zimanî yê sitayê sereke tên avakirin bi xweber veqetîn, nabe beşek ji pelka sereke
- `site/`: Qata pakkirina sitayê nîşander a komponentan, bibîne [site/](../../site/), li ser bingeha [site.nt](../../site/site.nt) û şablonên Pug stûna hemû sitayê û îlên navberî dike

## Komponentên di nav de

### Şêweyên bingehîn

- [Badge](../../ui/Badge/): Nîşana çîmî ya şûşeya şil
- [Bg](../../ui/Bg/): Paşxaneya kanvasa qumaşî ya ronahî nerm a bêdûv
- [Btn](../../ui/Btn/): Sîstema yekgirtî ya butonên şûşeya şil
- [DocGrid](../../ui/DocGrid/): Şêweyê rêzkirina torê ya dokumentê bi du stûn û sê stûn
- [Hero](../../ui/Hero/)：Rêzbûna xweser-guncandî ya ekran-a yekem a rûpela sereke
- [Lg](../../ui/Lg/): Materyal û tokenên dizaynê bingehîn ên şûşeya şil
- [Load](../../ui/Load/): anîmasyona barkirinê ya gohereyî ya tenê CSS û konteynerekî cihgir

### Komponentên navberî

- [Bar](../../ui/Bar/) Bara pêşveçûna barkirinê ya jorîn a bi dereng xuya dibe
- [Back](../../ui/Back/): Butona vegirtina gilolekî ya şûşeya mat
- [Box](../../ui/Box/): Çerçeya derketinê ya modal (piştgiriya peşvekê, butona girtinê û girtina bi Esc)
- [BoxMd](../../ui/BoxMd/) Belgên Markdownê bi gelek zimanan di qutiyê vekirî de nîşan dide
- [Auth](../../ui/Auth/) Birêvebirina seansên hesabên gelekî, li gor hewceyê girêdan bi e-postayê, telefona mobîl, vekeftina aliyê sêyemîn, qeydkirin û nûvekirina şîfrê
- [Captcha](../../ui/Captcha/) Bi callback ve captcha ya klikan tê girêdan, piştgiriya vebestina navxweyî, popup û nîşandana offline dike
- [Captcha.api](../../ui/Captcha.api/) Bi HTTP ya binerî ve captcha tê girêdan, bi mînaka servera Bun re tê
- [Card](../../ui/Card/): Kart û lîsteyên şûşeya mat a bêdûv
- [CmdTab](../../ui/CmdTab/): Domeka guhertina tabên lîsteya emirî û çavkaniya sazkirinê
- [Copy](../../ui/Copy/): Komponanta bişkoka nûnera kopiyê ya bi tîke (bi gotûbêj û vegerandina xweber)
- [Http404](../../ui/Http404/) Rûpela 404 ya interaktîf û girêdana vegerrandinê peyda dike
- [I18n](../../ui/I18n/): Bişkoka guhertina zimanên piranî û pencereya hilbijartina bilindbûna xweyî
- [Input](../../ui/Input/): Qutîya nivîsînê ya şîna şûşeyî ya gerok (piştgiriya RTL û rewşa xeletiyê)
- [InputCode](../../ui/InputCode/) Koda ceribandinê dişîne û li gor hesabê vedora jêrîn a dîsa şandinê birêve dike
- [InputPassword](../../ui/InputPassword/) qutiya têketina şîfreyê ye ku nîşandan û veşartina şîfreyê diguherîne
- [Menu](../../ui/Menu/): Menuya rêvebirina aliyê ya şûşeya maylî
- [Nav](../../ui/Nav/): Baqa rêvebirina şefaf û gerok a jorîn
- [NavMenu](../../ui/NavMenu/): Baqa rêvebirina jorîn ya bersivdar û menuya çekûkê sergihêjiya mobîl
- [LinkMenu](../../ui/LinkMenu/) Menûya girêdanên derveyî ya barê jorîn, piştgirî dide îkonên platforman û gihana rasterast bi yek girêdanî
- [Pop](../../ui/Pop/): Komponanta gotûbêjê şûşeyî ya gerok a sivik
- [Scroll](../../ui/Scroll/): Domeka sivik a çerxa bilindbûnê ya xweyî
- [Search](../../ui/Search/): Komponanta lêgerîna panela emirî ya giştî (piştgiriya guhertina zimanê bê nûvekirin)
- [DropMenu](../../ui/DropMenu/) bi bişkoka sêgoşe veve tê kirin; piştgiriya naviqasyona bi klavyeyê û qutiya skrolkirinê dike
- [DropChoice](../../ui/DropChoice/) menûya xistina yekane ya ku bi tîrêjê li aliyê çepê vebijaraka heyî nîşan dide
- [DropGrid](../../ui/DropGrid/) menûya îkonan a bi awayê xweber rêkxistî ye ku bi bişkoka sêgoşe vedibe
- [DropBar](../../ui/DropBar/) bişkokekên îkonan ên li gorî firehiya rêzê cih nagirin, dixe nav menûyê
- [Select](../../ui/Select/): Hilbijêra jêrîn a şûşeya şîneyî (piştgiriya vebijarkên nûvekirina dinamîk)
- [Side](../../ui/Side/): Panelek çekûkê şûşeya maylî ya rast û çep
- [Tab](../../ui/Tab/): Komponanta guhertina rûpela taban (piştgiriya goşeyên bêdûr, nûvekirina taban û domdarî)
- [TagFilter](../../ui/TagFilter/) kartên xeta demê li gorî etîketan filitre dike
- [Timeline](../../ui/Timeline/): Baqa aliyê ya xeta demê ya blogê li gorî salan û çekûka mobîl
- [Toast](../../ui/Toast/): Baqa pesandnameyê ya sivik a berhevkirî (piştgiriya rewşa normal û xeletiyê)
- [Toc](../../ui/Toc/): Paneleya tabloyê ya gerok a li gorî guherîna nivîsê

### Rêzkirina naverokê

- [Code](../../ui/Code/): Qutîya nîşandana koda ron û kopiyek bi bişkokek
- [H1](../../ui/H1/): Sereka navê navendî ya metalmî ya gradyentî
- [Md](../../ui/Md/): Komponanta rasterastkirina Markdown a sivik û ewle (bi bişkoka kopiyekî qutikên kodê)
- [O](../../ui/O/): Binserawendeya bira ya çemberî ya beşê

### Resûrsên 3D

- [Logo3d](../../ui/Logo3d/)：Nîşana 3D ya rûpela sereke ya malpera fermî, piştgiriya skew-a xwestinê, bounce-a hover û replay-a click
- [Stage3d](../../ui/Stage3d/)：Konteynera guherandina di navbera canvas-a 3D û wêneya fallback-a statîk de
- [Text3d](../../ui/Text3d/)：Renderingu metnê 3D bi pirzimanî
- [TextReveal](../../ui/TextReveal/)：Animasyona xuyabûnê ya tîp bi tîp û peyv bi peyv
- [Word3d](../../ui/Word3d/)：Nîşana peyv-a 3D ya bi heman dema îkone

### Amûrên JS yên saf

- [$i18n](../../ui/$i18n/) pakêta zimanan bar dike, ziman diguherîne û abonayiya guherîna gotinê dike; ji bo hûrguliyan binêre [Karanîna Zimanên Pir](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) xal, bûyer û fonksiyonên rakirinê ji nû ve bi kar tîne
- [ease](../../ui/ease/)：Pêşveçûna animasyonê, interpolation û fonksiyonên easing
- [key](../../ui/key/): Tesbîtkirina rewşa nivîsîna klavyeyê û teşwîna bêempêdan
- [lazyMount](../../ui/lazyMount/): Çêkirina xêrçiya çavdîra xêrçî ya pêşnûma an modûla bi lêzistina bilind
- [link](../../ui/link/): Astengkirina girêdanên heman çavkaniyê û nîşankirina girêdanên derve bi `_blank`
- [markdown](../../ui/markdown/): Analîzkera Markdown a makîneya rewşê ya bêregex û fîltora ewle
- [math](../../ui/math/): Kompîlerê TeX bo MathML a bêregex ya li gorî hewlê
- [net](../../ui/net/): sazkirina pêşgirê API-yê yê malperê, fonksiyonên veguhastinê û vegerandina xeletiyên HTTP
- [outTap](../../ui/outTap/): Gîriyana derve ya elementa klikê
- [router](../../ui/router/) rêberiya lîstikvanê, barîna rûpelan û guherandina dîmenan bi dest dide
- [rx](../../ui/rx/): Domeka nirxê bersivdar a bêhûr û mîrûbûna derketî
- [scrollHide](../../ui/scrollHide/): Şewitandina dema bilindbûna jêr û nîşandana dema bilindbûna jor
- [scrollSpy](../../ui/scrollSpy/): Gîriyana pozîsyona sereka dokumentê bi bilindbûnê
- [store](../../ui/store/): Xwendin û nivîsîna key-valûa ya domdar a cihê
- [textFit](../../ui/textFit/)：Pîvandina canvas-a offscreen û xweser-guncandina mezinahiya xeta bi rêya dynamic programming
- [textSegment](../../ui/textSegment/)：Parvekirina metnê li gorî peyv û grapheme
- [wgpu](../../ui/wgpu/)：Prîmîtîfên runtime-a WebGPU ya sivik û parçeyên shader-a hevbeş

## Test û verastkirin

Ji bo pêkanîna hemû testan, `bun test` di rêjeyê bingehî de bicih bikin; tê de:

- nûvekirina dema kompîlerê ya `$i18n`, skanandina girêdayî, veqetandina sînorê gotinên `demo/` û verastkirina `.nt`
- karanîna komponenên bêser, analîzkera Markdown/MathML a bêregex û guhertina zimanên piranî bi demê rast
- avakirina belavkirina du-gavî (`dl` -> `pub` -> `add`), rêyên CLI û avakirina tora nîşandana statîk a serbixwe

## Rêveberîna wergerandinê

Gava `webc tran` bi cih bikin an `--tran` di emra avakirinê de derbas bikin, gotinên `.nt` û belge bi rêya [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) wergerin.

Mînaka [i18n.nt](../../i18n.nt) di rêjeyê bingehî de:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: nîşana torê ya çavkaniyên wergerandina skanandinê
- `from`: koda zimanê çavkaniyê
- `to`: lîsteya kodên zimanên armancê; dema tê berçavkirin, bo hemû zimanên armancê yên navxweyî wergerîne

Ravekarîya navberên her pakeya biçûk û lîsteya tevahî ya argûmanên lîsteya emirî bibînin di [Belgeya CLI](../../pkg/cli/i18n/zh/README.md) de.
