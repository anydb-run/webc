# @webc.site/compile

Tatumia OXC kuchambua JS, tatumia eslint-scope kutambua viunganishi vya uingizaji, tatumia MagicString kurekebia chanzo na kutengeneza ramani ya chanzo.

Kukamilisha majukumu matatu muhimu ya compile: kuandika upya vitambulisho vya `$i18n` ndani ya vipuangu, kuthibitisha na kupakia maneno ya tafsiri ya `.nt` kuwa kipande cha lugha kilichoganda, na kupima vifungo vya maeneo na vifungo vya vyanzo vya nje kwenye msimu.

## Matumizi

Onyesho linatoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Habari,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## API

### i18nFile

Iningizwa kutoka `@webc.site/compile`. Kichanganuzi kinatambua `$i18n` inayoungizwa kwa njia ya kimwanga kutoka `$i18n/_.js`, na inakumbatia majina ya uingizaji. Vigezo au vigezo vya ndani vyenye jina sawa ndani ya kitendo cha ndani hushikwa kama zilizowekwa. Makro inaweza kutengenezwa kwa moja kwa moja tu, hupokea kitendo kimoja cha mshale. Kukiwekwa makro kwenye kigezo kingine, kuwasha vigezo vya halisi zaidi ya moja, au kutumia kugawanya kwa kutengeneza vigezo kushakisha `ERR_MACRO_ARG`. Majina ya vigezo lazima yatokee kwenye kamusi ya chanzo.

- Kwa `i18nFile(code, file_path, root, from_lang, options)`, `code` ni chanzo cha moduli, `file_path` ni njia ya halisi ya moduli, `root` ni hifadhi ya msingi ya komponenti, `from_lang` ni lugha ya chanzo. `options` ina `mode`, `manifest` na `demo_manifest`; `mode` inaweza kuwa `dev`, `prod` au `comp`, viwili vya mwisho ni orodha zilizotengenezwa na `compileNt`. Iki hakuna uingizaji wa makro, inarudisha `undefined`, mtengenezaji anashika maandishi asilia. Baada ya kugusa makro inarudisha `{ code, map }`; hali ya komponenti huru `comp` haifanyi ramani ya chanzo, `map` ni `null`.
- Kichanganuzi kinatafuta kamusi ya chanzo kutoka moduli ya sasa mpaka juu hadi `demo/` au hifadhi ya msingi ya mradi. Kitendo cha kuingia cha komponenti na moduli za msaidizi ndani ya hifadhi za ndani zifuatalele kanuni ileile.
- Hali ya kuanzisha `dev` inatumia kamusi ya chanzo kuuhakiki majina ya vichupo, kugawanya kwa majina ya vichupo, na kuingiza `i18DevDev` kiotomatiki kutoka `$i18n/dev.js`. Kusanikisha upya kinaweza kusasisha mpangilio wa manukuu. `devLangCode` huandaa komponenti na lugha iliyombiliwa tu.
- Kujibu kwa uzalishaji kugawanya kwa namba za chini za kamusi ya chanzo. Iki `copy` ina chini 0, `failed` ina chini 2, kujibu `(failed, copy) => …` kichanganuziwa kama `({2:failed,0:copy}) => …`.
- Hali ya uzalishaji `prod` inatengeneza `i18nReg` kulingana na `manifest`, na `i18nDemo` kwa onyesho la mtandaoni kwa `demo_manifest`. Hali ya komponenti huru `comp` inatumia `i18nComp(import.meta.url, …)` kutafuta chombo cha lugha ya komponenti yenyewe.

Kutoka `@webc.site/compile/intl/compile.js` kuingiza utendaji wa msaada wa kutafsiri lugha:

- `devLangCode(comp_dir, from_lang, lang)`: Kusoma kamusi ya chanzo ya komponenti na manukuu ya lugha iliyowekwa, inarudisha chanzo cha moduli ya chombo cha lugha hali ya kuanzisha. Iki lugha ya lengo haipatikani, inatumia lugha ya chanzo kurejea.
- `compRead(dir, from_lang)`: Kusoma lugha zote za komponenti, inarudisha `{ keys, lang_li, fb_li, lang_map }`; iki hakuna kamusi ya chanzo inarudisha `undefined`. `keys` ni ramani ya majina ya vichupo hadi namba za chini, `lang_map` ni ramani ya lugha hadi vituo vya kamusi.

