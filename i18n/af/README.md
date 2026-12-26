# webc

’n Uiterste minimalistiese, raamwerklose, funksionele webkomponentestelsel en bou-instrumente-etting.

Elke komponent se bronkode, style, meerstaal-terme en voorskou-toegangspunt word in ’n onafhanklike gids gestoor; die boufasie ondersteun die uitgaweverkrywing van oorspronklike ESM-produkte sonder enige npm-afhanklikhede wat direk afgelaai en aangepas kan word of aanlyn via `import` ingevoer kan word.

Gebruik [oxc-parser](https://www.npmjs.com/package/oxc-parser) om `$i18n`-roepinge tydens kompilering te herskryf: tydens ontwikkeling word woorde volgens sleutelnaam opgespoor, tydens vrystelling volgens array-indeks, en by taalskifte word die koppelvlakteks ter plekke opgedateer sonder om die bladsy te herlaai.

Tydens ontwikkeling word terme per komponent na gelang van behoefte gelaai en word warmopdatering ondersteun; onafhanklike pakketvrystellings en komponentdemonstrasies laai elk die ooreenstemmende taalpakket na gelang van behoefte traag; die hoofteks van die hele webwerf word per taal saamgevoeg tot inhoudshaasbestande, wat opsioneel na objekberging opgelaai of in ’n plaaslike gids geskryf kan word.

## Ontwikkelingsgids

- [Komponentontwikkelingsproses](./dev.md): vierlaag-hergebruikargitektuur, skeletkrag-skepping, logikaskrywing en aanvaaringsproses
- [Styl- en naatlose ontwerpnorm](./styl.md): die `Lg`/`Bg`/`Btn`-basissisteem, klassenaam-konflikvermyding en vloeibare-glas-norm
- [Demonstrasieskryf- en -foutoplossingsgids](./demo.md): voorskou sonder agterkant, meerstaal na gelang van behoefte, warmopdatering en blaaier-aanvaaringslys
- [Kompileringstyd-meerstaal- en dokumentasienorm](./i18n.md): termformaat, `$i18n`-makro, responsiewe opdatering van dinamiese databronne en vertaling

## Installasie

Installeer die globale kommandoreëltool (installeer eers [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

By bronkode-ontwikkeling in hierdie repo kan die skripte ná die installering van afhanklikhede vinnig uitgevoer word:

```sh
bun i
bun dev
bun test
```

## Gebruik

Skep ’n komponent, begin die vertoonwebwerf se voorskou, bou ’n onafhanklike komponentpakket in twee stappe en laai dit af na die verbruikersprojek:

```sh
# Skep ’n nuwe komponent-skeletkrag
webc new Alert

# Begin die voorskou van die vertoonwebwerf met alle komponente (besoek http://127.0.0.1:3000 in die blaaier)
webc dev

# Begin geïsoleerde foutoplossing vir ’n enkele komponent (besoek http://127.0.0.1:3000 in die blaaier)
webc dev Copy

# Bou en kyk plaaslik na die onafhanklike statiese vertoonwebwerf (HTML + Islands + traag gelaai vertoon-taalpakket)
webc site --preview

# Stap een: bou ’n leesbare, npm-afhanklikheidsvrye, afdraaibare komponent na dist/dl
webc dl

# Stap twee: bou vanaf dist/dl ’n tweelaagpakket met aanlyn-URL-verwysings en npm-vrystellings na dist/pub
webc pub

# Laai komponente en hul afhanklikhede vanaf 'n CDN of plaaslike gids na ext/webc sonder npm (package.json word nie verander nie)
webc add Copy Toast
```

Die tweede stap se bou-uitvoer kan ook direk in die blaaier of voorkant-kode deur middel van ’n aanlyn-URL ingevoer word (suiwer stylkomponente word slegs as newe-effek-ingoei gebruik):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakketstruktuur

- [@webc.site/3d](../../pkg/3d/)：WGSL-shaderkompressor, Rspack-laer en WebGPU-verifikasie-benchmarkgereedskap, sien [driedimensionele gereedskapdokumentasie](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): kommandoreëltool wat skeletkrag, foutoplossing, vertaling, tweestap-bou, npm-vrye aflaai en statiese webwerf-verpakkingsprosesse integreer
- [@webc.site/compile](../../pkg/compile/): `$i18n`-abstrakte sintaksisboom-kompilator, invoerafhanklikheidscanner en `.nt`-taalpakket-kompilator- en -verifikator
- Pug-sjabloonkompilator wat funksies vir bedienerkant-HTML-weergawe en inkrementele DOM-modules vir die blaaier genereer
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-inprop wat Stylus-verifikasie, ’n openbare aanvangsgenerator en `$i18n`-kompileringsomskakeling integreer
- [@webc.site/site](../../pkg/site/): 'n Enjin vir statiese webwerwe en demonstrasie-aandelings wat op Pug en Markdown gebaseer is. Sien [webwerfkonstruksie-interfaces](../../pkg/site/i18n/zh/README.md) vir besonderhede.

## Komponentgids

- `ui/<moduulnaam>/`: alle eersteklas-modules wat onafhanklik ingevoer en afgelaai kan word, word eenvormig plat opgeplaas onder [ui/](../../ui/):
  - Suiwer JS-hulpmiddels (met klein-kameelnaamgewing, soos [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) en meer): bevat standaard slegs `_.js` en `i18n/<taal>/README.md` (modules wat interaktiewe toetsing vereis, soos `dom`, kan ook `demo/` insluit); geen `_.styl` nie.
  - Basiese stylkomponente (`style`-klas, grootkamel-naamgewing): bevat slegs `_.styl` en `_.js` as ’n newe-effek-ingangspunt sonder enige JS-uitvoer (voer sy eie styl en afhanklike basiese style in); word direk aangehaal via `import 'https://.../Load.js'`
  - Interaktiewe- en uitlegkomponente (`ui`-klas, grootkamel-naamgewing): bevat `_.js`, `_.styl`, `i18n/<taal>/README.md` en `demo/`, en voer suiwer funksie-monteringstroeke uit
  - `i18n/<taal>/_.nt`: enkel-laag, plat sleutel-waarde-terme wat [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-sjablooninterpolasie ondersteun
  - `demo/`: onafhanklike voorskou-toegangspunt en demonstrasie-eksklusiewe `demo/i18n/<taal>/_.nt`-terme; word outomaties geïsoleer wanneer `dl`/`pub`-komponentpakkette en die hoofwerf se taalpakkette gebou word, en word nie in die tuisblad ingepak nie
- `site/`: die saamstellingslaag van die komponentvertoonwebwerf, sien [site/](../../site/); bou die hele webwerf se raamwerk en interaktiewe eilande op grond van [site.nt](../../site/site.nt) en Pug-sjablone

## Ingeboude komponente

### Basisstyle

- [Badge](../../ui/Badge/): vloeibare-glas-embleemetiket
- [Bg](../../ui/Bg/): naatlose, syagtige sagligte doekagtergrond
- [Btn](../../ui/Btn/): eenvormige vloeibare-glas-knoppiesisteem
- [DocGrid](../../ui/DocGrid/)：Twee- en driedelige dokumentroosterontwerpe
- [Hero](../../ui/Hero/)：Aanpassende tuisblad-eerskerm-uitlegstyle
- [Lg](../../ui/Lg/): vloeibare-glas-basismateriaal en ontwerptokens
- [Load](../../ui/Load/): ’n suiwer CSS-ringvormige laaianimering en ’n plekhouer-kontener

### Interaktiewe komponente

- [Bar](../../ui/Bar/): 'n Bo-aan laai-vorderingsbalk wat vertraag vertoon word.
- [Back](../../ui/Back/): ronde matglas-terugknoppie
- [Box](../../ui/Box/): modale opskietvenster (ondersteun masker, sluitknoppie en Esc-sluiting)
- [BoxMd](../../ui/BoxMd/): Toon meer-taal Markdown-dokumentasie binne 'n pop-upvenster.
- [Auth](../../ui/Auth/): Bestuur sessies vir verskeie rekeninge en koppel na gelang van behoeftes e-pos, selfoon, derdeparty-aanmelding, registrasie en wagwoordherstel in.
- Skakel die keuse-verifikasiekode deur middel van 'n terugroep-aansluitpunt in; ondersteun ingebedde modus, pop-upvensters en aflyn-demonstrasie
- Skakel die verifikasiekode deur middel van binêre HTTP in, met 'n bybehorende Bun-bediener-voorbeeld
- [Card](../../ui/Card/): naatlose matglaskaart en -lys
- [CmdTab](../../ui/CmdTab/)：Skakelhouer vir opdragreël- en installasiebron-oortjies
- [Copy](../../ui/Copy/)：Eenklik-kopieerikonknoppiekomponent (met borrelwenk en outomatiese herstel)
- [Http404](../../ui/Http404/): Verskaf 'n interaktiewe 404-bladsy en terugskakelings.
- [I18n](../../ui/I18n/)：Veeltalige skakelknoppie en virtuele rolkeusepop-up
- [Input](../../ui/Input/)：Drywende-etiket-vloeibareglas-invoerveld (ondersteun RTL en fouttoestand)
- [InputCode](../../ui/InputCode/): Stuur 'n verifikasiekode en bestuur die herbepaling-aftelling per rekening.
- [InputPassword](../../ui/InputPassword/): 'n Wagwoordinvoerveld waarvan die sigbaarheid omskakel kan word.
- [Menu](../../ui/Menu/)：Melkglas-sypaneel-navigasiemenu
- [Nav](../../ui/Nav/)：Deursigtige, zwevende, vashegte navigasiebalk
- [NavMenu](../../ui/NavMenu/)：Responsiewe boonste navigasiebalk en mobiele laaimeny
- [LinkMenu](../../ui/LinkMenu/) Bo-af eksterne skakelmenu, ondersteun platformikons en direkte skakel na 'n enkele URL
- [Pop](../../ui/Pop/)：Ligte glasagtige zwevende borrelwenkkomponent
- [Scroll](../../ui/Scroll/)：Ligte virtuele oorlaagrolbalkhouer
- [Search](../../ui/Search/)：Globale opdragpaneelsoekkomponent (ondersteun taalskakeling sonder herlaai)
- [DropMenu](../../ui/DropMenu/): Gebruik 'n driehoekige knop om aksies uit te vou; ondersteun sleutelbordnavigasie en 'n rolbare houer.
- [DropChoice](../../ui/DropChoice/): 'n Enkelkeuse-afrollys met 'n pyl aan die linkerkant om die huidige opsie aan te dui.
- [DropGrid](../../ui/DropGrid/): Gebruik 'n driehoekige knop om 'n outomaties gerangskikte ikoonkieslys uit te vou.
- [DropBar](../../ui/DropBar/): Vou ikoonknoppies wat nie binne die rybreedte pas nie, in 'n kieslys in.
- [Select](../../ui/Select/)：Vloeibareglas-afrolkeuse (ondersteun dinamiese opdatering van opsies)
- [Side](../../ui/Side/)：Links- en regsuitglidende melkglas-laaipanele
- [Tab](../../ui/Tab/)：Oortjie-skakelkomponent (ondersteun naatlose ingeklapte hoeke, oortjie-opdatering en persistentie)
- [TagFilter](../../ui/TagFilter/): Filter tydlynkaarte volgens etikette.
- [Timeline](../../ui/Timeline/)：Jaargroeperings-blogtydlyn-sypaneel en mobiele laaibalk
- [Toast](../../ui/Toast/)：Oorlaagde, ligte boodskapbalk (ondersteun gewone en fouttoestande)
- [Toc](../../ui/Toc/)：Zwevende inhoudsopgawepaneel wat met die hoofteks saamrol en beklemtoon word

### Inhoudsopmaak

- [Code](../../ui/Code/)：Ligte kodevertoonhouer met eenklik-kopieer
- [H1](../../ui/H1/)：Sentreerde metaalverloop-kop
- [Md](../../ui/Md/)：Ligte, veilige Markdown-weergawekomponent (met hidreerkodeblok-kopieerknoppie)
- [O](../../ui/O/)：Blou sirkelafdelings-subkop

### Driedimensionele bates

- [Logo3d](../../ui/Logo3d/)：Amptelike tuisblad-driedimensionele logo, ondersteun ingangsskeuf, stuithover en klik-om-te-herhaal
- [Stage3d](../../ui/Stage3d/): Omskakelhouer vir driedimensionele canvas en statiese valbeeld
- [Text3d](../../ui/Text3d/): Multitalige driedimensionele teksrendering
- [TextReveal](../../ui/TextReveal/): Letter-voor-letter en woord-voor-woord onthullingsanimasie
- [Word3d](../../ui/Word3d/): Gesinkroniseerde driedimensionele woordmerk met ikoon

### Suivere JS-hulpmiddels

- [$i18n](../../ui/$i18n/): Laai taalpakkette, skakel tale en inteken op veranderinge in woorde. Sien [meer-taal-tydloper](../../ui/$i18n/i18n/zh/README.md) vir besonderhede.

- [dom](../../ui/dom/): Hergebruik nodusse, gebeurtenisse en de-installasiefunksies.
- [ease](../../ui/ease/): Animasievooruitgang, interpolasie en easing-funksie
- [key](../../ui/key/)：Toetsaardinvoerstatusbeoordeling en toeganklikheidsaktivering
- [lazyMount](../../ui/lazyMount/)：Kruis-viewport-laaikomponent vir duur demonstrasies of modules
- [link](../../ui/link/)：Onderbreking van dieselfde oorsprong se skakels en eksterne skakel-`_blank`-merking
- [markdown](../../ui/markdown/)：Regulerende-uitdrukkinglose toestandsmasjien-Markdown-ontleder en veiligheidsfilter
- [math](../../ui/math/)：Regulerende-uitdrukkinglose TeX-na-MathML-compiler met behoeftelading
- [net](../../ui/net/): Konfigureer die webwerf se API-voorvoegsel, oordragfunksies en HTTP-foutterugroepe
- [outTap](../../ui/outTap/)：Luister na klieks buite 'n element
- [router](../../ui/router/) Hanteer kliënt-routering, bladsyverlading en aansigwisseling
- [rx](../../ui/rx/)：Uiterste minimale responsiewe waardehouer en afgeleide intekeninge
- [scrollHide](../../ui/scrollHide/)：Verberg tydens afrol en toon tydens oprol
- [scrollSpy](../../ui/scrollSpy/)：Luister na dokumentkop-posisies tydens rol
- [store](../../ui/store/)：Plaaslike persistente sleutel-waarde-lees-en-skryf
- [textFit](../../ui/textFit/): Af-skermcanvasmeting en dinamiese lettergrootte-aanpassing
- [textSegment](../../ui/textSegment/): Tekstsegmentasie per woord en grafem
- [wgpu](../../ui/wgpu/): Ligte WebGPU-lêertydprimitiewe en gedeelde skikkiefragmente

## Toetsing en verifikasie

Voer `bun test` in die repositorium se wortelkatalogus uit om die volledige toetsstel te loop; dit dek:

- `$i18n`-kompilereerskrywing, afhanklikheidsondersoek, `demo/`-termpoorgrensisolering en `.nt`-validering
- Hooflose komponent-tydlopende werking, regulerende-uitdrukkinglose Markdown/MathML-ontleders en werklike veeltalige skakeling
- Tweestap-verspreidingsbou (`dl` -> `pub` -> `add`), CLI-proses en onafhanklike statiese vertoonwebwerf-bou

## Vertaalopstelling

Wanneer `webc tran` uitgevoer word of `--tran` aan die bou-opdrag oorgedra word, word `.nt`-terme en dokumente met behulp van [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vertaal.

Voorbeeld van [i18n.nt](../../i18n.nt) in die repositorium se wortelkatalogus:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Wildcard vir die katalogus wat vir vertaling ondersoek moet word
- `from`: Bronstaalkode
- `to`: Lys van teikentaalkodes; indien weggelaat, word na alle ingeboude teikentale vertaal

Vir besonderhede oor die koppelvlakverklaringe van elke subpakket en die volledige opdragreël-parameterlys, sien die [CLI-dokumentasie](../../pkg/cli/i18n/zh/README.md).
