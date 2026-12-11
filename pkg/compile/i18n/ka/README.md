# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) და [magic-string](https://www.npmjs.com/package/magic-string) ფუძზე აგებული წინა ეკრანის კომპილაციის დროის ინსტრუმენტული ბიბლიოთეკა.

ადამსძლენს სამ ძირითად კომპილაციურ ამოცანას: კომპონენტებში `$i18n` გამოწვევების გადაწერა, `.nt` თარგმნის ჩანაწერების ვალიდაცია და კომპაქტურ ენის პაკეტში აგება, წყარო კოდში რელატიური და მესამე მხარის პაკეტების დამოკიდებულებების სკანირება.

## გამოყენება

დემონსტრაცია [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) მასალებიდან:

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

// `$i18n` უკანდაბრუნების ფუნქცია პროდუქციის რეჟიმში მასივის ინდექსით წვდომად გარდაქმნის და source map-ს გენერირებს
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// წყარო კოდში რელატიური მოდულების ბილიკებსა და მესამე მხარის npm პაკეტების სახელებს ამოწმებს
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM ენობრივი პაკეტის ვალიდაცია და აგება
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: გამარჯობა, $[name]\n'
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

## ინტერფეისი

### i18nTransform

`@webc.site/compile` ნაგულისხმები შესვლის წერტილიდან ექსპორტირებულია, სიგნატურა `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-იდან შემოტანილ `$i18n` იმპორტსა და გამოწვევებს `i18nReg`-ზე (პროდუქციის რეჟიმი) ან `i18nDev`-ზე (განვითარების რეჟიმი) იცვლის
- შემოწმებს, რომ უკანდაბრუნების ფუნქცია ისრის ფუნქცია იყოს და ყველა ფორმალური პარამეტრი სუფთა იდენტიფიკატორი იყოს; სკოპის ჯაჭვში უსაფრთხოდ სრულებს გადაუფარავი პარამეტრების მიღების გადაწერას (მხარს უჭერს ობიექტის მარტივი ფორმის თვისების გაფართოებას, მაგ. `{ hello }` -> `{ hello: _l[0] }`)
- დაბრუნებს `{ code, map, changed }`; `$i18n`-ის გარეშე უცვლელი დარჩენის შემთხვევაში `changed: false`-ს იბრუნებს

### დამოუკიდებელი კომპონენტის აგების გარდაქმნა

იმავე `@webc.site/compile` ნაგულისხმები შესვლის წერტილიდან ექსპორტირებულია:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)`-ს დამოუკიდებელ ESM რანტაიმის გამოწვევად `i18nComp(import.meta.url, ...)` გარდაქმნის
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: პირველი ეტაპის პროდუქტში `cssLoad`-სა და `../` რელატიურ იმპორტებს გამოქვეყნების ფესვ კატალოგის სტრუქტურად გადაწერს, ჩასვს კომპრესირებულ CSS-სა და დედუპლიცირებულ `./svg/<hash>.js` რეფერენციებს, გადაგზავნის `./i18n/<comp>/`

### ინსტრუმენტებისა და ვერსიების წაკითხვა

`@webc.site/compile/fs.js`-დან იმპორტირებულია:

- `posNorm(path_str)`: შეერთებული POSIX დაბალი მხრის ბილიკად გარდაქმნის
- `realDir(path_str)`: სიმბოლური ბმების გასწავრიდან ნორმალიზებული რეალური კატალოგის ბილიკს ამოხსნის
- `isDir(path_str)`: შეამოწმებს, არსებობს თუ არა ბილიკი და კატალოგია თუ არა
- `sha(input, len = 12, enc = 'base64url')`：გამოითვლის შეკვეცილ SHA-256 დიჯესტს
- `csvSplit(li)`：აშენებს კომით გამყოფ, დუბლიკატებისა და ცარიელი მნიშვნელობების გარდაუვალ პარამეტრების სიას
- `pkgVerRead(dir, fallback = '0.1.0')`：წაიკითხავს მიზნობრივი კატალოგის `package.json` ვერსიის ნომერს

### compileNt

`@webc.site/compile/nt.js`-დან იმპორტირებულია; მითითებულ კატალოგში `i18n/<ენა>/_.nt` ჩანაწერებს სკანირებს და [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt)-ისა და [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-ის ხშირად ენის პაკეტად კომპილაციას:

- იღებს კონფიგურაციას `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- გამოიტანს დეფაულტურ ექსპორტად ESM მასივსა და მისმართის ფუნქციების მოდულს; საჭიროებისამებრ ჩაშენებულია მინიმალური HTML-ესკეიპი; თითოეული `manifest` ჩანაწერი ასევე წერს `lang_li`
- განვითარების რეჟიმში ან `demo_only` რეჟიმში ცალკე კომპონენტები/დემო-პაკეტები გამოიტანება `<comp_key>/<lang>.js` ფორმატით; პროდუქციულ რეჟიმში მთავარი კომპონენტები ენის მიხედვით აჯგუფდება და ფაილის სახელად გამოიყენება SHA-256-ის პირველი 12 სიმბოლო base64url-ში; არარსებური ჩანაწერები ავტომატურად შეივსება საწყისი ენის მნიშვნელობით და ჩაიწერება `diag_li`-ში
- დაბრუნებს `{ manifest, asset_li, diag_li }`

### checkNt

`@webc.site/compile/nt.js`-დან იმპორტირებულია; სტატიკური სტრუქტურისა და სინტაქსის წინასწარი შემოწმების შესრულებას:

- იღებს კონფიგურაციას `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- დაუშვებს, რომ ყველა ენის კატალოგში მაქსიმუმ ერთი `_.nt` ფაილი იყოს, გასწვრილები იდენტიფიკატორის ნორმას შეესაბამებოდეს და მნიშვნელობები მხოლოდ სტრიქონი ან სტრიქონის მასივი იყოს; ასევე [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ცვლადის ადგილების ლეგიტიმურობას შეამოწმებს

### დამოკიდებულებების სკანირება და შემოწმება

იმპორტირებულია `@webc.site/compile/deps.js`-დან:

- `importScan(code, file_path = 'input.js')`：ანალიზებს სტატიკურ `import`-ებსა და ლიტერალურ დინამიკურ `import()`-ებს, აბრუნებს `{ rel_li, pkg_li }`-ს; ავტომატურად აშორებს დუბლიკატებს და ფილტრავს `node:`-ისა და `bun:`-ის შიდა პროტოკოლებს
- `bareImportFind(out_dir, skip_name = '')`：რეკურსიულად სკანირებს შედგენილი პროდუქტის `.js` ფაილებს და აბრუნებს პირველ `[rel, pkg_li]`-ს, რომელშიც ჯერ კიდევ შენარჩუნებულია npm-ის უსახელო პაკეტის იმპორტი (თუ ყველა აღმოიფხვრება, აბრუნებს `null`-ს)

### შეცდომის კოდები და მუდმივები

`@webc.site/compile/const.js`-დან იმპორტირებულია:

- რიცხვითი შეცდომის კოდები: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- რეჟიმის მუდმივები: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