### Kutolea Komponenti Huru

`webc dl` inasoma kamusi ya komponenti yake yenyewe moja kwa moja, inarudi `compAssets` kutengeneza chombo cha lugha, kugeuza kutafuta upya na kuingiza manukuu ya hifadhi za ndani.

Kuingiza `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` kutoka `@webc.site/compile/pub.js`. `code` ni chanzo cha moduli ya kutolewa, `comp` ni jina la komponenti, iki haipatikani inachukuliwa kama sehemu ya pamoja, `min_css` ni maandishi ya muonekano yanayowekwa ndani ya kiitio cha `cssLoad`, `svg_hash_li` ni orodha ya hash za SVG za pamoja zinazohitaji kuingizwa mwanzoni mwa moduli. Kazi inarudisha chanzo kilichorekebishwa kama mstari; inarekebisha njia za kimwanga za enzi ya kupakua zikiwa njia za CDN, kuingiza CSS na SVG za pamoja, na kuelekeza kiitio cha `i18nComp` kilichoungizwa hadi `./i18n/<comp>/`.

Usanidi wa jumla wa komponenti unapatikana kwenye `default.js` katika hifadhi ileile. `webc dl` inahifadhi chanzo kinachorekebishwa na kusanya vitu vyake vya ukingo; `webc pub` inatoa kitendo cha kuingia kama `jina_la_komponenti.default.js`, ikifuta upya na kuleta uingizaji wa kimwanga kwa `./_.js` na komponenti nyingine.

### Zana za Faili na Aina

Kuingiza kutoka `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Kugeuza kwenye njia ya POSIX ya mstari mmoja kwa namna ya uwiano; mstari mnyenye inarudisha `'.'`.
- `realDir(path_str)`: Kusawazisha njia halisi ya hifadhi baada ya kufafanua viungo vya ishara; iki njia haipo inarudisha njia ya halisi iliyofafanuliwa.
- `isDir(path_str)`: Kutambua iki njia ipo na ni hifadhi.
- `isPathIn(parent, child)`: Kutambua iki `child` iko ndani ya `parent` au ni sawa na `parent`.
- `dirClean(dir)`: Kufuta hifadhi kwa upitaji na kuitengeneza upya hifadhi tupu.
- `fileCopy(src, dst)`: Kutengeneza hifadhi ya kama ya lengo na kunakili faili.
- `sha(input, len = 12, enc = 'base64url')`: Kuhesabu muhtasari wa SHA-256 uliotengwa.
- `csvSplit(li = [])`: Kugawanya orodha ya vigezo zilizotengwa kwa koma na kutoa mfululizo na kufuta zile zilizo tupu.
- `pkgVerRead(dir, fallback = '0.1.0')`: Kusoma namba ya toleo ya `package.json` katika hifadhi ya lengo.

Kuingiza `attrEsc(val)`, `htmlEsc(val)` na `xmlEsc(val)` kutoka `@webc.site/compile/escape.js`, zikiwa kwa thamani za sifa, maandishi ya HTML na maandishi ya XML kwa upenyo. Zote zinatisha `&`, `<`, `>` na `"`; mbili za mwisho zinatisha alama ya kurudi kama `&#39;` na `&apos;` waziwazi.

Kutoka `@webc.site/compile/type.js`, ingiza vitendakazi vya kubaini aina `isStr(val)`, `isArr(val)`, `isBuf(val)` na `isObj(val)`. Vinatumia kijenzi kubaini aina za msingi, bila kutumia `typeof` au ukaguzi wa realm tofauti.

### Zana za Kutafuta na AST

Zinaingizwa kutoka `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Inarudisha orodha ya majina ya mafolda ya chini ya `dir`, yaliyopangwa kwa alfabeti na yakiwa yamepuuza vipengele vinavyoanza na nukta.
- `walkFiles(dir, skip_name = '')`: Kwa njia ya kurudia, inarudisha njia za faili zote ndani ya `dir`, huku ikiruhusu kupuuza kipengele cha kiwango cha juu chenye jina lililobainishwa.
- `compScan(ui_root)`: Inasafiri folda za vijenzi zinazojumuisha `_.js` au `_.styl`, kisha inarudisha orodha ya `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Husanganisha misimbo ya lugha kutoka vijenzi na mafolda ya ziada, kisha inarudisha orodha iliyopangwa na kuondolewa marudio. `comp_li` inaweza kupewa matokeo yaliyopatikana hapo awali kutoka `compScan` ili kuyatumia tena.

