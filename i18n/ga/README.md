# webc

Córas comhpháirteanna Gréasáin fheidhmiúla gan frámaíocht agus láimhseáil chunnaigh an-éadomhain.

Gach comhpháirt á stóráil i ngnáthán ar leith do chód foinse, stíléir, téarmaí iolrach agus ionad taispeána; sa chéim chunnaigh, tacaítear le toradh ESM dúchasúil gan spleáchas npm a fhorbairt, a d'fhéadfadh í a íoslódáil agus a mhodhnú go díreach nó a ughrú trí `import` URL ar líne.

Ag bunú ar [oxc-parser](https://www.npmjs.com/package/oxc-parser), athraítear glaonna `$i18n` ag tráth an chomhchlárúcháin: le linn an fhorbartha, tógtar téarmaí de réir ainm an chnaipe, agus le linn fhoilsithe, de réir innéacs an tseasta; agus nuair a athraítear teanga, athnuaitear téacs an ghranánach in áit gan an leathanach a athluchtú.

I rith an fhorbartha, luchtáitear téarmaí de réir riachtanais do gach comhpháirt agus tacaítear le hathnuashonrú teolaí; i gcluaisíní seolta ar leith agus i samplaí comhpháirte, luchtáitear pacáistí teanga de réir riachtanais do gach comhpháirt; chomhlántar téacs príomha an láithreáin de réir teanga ina n-comhaid hash ábhair, le rogha iad a uirlíochtáil chuig stóras nódach nó iad a scríobh i ngnáthán áitiúil.

## Treoir Forbartha

- [Proiseas Forbartha Comhpháirte](./dev.md): aistearc aith-úsáide ceithre leibhne, cruthú scafaí, scríobh loighce agus próiseas glactha
- [Spéiceas Stíl agus Deighneamh Gan Ghá](./styl.md): córas bunúsach `Lg`/`Bg`/`Btn`, cosaint ar choimhghá agat ainmneacha cláir agus deighneamh gloine leachtach
- [Treoir Scríobhais agus Deighneáil Samplaí](./demo.md): taispeáint gan chúlgrá, iolrach de réir riachtanais, athnuashonrú teolaí agus liosta glactha brabhsálaí
- [Spéiceas Iolrach Ag Am Chunnaigh agus Doiciméadaithe](./i18n.md): formáid téarmaí, macr `$i18n`, athnuashonrú freagairteach foinse dhinimiciúla agus aistithe

## Suiteáil

Suiteáil uileghabhach uirlis líne ordaithe (caithfear [Bun](https://bun.sh/) a shuiteáil ar dtús):

```sh
bun i -g @webc.site/cli
```

Nuair a dhéanann tú forbairt ar chód foinse an áirse seo, is féidir rith tapa trí script tar éis spleáchais a shuiteáil:

```sh
bun i
bun dev
bun test
```

## Úsáid

Comhpháirt a chruthú, taispeántas suíomh a thosú, pacáistí comhpháirte ar leith a chunnaigh i mbun agus iad a íoslódáil go dtí tionscal tomhaltóra:

```sh
# Scafaí nua a chruthú
webc new Alert

# Taispeántas uile-chomhpháirte a thosú (tabhair cuairt ar http://127.0.0.1:3000 sa brabhsálaí)
webc dev

# Deighneáil scartha aon chomhpháirte a thosú (tabhair cuairt ar http://127.0.0.1:3000 sa brabhsálaí)
webc dev Copy

# Suíomh statach ar leith a chunnaigh agus a thaispeáint go háitiúil (HTML + Oileáin + pacáistí teanga mall-chluchtaithe don sampla)
webc site --preview

# Céim 1: Comhpháirteanna iníoctha, inléite, gan spleáchas npm a chunnaigh go dtí dist/dl
webc dl

# Céim 2: Pacáiste dhá leibhinn a chunnaigh ó dist/dl — tagairt URL ar líne agus seoladh npm — go dtí dist/pub
webc pub

# Íoslódáil comhghráinn agus a n-idirbhríonna ó CDN nó eagarthais áitiúil gan npm, go dtí ext/webc (gan package.json a athrú)
webc add Copy Toast
```

Is féidir táirge thógála an dara céim a allmhairiú go díreach sa bhrabhsálaí nó i gcód tosaighchuid trí URL ar líne freisin (ní dhéantar comhpháirteanna stíle glana a allmhairiú ach amháin mar éifeacht taobh):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struchtúr Pacáiste

- [@webc.site/3d](../../pkg/3d/)：Comhphríosúir shader WGSL, luchtóir Rspack agus uirlis bhunphointí deimhnithe WebGPU; féach ar [dúchas na n-uirlisí 3T](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): uirlis líne ordaithe a achainíonn scafaí, deighneáil, aistí, cunnaigh dhá chéim, íoslódáil gan npm agus próisis pacáistiú suímh staiticiúil
- [@webc.site/compile](../../pkg/compile/): córáiteach crainne sintéise dhreachta `$i18n`, scanóir spleáchais ughraite agus bailítheoir cunnaigh phacáistí teanga `.nt`
- [@webc.site/pugc](../../pkg/pugc/)：Compailéir teimpléadach Pug, a ghineann feidhmeanna rindreáil HTML ar thaobh an fhreastalaóra agus modúin DOM innéabhracha ar thaobh an bhrabhsálaigh
- [@webc.site/rsbuild](../../pkg/rsbuild/): leathphlug [Rsbuild](https://rsbuild.dev/) a achainíonn bailíochtú Stylus, gineadóra tosaithe comhchoiteann agus athrú cunnaigh `$i18n`
- [@webc.site/site](../../pkg/site/): inneall staitice suíomhanna agus pacáistí taispeána bunaithe ar Pug agus Markdown; féach [comhéadan tógála suíomh](../../pkg/site/i18n/zh/README.md) le haghaidh sonraí.

## Comhpháirteanna

- `ui/<ainm módúil>/`: gach módúl ar gcéad leibhéal a d'fhéadfadh a bheith á n-úsáid agus á n-íoslódáil go neamhspleách, atá leata amach go cothrom faoi [ui/](../../ui/):
  - Uirlisí JS glan (ainmniú camelCase, mar shampla [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), agus eile): de ghnáth, níl ann ach `_.js` agus `i18n/<teanga>/README.md` (is féidir le modúil a theastaíonn le haghaidh triail idirghníomhaíochta, amhail `dom`, `demo/` a bheith acu freisin); níl `_.styl` ann.
  - Comhpháirteanna bunúsacha stíle (clasa `style`, ainmniú PascalCase): níl ann ach `_.styl` agus pointí iontrála éifeachtaí taobh `_.js` gan aon aschur JS (allmhairíonn sé a stíl féin agus na stíleanna bunúsacha ar a mbfuil sé ag brath), agus tagraítear dó go díreach trí `import 'https://.../Load.js'`
  - Comhpháirteanna idirghníomhacha agus leagan amach (clasa `ui`, ainmniú PascalCase): áirítear `_.js`, `_.styl`, `i18n/<teanga>/README.md` agus `demo/` ann, agus aschuirtear comhéadan chur ar bun feidhmeanna glana
  - `i18n/<teanga>/_.nt`: téarmaí eochair-luacha ar leibhéal amháin, le tacar cúrsála teimpléid [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: ionad taispeána ar leith agus téarmaí `demo/i18n/<teanga>/_.nt` ar leith do shamplaí, a scarthar go huathoibríoch nuair a chunnaítear pacáistí comhpháirte `dl`/`pub` agus pacáistí teanga an phríomhshuímh, gan iad a phacáistiú isteach sa phríomhleathanach
- `site/`: leibhéal chomhdhéanta suíomh taispeána comhpháirte, féach [site/](../../site/), bunaithe ar [site.nt](../../site/site.nt) agus teimpléid Pug chun cnámhanna agus oileáin idirghníomhaíochta an suímh iomláin a chomhdhéanta

## Comhpháirteanna Istigh

### Stíléir Bunúsacha

- [Badge](../../ui/Badge/): cainéal ghlainne leachtacha
- [Bg](../../ui/Bg/): cúlra síoltach solais bog gan ghá
- [Btn](../../ui/Btn/): córas cnaipeanna ghlainne leachtacha comhcheangailte
- [DocGrid](../../ui/DocGrid/): stíleanna leagan amach gréasáin doiciméid dhá cholún agus trí cholún
- [Hero](../../ui/Hero/): Stíl chumraíochta oiriúnach do scáil an phríomhscáil
- [Lg](../../ui/Lg/): ábhar bunúsach gloine leachtacha agus tógán dearctha
- [Load](../../ui/Load/): beochan lódála ciorclach CSS glan agus coimeádán áitbhreithe

### Comhpháirteanna Idirghníomhaíochta

- [Bar](../../ui/Bar/): barra prógres luchtaithe uachtair a thaispeántar go moillte.
- [Back](../../ui/Back/): cnaipe aisfhillte cruinn de ghloine mhéirg
- [Box](../../ui/Box/): bosca módach pop-aist (le tacaíocht don scáth, don chnaipe dún agus don Esc)
- [BoxMd](../../ui/BoxMd/): doiciméid Markdown ilteangacha a thaispeáint i bhfuinneog phop-up.
- [Auth](../../ui/Auth/): seisiúin ilchuntais a bhainistiú; ríomhphost, fóin, logáil isteach trí pháirtí eile, clárú agus athshocrú pasfhocail a chur isteach de réir mar is gá.
- [Captcha](../../ui/Captcha/) Ceanglaítear deimhniú fíoraithe Xingyun Feixing trí chaoi ar ais; tacaíonn sé le hionstráil isteach, le fuinneoige pop-up agus le léirithe as líne
- [Captcha3d](../../ui/Captcha3d/) Tarraing liathróid chriostail agus patrúin cháithníní sa deimhniú fíoraithe
- [Card](../../ui/Card/): cártaí agus liostaí gloine mhéirg gan ghá
- [CmdTab](../../ui/CmdTab/): coimeasc chun idirshuíomh idir cluaisín na linne chomhmand agus cluaisín bhunaidh suiteála
- [Copy](../../ui/Copy/): comhpháirt chnaipe deilbhín cóipeála le haon bhrú (le comhairle bhabhla agus athshocrú uathoibríoch)
- [Http404](../../ui/Http404/) Soláthraíonn leathanach 404 idirghníomhaíochta agus naisc aislice
- [I18n](../../ui/I18n/): cnaipe malartaithe ilteangachais agus pop-up roghnúcháin le scrollú fíorúil
- [Input](../../ui/Input/): bosca ionchuir gloine leachtach le lipéad snámhach (tacaíocht do RTL agus staid earráide)
- [InputCode](../../ui/InputCode/) Seoltann cód dearúiteach agus bainistíonn an comhréid athsheolta de réir cuntais
- [InputPassword](../../ui/InputPassword/) Bosca ionchur focal sraoiza a d'athraíonn idir taispeáint agus fala
- [Menu](../../ui/Menu/): roghchlár naiscseala gloine doiléire
- [Nav](../../ui/Nav/): barra naiscseala trasghléasta snámhach atá ceangailte ag an mbarr
- [NavMenu](../../ui/NavMenu/): barra naiscseala thuas freagrach agus roghchlár drathair soghluaiste
- [LinkMenu](../../ui/LinkMenu/) Clár nasc seachtrach an barra uachtair, ag tacú le deilbhíní ardáin agus le naisc dhíreacha aonair
- [Pop](../../ui/Pop/): comhpháirt éadrom comhairle bhabhla snámhach le héifeacht gloine
- [Scroll](../../ui/Scroll/): coimeasc éadrom le barra scrollaithe fíorúil forleaganach
- [Search](../../ui/Search/): comhpháirt cuardaigh do phainéal comhmand uilíoch (tacaíocht do mhalartú teanga gan uathuathú)
- [DropMenu](../../ui/DropMenu/) Leathnaíonn gníomhartha le cnaipe comhaidreach, tacaíonn le treoracha eochairchláir agus comhábhar scrola
- [DropChoice](../../ui/DropChoice/) Rointe naon-roghnach a aircíonn an rogha reatha le saighead ar an taobh clé
- [DropGrid](../../ui/DropGrid/) Leathnaíonn rointe gáireach a earráint uathoibríoch le cnaipe comhaidreach
- [DropBar](../../ui/DropBar/) Lascann cnipneacha gáireach nach bhfuil áit acu ar an bpéiste isteach i rointe, bunaithe ar leithead an phéiste
- [Select](../../ui/Select/): roghnúnaí íoslódála gloine leachtach (tacaíocht do roghanna a nuashonrú go dinimiciúil)
- [Side](../../ui/Side/): painéal drathair gloine doiléire a sleamhnaíonn amach ar chlé nó ar dheis
- [Tab](../../ui/Tab/): comhpháirt malartaithe cluaisíní (tacaíocht do chúinne coinnléithe gan uaim, nuashonrú cluaisíní agus maireachtántacht)
- [TagFilter](../../ui/TagFilter/) Scagann cáirtí líne ama de réir lipéad
- [Timeline](../../ui/Timeline/): barra taobh líne ama blaggra roinnte de réir bliana agus drathar soghluaiste
- [Toast](../../ui/Toast/): barraí fógraí éadroma stacaíthe (tacaíocht do staid ghnáth agus staid earráide)
- [Toc](../../ui/Toc/): painéal clár ábhair snámhach a leanann scrollú an phríomhábhair agus a chuireann béim air

### Leagan amach ábhair

- [Code](../../ui/Code/): coimeasc éadrom chun cód a thaispeáint agus cóipeáil le haon bhrú
- [H1](../../ui/H1/): ceann teidil lárnaithe le grádán miotail
- [Md](../../ui/Md/): comhpháirt éadrom sábháilte chun Markdown a renderáil (le cnaipe cóipeála do bhloic choda hidreataithe)
- [O](../../ui/O/): fotheideal roinnte le ciorcal gorm

### Aigéid 3T

- [Logo3d](../../ui/Logo3d/): Comhartha 3T ar an bpríomhscáil den láithreáin oifigiúil; tacaíonn sé le sneadha isteach, le hiolú bádach ar an ngríosán agus le hathsheinm ar chliceáil
- [Stage3d](../../ui/Stage3d/): Comhroinnte a shocraíonn idir cainbhás 3T agus íomhá statach i bhfolach
- [Text3d](../../ui/Text3d/): Rindreáil teangle 3T ilteangach
- [TextReveal](../../ui/TextReveal/): Animáil nochtaithe go litreach agus go focalach
- [Word3d](../../ui/Word3d/): Comhartha-focal 3T i gcomhréir leis an icon

### Uirlisí JS glan

- [$i18n](../../ui/$i18n/) Luchálaíonn pacáistí teanga, athraíonn teanga agus déanann sé ascríobh ar athruithe téarmaí; féach ar [rúntí ilteangach](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Athúsáid nod, imeachtaí agus feidhmeanna díláimh
- [ease](../../ui/ease/): Fheidhmeacha éascaíochta, próiméid agus idirleabhair do na hamimálacha
- [key](../../ui/key/): braite ar staid ionchuir méarchláir agus spreagadh rochtana
- [lazyMount](../../ui/lazyMount/): feistíocht mhall ar réimsí radhairc chrosaithe chun léirithe nó modúlacha ardcostais a uaslódáil
- [link](../../ui/link/): bac ar naisc ón bhfoinse chéanna agus marcáil `_blank` do naisc sheachtracha
- [markdown](../../ui/markdown/): bréagnóir Markdown gan rialacha rialta bunaithe ar mheaisín staid agus scagaire sábháilteachta
- [math](../../ui/math/): compordóir TeX go MathML gan rialacha rialta, a uaslódáil de réir mar is gá
- [net](../../ui/net/): Cumasaíonn réamhfhocal API suímh, feidhm aistris agus athghlaoigh earráide HTTP
- [outTap](../../ui/outTap/): éisteacht le cliceálaithe lasmuigh de chomhpháirt
- [router](../../ui/router/) Córais rothlú gasta, luchtú leathanach agus athrú amharc
- [rx](../../ui/rx/): coimeasc fíor-éadrom luachanna freagracha agus síntí díorthaithe
- [scrollHide](../../ui/scrollHide/): folú nuair a scrollaítear síos agus taispeáint nuair a scrollaítear suas
- [scrollSpy](../../ui/scrollSpy/): faireachas scrollaithe ar shuíomh teidil an doiciméid
- [store](../../ui/store/): léamh agus scríobh eochair-luach maireachtánta go háitiúil
- [textFit](../../ui/textFit/): Tomhas ar an gcainbhás as-scran agus oiriúint cineála dinimiciúil meáchain an tseaghair
- [textSegment](../../ui/textSegment/): Roinnt téacs de réir focal agus grafaim
- [wgpu](../../ui/wgpu/): Príomhghnéithe éastaíomha rith WebGPU agus snipéid shader roinnte

## Tástáil agus fíorú

Rith `bun test` i bhfearadh bun an stórais chun an tacar iomlán tástálacha a chur ar siúl, lena n-áirítear:

- `$i18n` aiséistithe ag an am compordaithe, scanadh spleáchais, scaradh teorann eochairfhocal `demo/` agus fíorú `.nt`
- raith oibríochta comhpháirteanna gan chloigeann, bréagnóir Markdown/MathML gan rialacha rialta agus malartú ilteangachais fíor-ama
- tógáil dáileacháin dhá chéim (`dl` -> `pub` -> `add`), próiseas CLI agus tógáil suíomh taispeántais stataigh neamhspleách

## Cumraíocht aistriúcháin

Nuair a ritear `webc tran` nó nuair a thugtar `--tran` isteach i gcomhmand an tógála, úsáidtear [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) chun eochairfhocail `.nt` agus doiciméid a aistriú.

Sampla [i18n.nt](../../i18n.nt) i bhfearadh bun an stórais:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: ainmseoltóir coitianta do fhearadh aistriúcháin le scanadh
- `from`: cód na teanga foinse
- `to`: liosta de chód teanga na sprioc; má fhágtar ar lár é, aistrítear go dtí na teangacha sprioc uile atá ionsuite sa uirlis

Féach [Dokiméad CLI](../../pkg/cli/i18n/zh/README.md) le haghaidh sonraí ar chomhéadan gach fo-phacáiste agus ar thaispeántas iomlán pharaiméadair an líne chomhmand.
