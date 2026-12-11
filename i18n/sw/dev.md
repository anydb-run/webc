# Mtiririko wa Uundaji wa Vipengele

Muundo wa tabaka nne za vipengele vinavyotumika tena na mzunguko kamili wa maendeleo.

## 1. Tabaka na Kutumia Tena Msimbo wa Pamoja

- Tabaka la vitendo vya msingi vya jukwaa [pkg/](../../pkg/): linajumuisha vitendo vya msingi vya DOM, kiutendaji, kompilai na zana za ujenzi; halichuki mandhari za kuona au mantiki ya biashara
- Tabaka la zana safu za JS (`ui/<name>/`, jina la kameeli-dogo, k.m. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): linajumuisha utendaji na mantiki ya zana za JS safu zinazotumika kati ya vipengele; halijumuishi `_.styl` na `demo/`, linaweza kushiriki kama moduli ya kwanza kwenye `webc add`, kunyongesha faili moja ya CDN na kuonyeshwa katika sehemu ya 「Zana za JS Safu」 tovuti ya onyesho
- Safu ya vipengele vya msingi vya mtindo (kikundi cha `style`, jina kwa CamelCase): kama [Lg](../../ui/Lg/) (vigezo vya usanifu na muundo wa kioo), [Bg](../../ui/Bg/) (mandharinyuma ya kanvasi isiyo na mshono), [Btn](../../ui/Btn/) (mfumo wa vitufe uliowekwa sawa), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` haina uagizaji wowote wa JS, inatumika tu kuingiza athari za ziada za `_.styl` yake na vipengele vya msingi vya mtindo
- Tabaka la vipengele vya kuingiliana na mawasiliano (aina ya `ui`, jina la kameeli-kubwa): hutumia tena vipengele vya mandhari za msingi na moduli za zana za JS safu, hutoa iface ya kuunganisha ya kazi safu na kurudisha kibali cha kufuta au seti ya udhibiti (ikiwa tuple linalojumuisha vitufe vya kudhibiti vingi, `unmount` ipangwe mwisho; vitu 4+ vionyeshe seti ya kuoanishwa)
- Tabaka la kuunganisha tovuti ya onyesho [site/](../../site/): huwa na mipangilio ya kurasa [site.nt](../../site/site.nt), kizima cha Pug na skripti ya kuanza; hudhibiti za jumla, vitendo vya msingi na usawazishaji zote zihamishwe kwenye `ui/` au `pkg/`
- Usawazishaji pamoja wa onyesho [ui/_demo/](../../ui/_demo/): directory inayoaanza kwa `_` hutumika pekee kwa `demo/` ya vipengele kutumia mandhari za pamoja za usawazishaji (k.m. `.DemoRow`, `.DemoCol`, `.DemoMsg`), kwenye mtiririko wa kugusanya na kutoa, directory inayoaanza kwa underscore hukosekiwa kwa kiotomatiki

## 2. Zana za Kuanzisha na Mipangilio ya Directory

- Kabla ya kuanzisha, angalia vipengele vilivyopo [ui/](../../ui/) na [Indeksi ya Vipengele](./README.md#内置组件); uwezo wa msingi unaoweza kutumika tena upendelewe kutumika tena au kupanuka.
- Tumia amri kuzalisha kizima cha directory, jina la kipengele liwe kameeli-kubwa (PascalCase):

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

- Kabla ya kuanzisha, soma [Kamati za Msimbo wa JS](../../skill/js.md) (kazi safu zisizo na `class`, michakato ya kuelekeza, muunganiko wa maelezo ya `const`, vigeu vya orodha zimalizwe kwa `_li`, maelezo ya Kiingereza).
- Nodi, uchunguzi na usafishaji: vitu vya msingi vyote vinavyoingizwa kwa usawa kutoka [dom](../../ui/dom/) (`../dom/_.js`):
  - Vikuu na malabeli: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Vitendo na utafutaji: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Matukio na kufuta: `$on`, `$esc`, `$root`, `$un` (kukusanya matukio mengi ya kufuta na kuhakikisha usafishaji wa kisasa)
- Kuwaita moja kwa moja `document.createElement` hakubaliki; wakati wa kusafisha au kubadilisha nodo za orodha kinene tumia `$rm` au `$clear`, usitumie `.textContent = ''`, uhakikishie utendaji katika kivinjari na mazingira ya uaguzi isiyo na kichwa kufanana.
- Interface ya data kutenganishwa na upakaji wa nyuma; kupata data na mzunguko wa hali ziingie kwa vigezo; kipengele kinachokubali orodha au malabeli ya nje, liweze kupokea `(lang) => ...` au kutoa kibali cha `setList`/`setLabels`/`setTitle` kwa usasisho mahali pale, kuhakikisha mabadiliko ya lugha yafanikiwe bila kuibuka tena na kuhifadhi hali ya mwingiliano wa mtumiaji (angalia [Kamati za Lugha nyingi na Hati](./i18n.md)).
- Kutegemea kati ya vipengele tumie njia ya usawa moja kwa moja (k.m. `import '../Btn/_.js'` au `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) na `webc add` zitaeleza kutegemea za kiongezeko kwa kiotomatiki.

## 4. Kuandika Mandhari na Picha (`ui/<Comp>/_.styl`)

- Tumia [Kamati za Mandhari na Usawazishaji Usio na Udigo](./styl.md), upendeleo kwa kutumia tena visimbuku vya vigeu vya `Lg` na majina ya class ya `Btn`/`Badge`, kukodisha `@import` kati ya vipengele hakubaliki.

## 5. Kuandika Onyesho na Hati Tofauti

- Kamati za onyesho angalia [Mwongozo wa Onyesho na Kusahihisha](./demo.md), kamati za manukuu na README angalia [Kamati za Lugha nyingi na Hati](./i18n.md).

## 6. Uaguzi na Ukamilishaji wa Muonekano

1. Kwenye [ui.components.test.js](../../test/ui.components.test.js) ongeza uaguzi wa kipengele kipya; ikiwa `ui/` inabadilishwa (ongezaji/kutozwa) au kutegemea kati ya vipengele kinyamata, sasisha [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) na [cli.test.js](../../test/cli.test.js) kwa wakati huo.
2. Mudu `bun test` ili kuthibitisha mtendakao wa vipengele, uundaji wa hatua mbili (`dl` -> `pub`), usakishaji wa utegemezi (`add`) na uundaji wa tovuti ya onyesho.
3. Mudu `bun dev <Comp>` na `bun dev`, fungua `http://127.0.0.1:3000` kwenye kivinjari, kisha uhakiki upau wa kompyuta (`1280x800`) na upau wa simu (`390x844`).

## 7. Kagua Tena na Tafsiri za Lugha Nyingi

- Kulinganisha na [Kanuni za Msimbo wa JS](../../skill/js.md) na [Kanuni za Nafasi na Muundo Usiovuruga](./styl.md), kagua tena msimbo unaorudi-mirudi na migongano ya majina ya aina.
- Baada ya kuthibitisha nyaraka za Kichina na vielelezo kumalizika, mudu `bun run tran` ili kuzalisha kwa pamoja toleo la lugha nyingine.