Kutoka `@webc.site/compile/ast.js` ingiza:

- `jsParse(code, file_path = 'input.js', range = false)`: Inatumia oxc kuchanganua ESM na inarudisha AST ya programu; ikiwa kuna hitilafu ya muundo, hutupa `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Hutembelea AST kwa kutumia `Visitor` ya oxc, huku `handlers` ikiwa msaada ambao unatumia aina za nodi kama ufunguo.

### compileNt

Kutoka `@webc.site/compile/nt.js` ingiza `compileNt` na `checkNt`. Orodha ya mafolda huwekwa kama kigezo cha kwanza. Kila wito husoma usanidi upya kwa kujitegemea, hivyo uundaji unaweza kufanywa kwa wakati mmoja.

`await compileNt(dir_li, options)` inakagua vigezo vya `i18n/<lugha>/_.nt` katika direktori iliyotajwa na kuvitafsiri kuwa kifurushi cha lugha kwa kutumia [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) na [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` inaweza kuachwa. `cwd` kwa chaguo-msingi huchukua direktori ya kazi ya sasa, `from_lang` kwa chaguo-msingi ni `zh`, `mode` kwa chaguo-msingi ni `prod`, na `suffix` kwa chaguo-msingi ni `.js`.
- `accept(dir)` huamua kama kuchanganua kabla ya kuingia kwenye saraka. Kupitisha `dict_map` kunaweza kuhifadhi kamusi zilizotatuliwa kwa kila saraka, kwa ajili ya kutumika tena katika ujenzi huo huo. Tovuti huzipa rasilimali majina kulingana na baiti za mwisho; kuweka `suffix: null` kunaruka hesabu ya hashi ya jina la faili la kati.
- Kwa chaguo-msingi huachilia onyesho. Tumia `include_demo: true` kujumuisha onyesho, au `demo_only: true` kukusanya onyesho pekee. Unapokusanya onyesho pekee, inaruhusiwa kutokuwa na kamusi ya onyesho, na hurudisha orodha tupu na orodha tupu ya rasilimali. Katika hali nyingine, hitilafu hutolewa ikiwa kamusi ya chanzo haipatikani.
- Hutoa moduli za ESM, huku ukiongeza ndani uepushaji wa HTML kadiri inavyohitajika. Kila kipengele cha `manifest` kina namba ya kijenzi `id`, ramani ya jina la ufunguo hadi kielezo `keys`, na orodha ya lugha `lang_li`. Kamusi huhifadhi funguo zote za lugha chanzo, zikiwa zimepangwa kwa mpangilio wa faili za chanzo.
- `dev` hutoa kitu cha majina ya funguo kwa kila kijenzi, na huwezesha kuingiza na kupanga upya vigezo wakati wa kusasisha moto. `comp` hutoa safu zinazosomwa kwa kielezo kwa vijenzi huru na onyesho la mtandaoni. Njia za faili za zote mbili ni `<comp_key>/<lang>.js`.
- `prod` hujumlisha safu za vijenzi vikuu kwa kila lugha na hutumia herufi 12 za kwanza za SHA-256 katika base64url kama jina la faili; vigezo visivyopo hujazwa kiotomatiki kwa lugha chanzo kama hifadhi mbadala na kurekodiwa katika `diag_li`
- Inarudisha `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` hukagua kamusi za vijenzi na onyesho. Ukiacha direktori ya kazi, hutumia direktori ya sasa. Ukiacha lugha chanzo, hukagua lugha zote; ukiitaja, hukagua lugha hiyo pekee.

