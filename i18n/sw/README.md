# webc

mfumo wa vipengele vya kitendaji visivyo na fremu pamoja na mnyororo wa zana za ujenzi unaofanya kazi kati ya Web na Lynx.

Kila kijenzi hihifadhi msimbo chanzo, mitindo, neno la lugha nyingi na mlango wa kuangalia mapema katika direktori yake ya kujitegemea; katika hatua ya ujenzi, inaweza kutoa bidhaa halisi za ESM zisizohitaji utegemezi wowote wa npm, ambazo zinaweza kupakuliwa na kurekebishwa moja kwa moja au kuingizwa mtandaoni kwa kutumia `import`.

Kwa kutumia [oxc-parser](https://www.npmjs.com/package/oxc-parser), maitamko ya `$i18n` huandikwa upya wakati wa uundaji kuwa ufikiaji wa kifurushi cha lugha kwa kutumia fahirisi ya nafasi; wakati wa kubadilisha lugha, maandishi ya kiolesura hajasasishwa mahali pake bila kuhitaji kupakia upya ukurasa.

Katika kipindi cha maendeleo, vipande vya maandishi vinapakuliwa kulingana na hitaji kwa kila kipengele na vinatumia sasisho joto; kifurushi cha kujitegemea kinapakuliwa kulingana na hitaji kwa lugha husika kwa kila kipengele; ujenzi wa tovuti nzima unachanganya vipande kwa lugha na kuvihifadhi kama faili za hashi za maudhui, ambazo zinaweza kupakizwa kwenye hifadhi ya vitu au kuandikwa kwenye saraka ya ndani.

## Mwongozo wa Maendeleo

- Mchakato wa Maendeleo ya Vipengele: usanifu wa kutumia upya wa tabaka nne, uundaji wa scaffolding, uandishi wa mantiki na mchakato wa ukaguzi
- Kanuni za Mtindo na Usawazishaji Usio na Ukomo: mfumo wa msingi wa `Lg`/`Bg`/`Btn`, kuzuia mgongano wa majina ya class na kanuni za Kioo la Kimiminika
- Mwongozo wa Uandishi na Urekebishaji wa Majaribio: kuangalia bila backend, sasisho la joto na orodha ya ukaguzi wa kivinjari
- Kanuni za Lugha Nyingi na Hati za Wakati wa Kutunganya: muundo wa viambato, makro ya `$i18n`, kusasisha kwa kutegemea vyanzo vya data vinavyobadilika na tafsiri
- Mwongozo wa Urekebishaji wa Lynx Kati ya Majukwaa: uunganishaji wa vitendo vya msingi vya majukwaa mawili, usawazishaji wa kiotomatiki wa CSS, SSE hot reload na kuangalia kwenye kompyuta ya mezani/kipimo halisi

## Kusakinisha

Kusakinisha zana ya mstari wa amri kimataifa (inahitaji kwanza kusakinisha [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Unapokuwa ukifanya maendeleo kwenye msimbo wa chanzo wa hifadhi hii, baada ya kusakinisha viambatisho unaweza kuitumia kwa haraka kupitia skripti:

```sh
bun i
bun dev
bun test
```

## Matumizi

Unda kipengele, anzisha maoni ya awali ya kituo cha maonyesho, jenga kifurushi cha kujitegemea cha kipengele kwa hatua mbili na ukicheze kwenye mradi unachotumia:

```sh
# Unda muundo wa msingi wa kijenzi kipya
webc new Alert

# Zindua kuangalia tovuti ya maonyesho ya vipengele vyote (fungua http://127.0.0.1:3000)
webc dev

# Zindua urekebishaji wa kipengele kimoja kilichotengwa (fungua http://127.0.0.1:3000)
webc dev Copy

# Zindua mtiririko wa ujenzi na urekebishaji wa wakati halisi wa Web + Lynx
webc dev Copy --lynx

# Fungua pamoja dirisha la Lynxtron la mezani na uweke hot reload kwenye kazi
webc dev Copy --desktop

# Jenga na uangalie mtandaoni tovuti huru ya maonyesho ya kimiminika
webc site --preview

# Hatua ya kwanza: Jenga kipengele kinachopakuliwa, chenye uwezo wa kusoma na kisichotegemea npm hata kidogo, kisha kiweke katika dist/dl
webc dl

# Hatua ya pili: Kutengeneza marejeo ya URL ya mtandaoni na kifurushi cha tabaka mbili cha ushashe wa npm kutoka dist/dl hadi dist/pub
webc pub

# Kupakua vipengele na utegemezi wake kutoka CDN au saraka ya ndani kwa npm hadi kwenye src/ui (bila kubadilisha package.json)
webc add Copy Toast -o src/ui

# Jenga kifurushi cha lugha cha hashi ya rasilimali za uzalishaji na maudhui ya tovuti nzima
webc build --target all
```

Pia unaweza kuingiza moja kwa moja bidhaa iliyotengenezwa katika hatua ya pili kupitia URL ya mtandaoni kwenye kivinjari au msimbo wa upande wa mbele:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Kuangalia na kurekebisha Lynx

Baada ya kutekeleza `webc dev <jina la kipengele> --lynx`, terminal itaanzisha kwa wakati mmoja huduma ya maendeleo ya Web na huduma ya Lynx bundle:

- `http://127.0.0.1:3000` ni ukurasa wa kuangalia wa Web wa kipengele hiki; unaweza kuufungua moja kwa moja kwenye kivinjari ili kulinganisha mitindo na mwingiliano.
- `http://127.0.0.1:3001/main.lynx.bundle` ni faili ya binary iliyotengenezwa mahsusi kwa injini ya asili ya Lynx ya kuonyesha; kivinjari cha kawaida kitaipeleka moja kwa moja, hivyo lazima kifungwe na chombo cha Lynx ili kuangalia:
  - Lynxtron ya mezani (inaunga mkono kusasisha kiotomatiki kupitia njia ya SSE `/_webc_reload`; chanzo cha kuingilia cha host kipo katika [main.js](../../desktop/lynxtron/main.js)):
    - Kabla ya kuitumia kwa mara ya kwanza, kwanza sakinisha viambatisho vya host ya mezani: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Baadaye, tekeleza moja kwa moja `webc dev Copy --desktop` (au tekeleza `bun dev Copy --desktop` ndani ya hifadhi) ili kufungua dirisha la mezani kiotomatiki
    - Ikiwa huduma ya `--lynx` tayari inafanya kazi, unaweza pia kuizindua na kuunganisha kwa mikono: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer kwenye simu au kifaa cha kuigiza: fungua anwani ya mtandao wa ndani iliyochapishwa pamoja na terminal `http://<anwani ya IP ya mtandao wa ndani>:3001/main.lynx.bundle` (simu halisi haiwezi kutumia `127.0.0.1`), au ubadilishe anwani hiyo kuwa msimbo wa QR ili kuuskeni na kuangalia.
- Unapojenga kwa lengo la `lynx`, mfululizo wa zana utaapakia adapter kiotomatiki kulingana na lengo, utaweka upya kifupi cha `inset` kuwa mipangilio ya pande nne na utaondoa `-webkit-*` ambazo Lynx haiizii, sifa za kuimarisha Web hatua kwa hatua pamoja na chaguzi za `:focus-within` / `::-webkit-*`, hivyo kuzalisha kifurushi bila onyo; tafadhali angalia [Mwongozo wa Urekebishaji wa Lynx Kati ya Majukwaa](./lynx.md) kwa maelezo zaidi.

## Muundo wa kifurushi

- [@webc.site/cli](../../pkg/cli/): zana ya mstari wa amri iliyojumuisha scaffolding, urekebishaji, tafsiri, ujenzi wa hatua mbili, kupakua bila npm na mchakato wa kufunga tovuti nzima
- [@webc.site/compile](../../pkg/compile/): kitaliya cha mti wa muundo wa kimantiki cha `$i18n`, chakapua viambatisho vya kuingiza na chaguzi ya kuthibitisha ukuzaji wa kifurushi cha lugha cha `.nt`
- [@webc.site/i18n](../../pkg/i18n/): usimamizi wa hali ya lugha nyingi, busi ya jumla inayovuka mifano, utangazaji kati ya tab na mpakiaji wa wakati wa utekelezaji wa majukwaa mawili
- [@webc.site/rsbuild](../../pkg/rsbuild/): kiambatisho cha [Rsbuild](https://rsbuild.dev/) kilichounganisha mipangilio ya ujenzi ya Web na [Lynx](https://lynxjs.org/), adapter inayopakia kiotomatiki kulingana na lengo, chakapua cha kuendana kwa Lynx CSS na middleware ya tovuti ya maonyesho
- [@webc.site/web](../../pkg/web/): vitendo vya msingi vya nodi za kivinjari vilivyojengwa juu ya `classList`, `<button>` ya asili, `AbortController` na usikilizaji usioamshaji, pamoja na ubao wa ukataji na mistari ya kuzungusha ya kidijitali
- [@webc.site/lynx](../../pkg/lynx/): vitendo vya msingi vya nodi vilivyoendelezwa kwa kutumia Lynx Element PAPI ili kuendeleza pande mbili (vikiwemo uunganishaji wa madarasa ya hali ya pande mbili) na kiungo cha nyuzi mbili kati ya mbele na nyuma

## Faida za vipengele

- `ui/<jina la moduli>/`: moduli zote za daraja la kwanza zinazoweza kurejelewa na kupakuliwa kivyake zimepangwa kwa mpangilio katika [ui/](../../ui/):
  - Aidha za JS tupu (zinaitwa kwa mtindo wa camelCase mdogo, kama vile [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): zinauwa faili za `_.js` na `i18n/<lugha>/README.md` pekee, bila `_.styl` wala `demo/`; unaweza kuangalia moja kwa moja jinsi ya kuzisakinisha na maagizo kwenye tovuti ya maonyesho
  - Mitindo ya msingi (`Lg`, `Bg`, `Btn`): faili ya `_.js` huagiza tu `_.styl` yake pamoja na mitindo ya msingi inayohitajika, bila kutegemea `@webc.site/web`
  - Vipengele vya mwingiliano na mpangilio (vinaitwa kwa mtindo wa CamelCase kubwa): vikiwa na `_.js`, `_.styl`, `i18n/<lugha>/README.md` na `demo/`; vinatoa kiolesura cha kufungia cha utendaji tupu `(dom, ...args) => unmount`
  - Vigezo vya thamani vilivyotandazwa tabaka moja, vinavyounga mkono uingizaji wa kiolezo cha [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: ni sehemu ya kuingilia ili kuangalia kivyake; inapojengwa kifurushi huru cha kupakuliwa, inapuuzwa kiotomatiki. Moduli za JS tupu hazitoi maonyesho
- `site/`: ni tabaka la kuunganisha tovuti ya maonyesho ya vipengele; angalia [site/](../../site/). Inaisha tu na routing, uchukuzi wa data wa `/ls` na `/doc`, pamoja na muundo wa msingi wa ukurasa; mwingiliano na hali ya jumla zote hutumiwa tena kutoka `ui/`

## Vipande vilivyojengewa ndani

### Mitindo ya msingi

- [Bg](../../ui/Bg/): mandhari ya kitambaa cha hariri isiyo na uunganisho yenye mwanga laini
- [Btn](../../ui/Btn/): mfumo uliounganishwa wa vitufe vya Kioo la Kimiminika
- [Lg](../../ui/Lg/): nyenzo za msingi na alama za usanifu za Kioo la Kimiminika

### Vipengele vya mwingiliano

- [Back](../../ui/Back/): kitufe cha kurudi kilicho duaradufu na kimefanywa kwa kioo chenye ukungu
- [Box](../../ui/Box/): kisanduku cha kutoroka cha modal (kinaunga mkono jopo la kufunika, kitufe cha kufunga na kufunga kwa Esc)
- [Card](../../ui/Card/): kadi na orodha za kioo chenye ukungu zisizo na uunganisho
- [Copy](../../ui/Copy/): kipengele cha kitufe cha ikoni cha kunakili kwa kubofya mara moja (kina taarifa ya bubbu na kurejesha kiotomatiki)
- [I18n](../../ui/I18n/): kitufe cha kubadilisha lugha na dirisha la kutoroka la kuchagua kwa kuzungusha kwa kidijitali
- [Nav](../../ui/Nav/): upau wa kuelekeza ulio wazi, unaosogea na kushikama juu
- [Pop](../../ui/Pop/): kipengele kidogo cha taarifa cha bubbu kinachosogea chenye muundo wa kioo
- [Scroll](../../ui/Scroll/): chombo kidogo cha mistari ya kuzungusha ya kidijitali inayovuka pande zote mbili
- [Search](../../ui/Search/): kipengele cha kutafuta kwenye paneli ya amri ya jumla (kinaunga mkono kubadilisha lugha bila kusasisha ukurasa)
- [Select](../../ui/Select/): chaguzi inayoshuka ya Kioo la Kimiminika (inaunga mkono kusasisha chaguo kiotomatiki)
- [Tab](../../ui/Tab/): kipengele cha kubadilisha tab (kinaunga mkono pembe zilizochongwa zisizo na uunganisho na kuhifadhi hali)
- [Toast](../../ui/Toast/): upau mwepesi wa taarifa unaojilaza (unaunga mkono hali za kawaida na za hitilafu)

### Mpangilio wa maudhui

- [Code](../../ui/Code/): chombo cha kuonyesha msimbo wenye rangi nyepesi na kunakili kwa kubofya mara moja
- [H1](../../ui/H1/): kichwa cha kati chenye mabadiliko ya rangi ya metali
- [Md](../../ui/Md/): kipengele kidogo na salama cha kuonyesha Markdown
- [O](../../ui/O/): kichwa kidogo cha sehemu chenye pete ya bluu

### Aidha za JS tupu

- [key](../../ui/key/): kutathmini hali ya uingizaji wa kibodi na kuamsha kwa ajili ya upatikanaji
- [outTap](../../ui/outTap/): kusikiliza mikono iliyobonyeza nje ya elementi
- [route](../../ui/route/): routing nyepesi ya ukurasa mmoja inayotumia History API
- [rx](../../ui/rx/): chombo rahisi cha thamani zinazotegemea mabadiliko na usajili wa thamani zinazotokana nazo
- [scrollHide](../../ui/scrollHide/): kuficha unapozungusha chini na kuonyesha unapozungusha juu
- [store](../../ui/store/): kuandika na kusoma thamani za ufunguo kwa uhifadhi wa ndani

## Majaribio na uthibitishaji

Ukitumia `bun test` katika fahirisi kuu ya hifadhi, utaweza kutekeleza seti kamili ya majaribio inayohusisha:

- kuandika upya kwa `$i18n` wakati wa kutunganya, kuchanganua viambatisho na kuthibitisha `.nt`
- utekelezaji wa vipengele visivyo na kichwa vya Web na Lynx (ikiwemo kubadilisha lugha kati ya threads na kuhifadhi class za hali)
- ukaguzi wa kuzalisha `main.lynx.bundle` ya Lynx bila onyo kwa vipengele vyote vya `ui/`
- uundaji wa usambazaji wa hatua mbili (`dl` -> `pub` -> `add`), mchakato wa CLI na uundaji wa tovuti huru ya maonyesho ya kimiminika

## Mipangilio ya tafsiri

Unapotekeleza `webc tran` au unapopitisha `--tran` katika amri ya ujenzi, wielelezo vya `.nt` na nyaraka hutafsiriwa kupitia [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Mfano wa [i18n.nt](../../i18n.nt) kwenye kilele cha hifadhi:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: kijalizo cha fika zitakazochunguzwa na kutafsiriwa
- `from`: msimbo wa lugha ya asili
- `to`: orodha ya misimbo ya lugha malengo; ikiwa haikutajwi, hutafsiriwa kwa lugha zote malengo zilizojengwa ndani ya zana

Tafadhali angalia [Hati ya CLI](../../pkg/cli/i18n/zh/README.md) kwa maelezo ya kiolesura cha kila kifurushi na orodha kamili ya vigezo vya mstari wa amri.
