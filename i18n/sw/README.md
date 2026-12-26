# webc

Mfumo wa vipengele vya Web wa function bila framework na mfululizo wa zana za kujenga.

Kila kipengele hupandwa kwa folder iliyo pekee ambayo ina msimburi, mtindo, maneno ya lugha nyingi na kuingia kwa preview; hatua ya kujenga inaruhusu kutoa bidhaa za ESM asilia zenye utegemezi sifuri wa npm, zinazoweza kushikwa na kubadilishwa moja kwa moja au `import` kwa URL ya mtandaoni.

Inaegemea [oxc-parser](https://www.npmjs.com/package/oxc-parser) ili kubadilisha vitungi vya `$i18n` wakati wa kugusa; wakati wa kuanzisha, maneno yanapatikana kwa jina la kitufe; wakati wa kutolea, maneno yanapatikana kwa kiungo cha orodha; kubadilisha lugua hufufuta maandishi ya kiolezo mahali halaulo bila kusanisha upya ukurasa.

Wakati wa maendeleo, maneno hubikwa kwa kipengele kwa mahitaji na hot-reload inasaidiwa; package iliyojitolewa na demo za vipengele hubikwa kwa vipengele kwa mahitaji kwa lazy-load seti za lugha zinazohusika; maandishi kuu ya tovuti yote huunganyika kwa lugha kuwa faili ya content-hash, na unaweza kufuta kwa object storage au kufuta kwenye folder ya ndani.

## Mwongozo wa Maendeleo

- [Mchakato wa Maendeleo ya Vipengele](./dev.md): muundo wa uthibitishaji wa tabaka nne, kuundwa kwa scaffolding, kuandika la logic na mchakato wa kupokea
- [Mtindo na Mipangilio ya Seamless](./styl.md): mfumo wa msingi wa `Lg`/`Bg`/`Btn`, kupambana na vikwazo vya majina ya class na mipangilio ya glass ya kinyesi
- [Mwongozo wa Kuandika na Kurekebisha Demo](./demo.md): preview bila backend, lugha nyingi kwa mahitaji, hot-reload na orodha ya kupokea kwenye kivinjari
- [Mipangilio ya Lugha Nyingi na Utatuzi Wakati wa Compilation](./i18n.md): muundo wa maneno, macro ya `$i18n`, refresh ya responsive ya chanzo cha data ya dynamic na tafsiri

## Kusindikiza

Kusindikiza zana ya command-line kwa upeo wa dunia (lazima kwanza kusindikiza [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Ukifanya maendeleo kwenye msimburi wa repo hii, baada ya kusindikiza dependencies unaweza kuteleza kwa script:

```sh
bun i
bun dev
bun test
```

## Matumizi

Kuunda kipengele, kuanzisha preview ya tovuti ya onyesho, kujenga kwa hatua mbili package ya kipengele iliyo pekee na kushika kwenye projekti inayotumia:

```sh
# Kuunda scaffolding mpya ya kipengele
webc new Alert

# Kuanzisha preview ya tovuti ya onyesho ya vipengele vyote (kufikia kwenye kivinjari http://127.0.0.1:3000)
webc dev

# Kuanzisha kurekebisha kwa uwepo wa kipengele kimoja (kufikia kwenye kivinjari http://127.0.0.1:3000)
webc dev Copy

# Kujenga na ku-onyesha kwenye local tovuti ya onyesho ya static iliyo pekee (HTML + Islands + seti ya lugha ya demo kwa lazy-load)
webc site --preview

# Hatua ya kwanza: Kujenga vipengele vinavyoweza kufungwa, bila utegemezi wa npm, vinavyoweza kushikwa kwenye dist/dl
webc dl

# Hatua ya pili: Kutoka dist/dl kujenga bidhaa ya tabaka mbili (URL ya mtandaoni na npm publish) kwenye dist/pub
webc pub

# Hakisha komponenti na vifaa vyake vinavyohitajika kutoka CDN au directory ya ndani kuelekea ext/webc bila npm (hatabadilishi package.json)
webc add Copy Toast
```

Unaweza pia kuingiza moja kwa moja katika kivinjari au msimbo wa mbele bidhaa za kujenga za hatua ya pili kupitia URL ya mtandaoni (vipengele vya mtindo safi vinaingizwa kwa athari pekee):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Muundo wa Package

- [@webc.site/3d](../../pkg/3d/)：Kikunja cha shader ya WGSL, kikaza cha Rspack na zana ya msingi cha ukaguzi wa WebGPU, angalia [nyaraka ya zana za 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Zana ya command-line, inayounganisha scaffolding, kurekebisha, tafsiri, kujenga kwa hatua mbili, kushika bila npm na mchakato wa ku-jenga tovuti ya static
- [@webc.site/compile](../../pkg/compile/): Compiler ya `$i18n` abstract syntax tree, scanner ya dependencies za ku-futa, na validator ya kujenga seti ya lugha ya `.nt`
- Mkokotoaji wa violezo vya Pug, unaozalisha vitendakazi vya uonyeshaji wa HTML upande wa seva na moduli ya DOM ya nyongeza upande wa kivinjari
- [@webc.site/rsbuild](../../pkg/rsbuild/): Plugin ya [Rsbuild](https://rsbuild.dev/) inayounganisha validation ya Stylus, public boot generator na `$i18n` compilation transform
- [@webc.site/site](../../pkg/site/): Injini ya tovuti thabiti na programu za maonyesho, inayojenga kwa Pug na Markdown, ona[kipengele cha kujenga tovuti](../../pkg/site/i18n/zh/README.md) kwa maelezo zaidi

## Folder ya Vipengele

- `ui/<jina la moduli>/`: Moduli zote zinazoweza kutumwa na kushikwa kwa upeo wa kwanza ziko chini ya [ui/](../../ui/):
  - Zana za JS safi (jina la paka-dogo, kama [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), n.k.): kwa chaguo-msingi inajumuisha `_.js` na `i18n/<lugha>/README.md` tu (moduli zinazohitaji jaribio la kiutendaji kama `dom` zinaweza kuzaa na `demo/`), hakuna `_.styl`
  - Vipengele vya mtindo wa msingi (aina ya `style`, jina la PascalCase): vina `_.styl` na kuingilia la athari-maambile `_.js` isiyo na usafirishaji wa JS yoyote (inaingiza mitindo yake yenyewe na mitindo ya msingi inayotegemea), na kurejeshwa moja kwa moja kwa njia ya `import 'https://.../Load.js'`
  - Vipengele vya mwingiliano na mpangilio (aina ya `ui`, jina la PascalCase): vina `_.js`, `_.styl`, `i18n/<lugha>/README.md` na `demo/`, na kusafirisha kiolesura cha kuunganisha cha vitendaji safi
  - `i18n/<lugha>/_.nt`: Maneno ya key-value kwa tabaka moja la mstari, yanayotumia [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
  - `demo/`: Kuingia kwa preview iliyo pekee na maneno ya `demo/i18n/<lugha>/_.nt` ya demo pekee; wakati kujenga package ya vipengele `dl`/`pub` na seti ya lugha ya tovuti kuu, hupelekwa pekeo kwa kiasi na huingizwi kwenye ukurasa mkuu
- `site/`: Tabaka la ku-jenga tovuti ya onyesho ya vipengele, tazama [site/](../../site/), inayotegemea [site.nt](../../site/site.nt) na Pug templates kujenga mfumo wa tovuti yote na islands za mwingiliano

## Vipengele Vijengwa Ndani

### Mifumo ya Msingi

- [Badge](../../ui/Badge/): Badge ya glass ya kinyesi
- [Bg](../../ui/Bg/): Nafasi ya canvas ya unyevu wa mzingo wa silika seamless
- [Btn](../../ui/Btn/): Mfumo wa pumbe sawa ya glass ya kinyesi
- [DocGrid](../../ui/DocGrid/)：Mifumo ya gridi ya nyaraka yenye safu mbili na tatu
- [Hero](../../ui/Hero/)：Mfano wa mpangilio wa sehemu ya kwanza ya ukurasa wa mwanzo unaojilinda
- [Lg](../../ui/Lg/): Sifa ya msingi ya glass ya kinyesi na design tokens
- [Load](../../ui/Load/): Mchoro wa mzunguko wa kupakia wa CSS safi na chombo cha nafasi

### Vipengele vya Mwingiliano

- [Bar](../../ui/Bar/) Mwongozo wa mkakati wa kuingia wa juu unaonekana baada ya muda fulani
- [Back](../../ui/Back/): Pumbe ya kurudi ya frosted glass iliyozunguka
- [Box](../../ui/Box/): Modal popup (inayotumia mask, pumbe ya kufunga na Esc kufunga)
- [BoxMd](../../ui/BoxMd/) Kuonyesha hati za Markdown kwa lugha nyingi kwenye dirisha la pop-up
- [Auth](../../ui/Auth/) Kusimamia mazungumzo ya akaunti nyingi, kuunganisha barua pepe, simu, uingizaji wa wa tatu, usajili na kurejesha nywila kama inavyohitajika
- [Captcha](../../ui/Captcha/) Unganisha captcha ya kubofya kupitia callback; inaunga na embed, popup na demo ya nje ya mtandao
- [Captcha.api](../../ui/Captcha.api/) Unganisha captcha kupitia HTTP ya binary; pamoja na mfano wa server ya Bun
- [Card](../../ui/Card/): Kadi na orodha za frosted glass seamless
- [CmdTab](../../ui/CmdTab/)：Kizunguzungu cha kubadilisha kati ya tabu za mstari wa amri na chanzo cha usakinishaji
- [Copy](../../ui/Copy/)：Kipengele cha kitufe cha ikoni cha kunakili kwa kubonyeza mara moja (kinachojumuisha ujumbe wa bubbu na kurejesha kiotomatiki)
- [Http404](../../ui/Http404/) Kutoa ukurasa wa 404 unaoingiliwa na kiungo cha kurudi
- [I18n](../../ui/I18n/)：Kitufe cha kubadilisha lugha nyingi na dirisha la pop-up la kuchagua kwa kutumia kuteleza kwa kubuni
- [Input](../../ui/Input/)：Bao la kuingiza la kioo cha kimiminika lenye lebo inayoelea (linalounga mkono RTL na hali ya hitilafu)
- [InputCode](../../ui/InputCode/) Kutuma neno la uthibitishaji na kusimamia hesabu ya muda ya kutuma upya kwa akaunti
- [InputPassword](../../ui/InputPassword/) Sanduku ya kuingiza nywila inaweza kubadilisha kuonyesha na kuficha
- [Menu](../../ui/Menu/)：Menyu ya kuelekea ya ukuta wa pembeni yenye kioo cha kung'aa
- [Nav](../../ui/Nav/)：Bari ya kuelekea inayoelea na kushikilia juu
- [NavMenu](../../ui/NavMenu/)：Bari ya kuelekea ya juu inayobadilika kulingana na kifaa na menyu ya kioo kinachovutwa kwenye kifaa cha miguu
- [LinkMenu](../../ui/LinkMenu/) Menyu ya viungo vya nje ya baa ya juu, inayunga picha za majukwaa na kuingia moja kwa moja kwa kiungo kimoja
- [Pop](../../ui/Pop/)：Kipengele kidogo cha ujumbe wa bubbu unaoelea wenye kioo
- [Scroll](../../ui/Scroll/)：Kizunguzungu kidogo cha mistari ya kuteleza inayovuka kwa kubuni
- [Search](../../ui/Search/)：Kipengele cha kutafuta kwenye paneli ya amri ya jumla (kinachounga mkono kubadilisha lugha bila kufifia upya)
- [DropMenu](../../ui/DropMenu/) Kutumia kitufe cha pembetatu kufungua vitendo, inaruhusu usafiri wa klachi na kikao cha kugeuka
- [DropChoice](../../ui/DropChoice/) Menyu ya kupunguza ya kuchagua moja ambayo inatumia mshupuu wa kushoto kuonyesha chaguo halipo
- [DropGrid](../../ui/DropGrid/) Kutumia kitufe cha pembetatu kufungua menyu ya ikoni zilizopangwa kwa kifizikati
- [DropBar](../../ui/DropBar/) Kufunga vitufe vya ikoni visivisai kwenye menyu kulingana na upana wa mstari
- [Select](../../ui/Select/)：Chaguzi inayoshuka ya kioo cha kimiminika (inayounga mkono kusasisha chaguo kwa dinamikali)
- [Side](../../ui/Side/)：Paneli za kioo cha kung'aa zinazotoka upande wa kushoto na kulia
- [Tab](../../ui/Tab/)：Kipengele cha kubadilisha tabu (kinachounga mkono pembe zilizochongwa bila mipaka, kuisasisha tabu na kuhifadhi hali)
- [TagFilter](../../ui/TagFilter/) Kusaga kadi za ratiba-kati kwa lebo
- [Timeline](../../ui/Timeline/)：Ukuta wa pembeni wa mstari wa wakati wa blogi uliogawanywa kwa miaka na kioo kinachovutwa kwenye kifaa cha miguu
- [Toast](../../ui/Toast/)：Mstari wa ujumbe uliochanganyikana na ulioepuka (unaounga mkono hali ya kawaida na ya hitilafu)
- [Toc](../../ui/Toc/)：Paneli ya orodha inayoelea inayofuata maandishi na kuangazia vipengele wakati wa kuteleza

### Mpangilio wa maudhui

- [Code](../../ui/Code/)：Kizunguzungu cha kuonyesha msimbo wenye rangi nyepesi na kitufe cha kunakili kwa kubonyeza mara moja
- [H1](../../ui/H1/)：Kichwa cha kati chenye mabadiliko ya rangi ya metali
- [Md](../../ui/Md/)：Kipengele kidogo na salama cha kuonyesha Markdown (kikijumuisha kitufe cha kunakili kwa sehemu za msimbo zilizounganishwa)
- [O](../../ui/O/)：Kichwa kidogo cha sehemu chenye duara la bluu

### Samanu za 3D

- [Logo3d](../../ui/Logo3d/)：Alama ya 3D ya ukurasa wa mwanzo wa tovuti rasmi, inaruhusu kuingia kwa kukata kwa mwelekeo, kujilukua kwa kubebwa na kucheza upya kwa kubofya
- [Stage3d](../../ui/Stage3d/)：Kipangilio cha kubadilisha kati ya kivuli cha 3D na picha ya kumbukumbu ya kudumu
- [Text3d](../../ui/Text3d/)：Kuongeza maandishi ya 3D kwa lugha nyingi
- [TextReveal](../../ui/TextReveal/)：Simulizi ya kuonekana kwa herufi kwa herufi na neno kwa neno
- [Word3d](../../ui/Word3d/)：Alama ya neno la 3D linalolingana na aikoni

### Zana za JS tupu

- [$i18n](../../ui/$i18n/) Kupakia kifurushi cha lugha, kubadilisha lugha na kusubiri mabadiliko ya vipengele; ona [mazingira ya wakati wa kutekeleza ya lugha nyingi](../../ui/$i18n/i18n/zh/README.md) kwa maelezo zaidi.

- [dom](../../ui/dom/) Kutumia tena viungo, matukio na vitendaji vya kuondoa
- [ease](../../ui/ease/)：Msawo wa simulizi, kupima katikati na kazi za utulivu
- [key](../../ui/key/)：Kutambua hali ya uingizaji wa kibodi na kuzindua kwa njia inayoweza kufikiwa
- [lazyMount](../../ui/lazyMount/)：Kuweka kwa kuchelewa kwa maonyesho au moduli zinazotumia rasilimali nyingi kwa kutumia cross-viewport
- [link](../../ui/link/)：Kuzuia viungo vya tovuti hiyo hiyo na kuweka alama ya `_blank` kwenye viungo vya nje
- [markdown](../../ui/markdown/)：Changanuzi cha Markdown chenye mashine ya hali isiyo na regex na kichujio cha usalama
- [math](../../ui/math/)：Kikabaila cha TeX hadi MathML kinachopakia kwa mujibu wa hitaji na kisitumii regex
- [net](../../ui/net/): Kusanidi kiambishi cha API cha tovuti, vitendaji vya uhamishaji na kurudi kwa makosa ya HTTP
- [outTap](../../ui/outTap/)：Kusikiliza mibonyezo nje ya kipengele
- [router](../../ui/router/) Kushughulikia upangaji wa kando ya mteja, kupakia ukurasa na kubadilisha maoni
- [rx](../../ui/rx/)：Kizunguzungu kidogo cha thamani zinazobadilika na usajili wa thamani zinazotokana nazo
- [scrollHide](../../ui/scrollHide/)：Kuficha wakati wa kuteleza chini na kuonyesha wakati wa kuteleza juu
- [scrollSpy](../../ui/scrollSpy/)：Kusikiliza mabadiliko ya mahali pa vichwa vya nyaraka wakati wa kuteleza
- [store](../../ui/store/)：Kusoma na kuandika thamani na ufunguo kwa njia ya kudumu ndani ya kifaa
- [textFit](../../ui/textFit/)：Kupima kivuli cha nje ya skrini na kurekebisha ukubwa wa herufi kwa hali inayobadilika
- [textSegment](../../ui/textSegment/)：Kugawanya maandishi kwa maneno na herufi
- [wgpu](../../ui/wgpu/)：Vyanzo vya msingi ya WebGPU nyepesi na vipande vya shader vilivyoshirikiwa

## Majaribio na uthibitishaji

Kwa kutekeleza `bun test` katika fahirisi kuu ya ghala, unaweza kuendesha mkusanyiko kamili wa majaribio unaojumuisha:

- `$i18n` ya kuandika upya wakati wa ukabailaji, ukaguzi wa viambatisho, kutenganisha mipaka ya vigezo vya `demo/` na uthibitishaji wa `.nt`
- Uendeshaji wa vipengele visivyo na kichwa, vichanganuzi vya Markdown/MathML visitumii regex na kubadilisha lugha nyingi moja kwa moja
- Ujenzi wa usambazaji wa hatua mbili (`dl` -> `pub` -> `add`), mchakato wa CLI na ujenzi wa tovuti huru ya maonyesho ya kimiminika

## Mipangilio ya tafsiri

Unapotekeleza `webc tran` au unapopitisha `--tran` katika amri ya ujenzi, tumia [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) kutafsiri vigezo vya `.nt` na nyaraka.

Mfano wa [i18n.nt](../../i18n.nt) katika fahirisi kuu ya ghala:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：Kijalizo cha fahirisi ya kufanyiwa ukaguzi wa tafsiri
- `from`：Msimbo wa lugha ya asili
- `to`：Orodha ya misimbo ya lugha malengo; ikiwa haijatolewa, tafsiri hufanywa kwa lugha zote malengo zilizojengwa ndani ya zana

Kwa maelezo ya kiolesura cha kila kifurushi na orodha kamili ya vigezo vya mstari wa amri, tazama [Mwongozo wa CLI](../../pkg/cli/i18n/zh/README.md).
