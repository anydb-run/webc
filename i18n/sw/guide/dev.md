# Mtiririko wa Uundaji wa Vipengele

Muundo wa tabaka nne za vipengele vinavyotumika tena na mzunguko kamili wa maendeleo.

## 1. Tabaka na Kutumia Tena Msimbo wa Pamoja

- Tabaka la vitu vya msingi vya jukwaa [pkg/](../../../pkg/): inahifadhi kompila, vitu vya msingi vya wakati wa utekelezaji na zana za ujenzi; haina mada za kuonekana wala mantiki ya biashara
- Tabaka la zana za JS tupu（`ui/<name>/`，jina la camelCase ndogo, kama [dom](../../../ui/dom/)、[key](../../../ui/key/)、[lazyMount](../../../ui/lazyMount/)、[link](../../../ui/link/)、[outTap](../../../ui/outTap/)、[router](../../../ui/router/)、[rx](../../../ui/rx/)、[scrollHide](../../../ui/scrollHide/)、[scrollSpy](../../../ui/scrollSpy/)、[store](../../../ui/store/)）: inahifadhi tabia za JS tupu na mantiki ya zana zinazorejelezwa kati ya vipengele; hainajumuishi `_.styl` wala `demo/`, na inaweza kushiriki kama moduli ya daraja la kwanza katika `webc add` na kuingizwa kama faili moja kupitia CDN. Katika tovuti ya maonyesho inapangwa kulingana na matumizi katika makundi kama «Skripti Tupu» au «Ombi na Ueneza» n.k.
- Safu ya vipengele vya msingi vya mtindo (kikundi cha `style`, jina kwa CamelCase): kama [Lg](../../../ui/Lg/) (vigezo vya usanifu na muundo wa kioo), [Bg](../../../ui/Bg/) (mandharinyuma ya kanvasi isiyo na mshono), [Btn](../../../ui/Btn/) (mfumo wa vitufe uliowekwa sawa), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` haina uagizaji wowote wa JS, inatumika tu kuingiza athari za ziada za `_.styl` yake na vipengele vya msingi vya mtindo
- Tabaka la vipengele vya kuingiliana na mawasiliano (aina ya `ui`, jina la kameeli-kubwa): hutumia tena vipengele vya mandhari za msingi na moduli za zana za JS safu, hutoa iface ya kuunganisha ya kazi safu na kurudisha kibali cha kufuta au seti ya udhibiti (ikiwa tuple linalojumuisha vitufe vya kudhibiti vingi, `unmount` ipangwe mwisho; vitu 4+ vionyeshe seti ya kuoanishwa)
- Tabaka la kuunganisha tovuti ya onyesho [site/](../../../site/): huwa na mipangilio ya kurasa [site.nt](../../../site/site.nt), kizima cha Pug na skripti ya kuanza; hudhibiti za jumla, vitendo vya msingi na usawazishaji zote zihamishwe kwenye `ui/` au `pkg/`
- Mpangilio wa pamoja wa maonyesho [ui/_demo/](../../../ui/_demo/): faida yenye kiambishi cha `_` hutumika na `demo/` ya vipengele kurejea kazi za kuzalisha data ya mfano na mitindo ya pamoja ya mpangilio（kama `.DemoRow`、`.DemoCol`、`.DemoMsg`）; mchakato wa kutafsiri na kusambaza hupuuza kwa kiasi cha kimojawazo faida zenye kiambishi cha chini

## 2. Zana za Kuanzisha na Mipangilio ya Directory

- Kabla ya kuanzisha, angalia vipengele vilivyopo [ui/](../../../ui/) na [Indeksi ya Vipengele](../README.md#内置组件); uwezo wa msingi unaoweza kutumika tena upendelewe kutumika tena au kupanuka.
- Scaffolding husasisha kiotomatiki [wakundi vya vipengele](../../../site/compGroup.js). Zana za camelCase ndogo huwekwa kwenye `cat_js`, na vipengele vya PascalCase mkubwa huwekwa kwenye `cat_ui`; pia unaweza kutumia `--cat` kuchagua kundi linalopo. Kwenye safu ya mzizi wa hifadhi, washa `bun new motionCurve` ili kutengeneza kipengele cha script pekee cha camelCase ndogo. Scaffolding hutengeneza `_.js` na `i18n/zh/README.md` tu. Badilisha kazi ya mfano, ukithibitisha tofauti kunyora pekee na mtumiaji halisi. Ona [ease](../../../ui/ease/) na [textSegment](../../../ui/textSegment/) kwa marejeleo.
- Vipengele vilivyo na mifumo na onyesho hutumia kichwa-kubwa; runi amri ifuatayo ili kutengeneza mfumo wa faili kamili.

```sh
bun new Alert
```

- Kamati za muundo wa directory:
  - `ui/<Comp>/_.js`: kuingilia mkuu cha kipengele
  - `ui/<Comp>/_.styl`: mandhari za kipengele
  - `ui/<Comp>/demo/`: kuingilia cha kuonekana kinene na manukuu ya onyesho `demo/i18n/zh/_.nt` (`dl`/`pub` na `add` hukosekiwa kwa kiotomatiki)
  - `ui/<Comp>/i18n/zh/_.nt`: manukuu ya Kichina ya kipengele (weka manukuu yanayotumika katika mwili wa kipengele pekee)
  - `ui/<Comp>/i18n/zh/README.md`: hati ya maelezo ya Kichina ya kipengele
  - `ui/<Comp>/svg/`: picha za SVG za mwili wa kipengele (zianzishwe kama lazima)

## 3. Kuandika Mantiki ya Kipengele (`ui/<Comp>/_.js`)

- Kabla ya kuanzisha, soma [Kamati za Msimbo wa JS](../../../skill/js.md) (kazi safu zisizo na `class`, michakato ya kuelekeza, muunganiko wa maelezo ya `const`, vigeu vya orodha zimalizwe kwa `_li`, maelezo ya Kiingereza).
- Nodi, uchunguzi na usafishaji: vitu vya msingi vyote vinavyoingizwa kwa usawa kutoka [dom](../../../ui/dom/) (`../dom/_.js`):
  - Vikuu na malabeli: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operesheni na Utafutishaji: `$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Matukio na Kutua: `$on`、`$esc`、`$root`、`$un` (kuchanganya kazi nyingi za kutua na kuhakikisha usafishaji ambao hata kufanywa mara nyingi hutoa matokeo yale yale)、`$unPush` (kukusanya tu ngao za kutua za chaguo zilizowekwa kwa aina ya kazi)