- Kuwajibika: kwenye folder ya kila lugha faili la `_.nt` la moja tu, majina ya vifungo yawe kulingana na kanuni za vifungo na thamani ziwe string au orodha ya string tu, na kuthibitisha uhifadhi wa nafasi za vigezo vya [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Kutafuta na kukagua tegemeo

Ingiza kutoka kwenye `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` hurudisha njia linganifu, jina kamili la moduli, kama kuna export na kama kuna default export; hutambua static import, re-export, na dynamic import inayotumia mfuatano wa herufi au kiolezo kisicho na interpolesheni. Ingiza `depGraph` kutoka `@webc.site/compile/source.js`. Kwa kila uskani, tumia `const [scan, depNames, depWalk] = depGraph(alias_root)` kuunda kazi huru. Uskani wa faili, uchunguzi wa vitegemezi vya moja kwa moja, na ufuatiliaji wa kujirudia hutumia taarifa sawa za import na export, bila kuhifadhi mti wa sintaksia. Ita `depWalk(root, names, check, demo = false)` ili kufuata marejeleo ya vipengele katika script, mitindo, na templeti; kwa kila kipengele ita `check(name, chain)` mara moja. Orodha inayorudishwa hupangwa kwa mpangilio ambapo vitegemezi hutangulia. Ukiiwasha `demo`, uskani pia saraka za demo. `alias_root` hubainisha saraka ambayo `@webc.site/ui/` inaelekeza kweli. Uskani hujumuisha re-export, dynamic import, anwani linganifu za rasilimali, marejeleo ya mitindo, na ujumuishaji wa templeti. Dynamic import ambazo haziwezi kubainishwa kwa njia static lazima ziwekewe alama wazi kuwa hupakiwa wakati wa utekelezaji.
- `importScan(code, file_path = 'input.js')`：Kuchambua `import` za kimiminika na `import()` za kidinamiki zilizomo kama literals; kurudisha `{ rel_li, pkg_li }`, kiondoe marudio kiotomatiki na kucheze protokoli zilizojengwa ndani za `node:` na `bun:`

Ingiza `depGraph` na `depWalk` kutoka `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` huorodhesha mifuko mizizi ya vipengele vya ndani na vya nje. `alias_root` ni foda inayoelekezwa na `@webc.site/ui/`. Viungo vya laini hudumisha njia za kimantiki ndani ya mradi.
- `scan(file)` huchanganua faili moja mara moja tu katika kila ujenzi, huku ikidumisha taarifa za marejeo na uagizaji, kisha ikatoa mti wa muundo. `expand(spec, follow)` inaweza kuongeza faili zinazolingana na moduli bandia na majina ya kifupi ya fremu.
- `dependencies(dir, demo = false, entry_li = [])` huchungulia foda na sehemu za ziada za kuingilia, kisha hurejesha uhusiano kati ya mifuko ya vipengele na njia za kati. Kwa uwazi hupuuza foda za maonyesho, lakini faili za maonyesho zilizotajwa wazi bado hushirikia katika ukaguzi.
- `depWalk` inapofika kwenye foda mpya, huita `check(dir, chain)`. Matokeo huorodheshwa kwa mpangilio unaoweka viwianishi mapema. Uchunguzi hujumuisha uagizaji tuli, uagizaji upya, uagizaji dinamik, anwani za rasilimali, pamoja na ujumuishaji wa mitindo na mifano. Uagizaji dinamik usio wa thamani halisi lazima uwekezwe wazi kuwa unapakuliwa wakati wa uendeshaji.

### Zana za rasilimali za SVG

- `@webc.site/compile/svgDataUrl.js` kwa chaguo-msingi huhamisha `svgDataUrl(source)`: hukandamiza nafasi na alama za nukuu za SVG rahisi, na hurudisha anwani ya `data:image/svg+xml,` inayoweza kuandikwa moja kwa moja katika CSS. Ikiwa ina maandishi, CDATA, au alama za nukuu mchanganyiko, muundo wa awali huhifadhiwa.
- `@webc.site/compile/svgShare.js` kwa chaguo-msingi huhamisha `svgShare(css_map, share)`: `css_map` ni ramani ya ufunguo wa rasilimali hadi maandishi ya CSS, na `share(hash, definition, owner_set)` hupokea hashi ya ufafanuzi wa SVG unaoshirikiwa, ufafanuzi wa kigezo cha `--w_<hash>`, na seti ya funguo za rasilimali zinazomiliki. Rasilimali moja inapotumika mara kwa mara hubaki katika laha yake ya mitindo; ufafanuzi unaoshirikiwa na rasilimali nyingi hupewa kazi ya kurudisha, na kazi hiyo huandika upya `css_map` mahali pake.

### Msimbo ya makosa na vigezo vya kudumu

Kuingiza kutoka `@webc.site/compile/const.js`:

- Msimbo ya makosa ya namba: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Thabiti za hali: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
