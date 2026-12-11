# @webc.site/compile

Ֆրոնթենդի կոմպիլյացիոն գործիքների հավաքածու՝ ստեղծված [oxc-parser](https://www.npmjs.com/package/oxc-parser) և [magic-string](https://www.npmjs.com/package/magic-string) հիմքով։

Կատարում է կոմպիլյացիայի երեք հիմնական առաջադրանք՝ վերագրում կոմպոնենտների ներսում գտնվող `$i18n` կանչերը, ստուգում և փաթեթավորում `.nt` թարգմանական տերմինները՝ սեղմ լեզվական փաթեթների մեջ, ինչպես նաև սկանավորում սկզբնաղբյուրի հարաբերական և երրորդ կողմի փաթեթների կախվածությունները։

## Օգտագործում

Օրինակը վերցված է [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) ֆայլից․

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Փոխակերպում է $i18n ռեկուրսիվ ֆունկցիան արտադրական վիճակում զանգվածի ինդեքսով հասանելիության և ստեղծում source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Առանձնացնում է սկզբնաղբյուրի հարաբերական մոդուլների ուղիները և երրորդ կողմի npm փաթեթների անունները
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Ստուգել և կառուցել Web ESM լեզվական փաթեթը
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Բարև, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Հարակից միջերես

### i18nTransform

Ներմուծվում է `@webc.site/compile`-ի ենթադրյալ մուտքային կետից, ստորագրությունը՝ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`։

- Փոխարինեք `@webc.site/i18n`-ից ներմուծվող և կանչվող `$i18n`-ը՝ `i18nReg`-ով (արտադրական ռեժիմ) կամ `i18nDev`-ով (մշակման ռեժիմ)
- Ստուգման հետդարձային կանչը պետք է լինի նետային ֆունկցիա, իսկ նրա բոլոր պարամետրերը՝ զուտ նույնականացուցիչներ։ Այն անվտանգ վերաձևակերպում է ծածկված չլինող պարամետրերի հղումները շրջանակների շղթայում (աջակցում է օբյեկտների կրճատված հատկությունների ընդլայնմանը, օրինակ՝ `{ hello }` -> `{ hello: _l[0] }`)
- Վերադարձնում է `{ code, map, changed }`․ եթե `$i18n`-ը չի ներգրավված, ի սկզբանե վերադարձնում է `changed: false`

### Ինքնակառավարվող բաղադրիչների փաթեթավորման փոխակերպում

նույն կերպ՝ `@webc.site/compile`-ի լռելյայն մուտքից արտահանելով՝

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：Վերագրել `$i18n(...)`-ը՝ այն փոխարինելով ESM-ի ինքնուրույն ռունթայմ կանչով՝ `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：առաջին քայլի արդյունքում առկա `cssLoad`-ը և `../` հարաբերական միացումները վերաձևակերպել՝ դրանք տեղափոխելով հրապարակման արմատային պատկերանիշի կառուցվածքի մեջ, ներդնել սեղմված CSS-ը և `./svg/<hash>.js`-ի կրկնությունից զերծ հղումներ, ինչպես նաև վերածանրավճարել `./i18n/<comp>/`-ը։

### Գործիքների և տարբերակների կարդալ

Ներմուծել `@webc.site/compile/fs.js`-ից․

- `posNorm(path_str)`՝ միասնականացնել POSIX ուղիղ շեղագծերով ուղիներին
- `realDir(path_str)`՝ նորմալացնել սիմվոլային հղումների վերծանումից հետո իրական պահոցի ուղին
- `isDir(path_str)`՝ ստուգել, արդյոք ուղին գոյություն ունի և պահոց է
- `sha(input, len = 12, enc = 'base64url')`՝ հաշվարկել կրճատված SHA-256 ամփոփագիրը
- `csvSplit(li)`՝ բաժանել առանցաբանով բաժանված ցանկը, հեռացնել կրկնվող և դատարկ արժեքները
- `pkgVerRead(dir, fallback = '0.1.0')`՝ կարդալ նշված պահոցում գտնվող `package.json`-ի տարբերակի համարը

### compileNt

Ներմուծել `@webc.site/compile/nt.js`-ից, սկանավորել նշված պահոցի տակ `i18n/<լեզու>/_.nt` տերմինները և [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) և [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) միջոցով կոմպիլյացնել լեզվական փաթեթի․

- Ընդունել կարգավորում՝ `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Ելքում լռելյայն արտահանել ESM զանգված և ծանցուղի ֆունկցիաների մոդուլներ, ըստ կարիքի ներկառուցել նվազագույն HTML-էսկապում; յուրաքանչյուր `manifest` գրառումը միաժամանակ արձանագրում է `lang_li`
- Զարգացման ռեժիմում կամ `demo_only` ռեժիմում ելքում տալ առանձին բաղադրիչ/ցուցադրական փաթեթներ `<comp_key>/<lang>.js` տեսքով; արտադրական ռեժիմում ըստ լեզուների միավորել հիմնական բաղադրիչները և որպես ֆայլի անուն օգտագործել SHA-256-ի առաջին 12 նիշերի base64url կոդավորումը, բացակայող գրառումներն ինքնաբերաբար լրացնել սկզբնական լեզվով և արձանագրել `diag_li`-ում
- Վերադարձնում է `{ manifest, asset_li, diag_li }`

### checkNt

Ներմուծել `@webc.site/compile/nt.js`-ից, կատարել ստատիկ կառուցվածքի և սինտաքսիսի նախնական ստուգում․

- Ընդունում է կազմաձևում՝ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Պարտադրում է, որ յուրաքանչյուր լեզվական պահոցում գոյություն ունենա առավելագույնը մեկ `_.nt` ֆայլ, բանալիների անվանումները համապատասխանեն նույնականացուցիչների կանոններին, իսկ արժեքները լինեն միայն տող կամ տողերի զանգված, և ստուգում է [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) փոփոխականների բնիկների վավերականությունը

### Կախվածությունների սկանավորում և ստուգում

`@webc.site/compile/deps.js`-ից ներմուծել՝

- `importScan(code, file_path = 'input.js')`՝ վերլուծել ստատիկ `import`-երը և բառարկային դինամիկ `import()`-երը, վերադարձնել `{ rel_li, pkg_li }`, ինքնաբերաբար հեռացնել կրկնվողները և զտել `node:` և `bun:` ներկառուցված արձանագրությունները
- `bareImportFind(out_dir, skip_name = '')`՝ ռեկուրսիվ սկանավորել կառուցման արդյունքում ստացված `.js` ֆայլերը, վերադարձնել առաջին `[rel, pkg_li]`-ը, որը դեռ պարունակում է npm-ի մերկ փաթեթի ներմուծում (բոլորը վերացված դեպքում վերադարձնել `null`)

### Սխալների կոդեր և հաստատուններ

Ներմուծել `@webc.site/compile/const.js`-ից․

- Թվային սխալների կոդեր՝ `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Ռեժիմի հաստատուններ՝ `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