- Kuwaita moja kwa moja `document.createElement` hakubaliki; wakati wa kusafisha au kubadilisha nodo za orodha kinene tumia `$rm` au `$clear`, usitumie `.textContent = ''`, uhakikishie utendaji katika kivinjari na mazingira ya uaguzi isiyo na kichwa kufanana.
- Komponenti hakuruhusiwa kutuma ombi za biashara moja kwa moja. Viifungo vinayohitajika hupitishiwa kwa nafasi kwa `init(load, submit)`, na mrejesho wa kazi za chaguo sawa hupitishiwa kwa nafasi kwa wakati mmoja kwa `setXxx(a, b, c)`, kubuni na kufuta kikundi chote. Mifano hutoa data ya ndani, na tovuti rasmi hujaza mrejesho wa ombi wenyewe. Mfano kamili unapatikana kwenye [Mwongozo wa Uundaji Komponenti](../../../skill/webc.md).
- Vipengele vinavyokubali orodha au lebo kutoka nje vinapaswa kushikilia kizabishi cha kupakia `(lang) => ...` au kutoa kichakataji cha kusasisha mahali pake kama `init(title, item_li)`. Hali huru husasishwa kupitia `setActive`, ili kuhakikisha kwamba badiliko la lugha hufanywa bila kupakia upya na hali ya mwingiliano wa mtumiaji ikidumishwa（kwa maelezo zaidi, tazama [Miongozo ya Lugha Nyingi na Hati](./i18n.md)）.
- Kutegemea kati ya vipengele tumie njia ya usawa moja kwa moja (k.m. `import '../Btn/_.js'` au `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../../pkg/cli/src/cmd/dl.js) na `webc add` zitaeleza kutegemea za kiongezeko kwa kiotomatiki.

## 4. Kuandika Mandhari na Picha (`ui/<Comp>/_.styl`)

- Tumia [Kamati za Mandhari na Usawazishaji Usio na Udigo](./styl.md), upendeleo kwa kutumia tena visimbuku vya vigeu vya `Lg` na majina ya class ya `Btn`/`Badge`, kukodisha `@import` kati ya vipengele hakubaliki.

## 5. Kuandika Onyesho na Hati Tofauti

- Kamati za onyesho angalia [Mwongozo wa Onyesho na Kusahihisha](./demo.md), kamati za manukuu na README angalia [Kamati za Lugha nyingi na Hati](./i18n.md).

## 6. Uaguzi na Ukamilishaji wa Muonekano

1. Ongeza vichujio vya unit za vipengele vipya kwenye [ui.component.test.js](../../../test/ui.component.test.js); ikiwa kuna ongezo au kutolewa kwenye kibanzi `ui/` au mabadiliko ya utegemeo kati ya vipengele, sasisha kwa wakati mmoja [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) na [cli.test.js](../../../test/cli.test.js).
2. Mudu `bun test` ili kuthibitisha mtendakao wa vipengele, uundaji wa hatua mbili (`dl` -> `pub`), usakishaji wa utegemezi (`add`) na uundaji wa tovuti ya onyesho.
3. Mudu `bun dev <Comp>` na `bun dev`, fungua `http://127.0.0.1:3000` kwenye kivinjari, kisha uhakiki upau wa kompyuta (`1280x800`) na upau wa simu (`390x844`).

## 7. Kagua Tena na Tafsiri za Lugha Nyingi

- Kulinganisha na [Kanuni za Msimbo wa JS](../../../skill/js.md) na [Kanuni za Nafasi na Muundo Usiovuruga](./styl.md), kagua tena msimbo unaorudi-mirudi na migongano ya majina ya aina.
- Baada ya kuthibitisha nyaraka za Kichina na vielelezo kumalizika, mudu `bun run tran` ili kuzalisha kwa pamoja toleo la lugha nyingine.
