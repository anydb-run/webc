# webc

mfumo wa vipengele vya kitendaji visivyo na fremu pamoja na mnyororo wa zana za ujenzi unaofanya kazi kati ya Web na Lynx.

Kila kijenzi hihifadhi msimbo chanzo, mitindo, neno la lugha nyingi na mlango wa kuangalia mapema katika direktori yake ya kujitegemea; katika hatua ya ujenzi, inaweza kutoa bidhaa halisi za ESM zisizohitaji utegemezi wowote wa npm, ambazo zinaweza kupakuliwa na kurekebishwa moja kwa moja au kuingizwa mtandaoni kwa kutumia `import`.

Kwa kutumia [oxc-parser](https://www.npmjs.com/package/oxc-parser), maitamko ya `$i18n` huandikwa upya wakati wa uundaji kuwa ufikiaji wa kifurushi cha lugha kwa kutumia fahirisi ya nafasi; wakati wa kubadilisha lugha, maandishi ya kiolesura hajasasishwa mahali pake bila kuhitaji kupakia upya ukurasa.

Katika kipindi cha maendeleo, vipande vya maandishi vinapakuliwa kulingana na hitaji kwa kila kipengele na vinatumia sasisho joto; kifurushi cha kujitegemea kinapakuliwa kulingana na hitaji kwa lugha husika kwa kila kipengele; ujenzi wa tovuti nzima unachanganya vipande kwa lugha na kuvihifadhi kama faili za hashi za maudhui, ambazo zinaweza kupakizwa kwenye hifadhi ya vitu au kuandikwa kwenye saraka ya ndani.

## Kusakinisha

Kusakinisha zana ya mstari wa amri kimataifa (inahitaji kwanza kusakinisha [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Matumizi

Unda kipengele, anzisha maoni ya awali ya kituo cha maonyesho, jenga kifurushi cha kujitegemea cha kipengele kwa hatua mbili na ukicheze kwenye mradi unachotumia:

```sh
# Unda muundo wa msingi wa kijenzi kipya
webc new Alert

# Zindua onyesho la mapema la tovuti ya maonyesho ya vijenzi vyote
webc dev

# Zindua uchunguzi wa kipodo cha kijenzi kimoja kilichotengwa (uwezekano wa kuwasha mtiririko wa uchunguzi wa Lynx)
webc dev Copy --lynx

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

## Muundo wa kifurushi

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Zana ya mstari wa amri, inayounganisha ujenzi wa miundo, uchunguzi, utafsiri, ujenzi wa hatua mbili, upakuwa sifuri wa npm na mchakato mzima wa upakiaji wa tovuti
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：`$i18n` kizabishaji cha mti wa muundo wa kinadharia, chakagua utegemezi wa kuingiza na chithibitishaji cha kuzabisha vifurushi vya lugha vya `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Usimamizi wa hali wa lugha nyingi, bati ya jumla inayotumika kati ya mifano, utangazaji kati ya tab na kizindua cha kupakia kwa pande zote mbili wakati wa uendeshaji
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Kiambatisho cha [Rsbuild](https://rsbuild.dev/) na middleware ya tovuti ya maonyesho inayounganisha mipangilio ya ujenzi ya Web na [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): operesheni za asili za nodi za kivinjari, uboreshaji wa mitindo, uunganishaji wa matukio, na vitendaji vya msingi vya ubao wa kukopisha na ukurasa unaoendeshwa kwa njia ya kibunifu
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitivu ya nodi ya ulinganishaji wa pande mbili na kiungio cha nyuzi mbili cha mbele na nyuma kilichotegemea Lynx Element PAPI
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Kikoa cha thamani kinachobadilika cha vitendaji safi na kidogo, pamoja na kanuni za msingi za kutumia na kutoa thamani zinazotokana nazo

## Faida za vipengele

Kila kipengele kiko chini ya `ui/<jina_la_kipengele>/`, kikijumuisha rasilimali zote za utekelezaji na nyaraka:

- `_.js`：Kiingilio kikuu cha kipengele, hutoa kitendakazi cha kupachika `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/) staili, yaliyoandikwa ndani ya upeo wa jina la kundi la kizazi, bila `@import` kuvuka kizazi
- Vigezo vya thamani vilivyotandazwa tabaka moja, vinavyounga mkono uingizaji wa kiolezo cha [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- Hati ya maelezo ya kijenzi, kichwa cha mstari wa kwanza hutumika kuonyesha muhtasari wa kumbukumbu ya tovuti
- `demo/`: Kiingilio huru cha kuangalia mapema, kinapuuza kiotomatiki wakati wa kujenga kifurushi huru cha kupakua

## Vipande vilivyojengewa ndani

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Kadi ya chombo yenye lebo na maelezo ya mistari mingi
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：Kitufe cha kunakili kwa mbofyo mmoja, chenye ujumbe wa hali na urejeshaji wa kiotomatiki
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): chaguzi ya lugha ya kurusha chini
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Kikoa cha mpini cha kutembea kilichobinafsishwa, kinachoelea juu ya maudhui
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：Paneli ya kadi za kubadilisha hali
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：Arifa fupi ya juu, inashikilia kufungwa kiotomatiki, kubadilisha katika mstari, na kubonyeza Esc kumaliza

## Mipangilio ya tafsiri

Unapotekeleza `webc tran` au unapopitisha `--tran` katika amri ya ujenzi, wielelezo vya `.nt` na nyaraka hutafsiriwa kupitia [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Mfano wa `i18n.nt` katika fika mkuu ya hifadhi:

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

Maelezo ya vifaa vya kila kifurushi cha ndani na orodha kamili ya vigezo vya mstari wa amri yanaonekana katika hati za [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
