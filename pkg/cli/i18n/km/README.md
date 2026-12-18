# @webc.site/cli

ឧបករណ៍ command-line `webc` មានទំនួលខុសត្រូវក្នុងការបង្កើត scaffolding មូលដ្ឋានសម្រាប់ component, ការ debug hot-update, ការ build component Web ដោយឯករាជ្យ 2 ជំហាន, ការដំឡើង និងទាញយក component ដោយមិនចាំបាច់ npm, ការបកប្រែ និង compile ពហុភាសា ព្រមទាំងការ build គេហទំព័រ display static។

ពាក្យបញ្ជាកូននីមួយៗ ត្រូវបាន export ជា module តាម path អាច invoke ដោយរបៀប programmatic នៅក្នុង script Node ឬ Bun។

## ដំឡើង

ដំឡើងឧបករណ៍ command-line ទូទៅ (ត្រូវដំឡើង [Bun](https://bun.sh/) ជាមុន) ៖

```sh
bun i -g @webc.site/cli
```

## ប្រើ

បង្កើត និងមើល ធាតុប្រមូលតែមួយ ឬ វេបសាយបង្ហាញពេញលេញ ៖

```sh
# បង្កើត component, styles, entry i18n និង template demo ស្រប ui/Alert
webc new Alert

# ដំណើរការ server development វេបសាយបង្ហាញទាំងមូល
webc dev

# ចាប់ផ្តើមម៉ាស៊ីនមេដោះស្រាយបញ្ហាសម្រាប់សមាសភាគតែមួយ
webc dev Copy
```

ប្រើ `webc add api` ដើម្បីដំឡើងការកំណត់លម្អិតសម្រាប់សំណើគេហទំព័រ កូដបញ្ជាក់ និងបងប្រគល់ចូល។ ម៉ូឌុលនីមួយៗដែលចូលរួមក្នុងដំណើរការចាប់ផ្តើម រក្សា `default.js` របស់ខ្លួន ការដំឡើងឡើងវិញក្រោយកែសម្រួលនៅកន្លែង តែងរក្សាទុកការផ្លាស់ប្តូរទាំងនោះ។ ប្រើ `--force` នឹងលើសការកែសម្រួលនៅកន្លែង។ មើល [ចាប់ផ្តើមគេហទំព័រទាំងមូល](https://webc.site/zh/ui/api)។

សាងសង់ក្បម្មឯករាជ្យក្នុងពីរជំហាន ហើយទាញយកទៅទីតាំងគោលដៅ។

```sh
# ជំហានទី ១: compile ui/ ជាធាតុប្រមូលដែលអាចទាញយកបាន ដែលមាន readability ផ្លូវ relative zero-npm dependency (dist/dl)
webc dl

# ជំហានទី ២: generate ពី dist/dl ជាផលិតផល compressed និង online URL import សម្រាប់ CDN/npm ប្រកាស (dist/pub)
webc pub

# ទាញយក Copy និងធាតុប្រមូល dependency របស់វា ពី npm CDN ដោលទៅ src/ui (មិន modify package.json)
webc add Copy

# ទាញយកតែភាសាដែលបានកំណត់ តាមតម្រូវការ រួចកំណត់ប្រភព ឬ output directory ដោយខ្លួនឯង
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

បកប្រែ និង build គេហទំព័រ display ឬ language pack：

```sh
# ពិនិត្យ syntax .nt រួច run បកប្រែ incremental តាមរយៈ @i18n.site/sdk
webc tran

# គ្រាន់តែចងក្រងកញ្ចប់ភាសាទៅ dist/i18n
webc i18n

# build គេហទំព័រ display ដោយឯករាជ្យ (រួមមាន export ធីរកិច្ច online `/c/` និង language pack demo ដែល lazy-load ស្រប component), អាច start ការ preview ក្នុង local
webc site --preview
```

## ពាក្យ command-line

### `new <name>`

បង្កើត scaffolding មូលដ្ឋាន component ដោយ function ទាំងអស់ ស្រប directory component ដែលបាន designate, បង្កើត `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` ព្រមទាំង `demo/i18n/<from>/_.nt` ផងដែរ។

- `<name>`: ពាក្យ positional ធាតុចាំបាច់ ឈ្មោះធាតុប្រមូល
- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`

### `dev [comp]`

Start ការ debug isolated សម្រាប់ component តែមួយ ឬ development server សម្រាប់ គេហទំព័រ display។

- `[comp]`: ឈ្មោះធាតុប្រមូល optionable ប្រសិនបើមិនបានបញ្ចុះ ដំណើរការវេបសាយបង្ហាញទាំងមូល
- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--site-dir`: ថត source code វេបសាយបង្ហាញ លំនាំល្អ `site`
- `--conf, -c`：ផ្លូវ config file សម្រាប់ គេហទំព័រ, ដោយខ្លួនឯង មើល `<site-dir>/site.nt`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--ext`：override extension របស់ route គេហទំព័រ
- `--port`៖ ច្រកដោះស្រាយបញ្ហា Web លំនាំដើម `3000`
- `--host`: អាស័យភាព host ដែល listen លំនាំល្អ `127.0.0.1`

### `dl`

build ជំហានទី ១: compile ថតធាតុប្រមូលជា ESM ថតឯករាជ្យដែលមាន readability និង zero-npm dependency (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, រួមបញ្ចូល shared runtime `_/` និង `manifest.json`)។

- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--out`: output directory លំនាំល្អ `dist/dl`
- `--tran`: បម្រើ `tran` បកប្រែ incremental មុន build លំនាំល្អ `false`

### `pub`

build ជំហានទី ២: រក្សាតែ `dl` output directory បង្កើត 2-layer ប្រកាស pack ដែល root directory មាន `<Comp>.js` compressed (inline CSS ចែក `svg/<hash>.js` ដល់ធាតុប្រមូលតែមួយ `i18n/<Comp>/<lang>.js`) រួមទាំង `dl/` ថតជូន។

- `--dl`: ថត build ជំហានទី ១ លំនាំល្អ `dist/dl`
- `--out`: ថត output ប្រកាស pack លំនាំល្អ `dist/pub`
- `--name`: ឈ្មោះ package របស់ `package.json` ដែលបានបង្កើត លំនាំល្អ `@webc.site/ui`
- `--ver`: កំណត់ package version ប្រសិនបើមិនបានបញ្ចុះ រក្សា `package.json` នៅ working directory បច្ចុប្បន្ន ឬ fallback `0.1.0`

### `add <comp..>`

ទាញយក zero-npm ធាតុប្រមូល និង transitive dependencies ពី `dl` ផលិតផល build ជំហានទី ១ ទៅថតគោលដៅ មិន modify host `package.json` រួច maintain `cache.csv` នៅ output directory ដើម្បី shield ឯកសារដែលបាន edit manual (ពេលរកឃើញការ modify local លំនាំល្អ skip មិន overwrite)។

- `<comp..>`: ពាក្យ positional ធាតុចាំបាច់ គាំទ្រ ឈ្មោះធាតុប្រមូល (`Copy`) package qualified name (`@scope/pkg@ver/Comp`) ឬ online URL
- `--from, --src`：ប្រភពសម្រាប់ component, គាំទ្រ npm package name, directory ក្នុង local ឬ HTTP address ពីចម្ងាស់, ដោយខ្លួនឯង `@webc.site/ui`
- `-o, --out`: ថត target write លំនាំល្អ `src/ui`
- `--lang`: កំណត់ list កូដភាសាដែលទាញយក (fallback ភាសាប្រភព តែងបានរក្សា; ប្រសិនបើមិនបានបញ្ចុះ ទាញយកភាសាទាំងអស់ដែលមាន)
- `--force`: ពេលមានឯកសារដែលបាន edit manual local បង្ខំ overwrite លំនាំល្អ `false`

គ្រឿងអនុភាពដែលប្រើច្រើនភាសានឹងពឹងផ្អែកលើ `$i18n/_.js` តាមរយៈការនាំចូលប្រៀបធៀប។ `webc dl` នឹងកុំប៊ីលចំណុចចូលគ្រឿងអនុភាព ម៉ូឌុល JS ជំនួយដែលចំណុចចូលយោងដល់ និងម៉ាក្រូ `$i18n` នៅក្នុង `default.js`។ `webc add` ដំឡើងម៉ូឌុលនេះដោយស្វ័យប្រវត្តិ បើដំឡើងដោយឡែក ត្រូវប្រើ `webc add '$i18n'` បន្ទាប់ពីបង្ហោះទៅ CDN វាត្រូវគ្នានឹង `$i18n.js`។

### `site [mode]`

ប្រើ `webc site app` `webc site page` ឬ `webc site s3` ដើម្បីជ្រើសរើសរបៀបសាងសង់។ បើមិនបានបញ្ជាក់ ទីនោះសាងសង់ `page`។ ក្នុងផ្ទះឃ្លាន អាចប្រើ `bun site` ជំនួស `webc site`។

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` សមស្របសម្រាប់ WebView លើទូរសព្ទ។ ច្រកចូលប្រើផ្លូវទម្រង់ `#/zh/doc/dev`។ ទិន្នន័យទំព័រ ការបង្ហាញ ពាក្យទស្សន៍ និងពឹងផ្អែមកូដ ទាំងអស់រួមបញ្ចូលក្នុង JS មួយ។ រចនាប័ទ្យបង្កប់ក្នុងកញ្ចុំ ប្រើពត័យប្រព័ន្ធ។ API ប្រតិបត្តិការនៅតែផ្តល់ដោយកម្មវិធី។
- `page` ដាក់ដំណើរ `page/` ទាំងមូលទៅឌីរិទឈាគេហទំព័រ។ ផ្លូវនីមួយៗ តាមលម្អិត បង្កើត `index.html` ក្នុងឌីរិទ។ ចូល `/zh/doc/dev` អាចអានឯកសារដែលបានពិន្យាស្រីរង។ ការផ្លាស់ទីក្នុងគេហទំព័រ ផ្ទុក JSON តាមត្រូវការ។ រក្សា 404 RSS ផែនទីគេហទំព័រ រូបឈុត និងកញ្ចុំក្បម្ម `/c/`។
- `s3` ដំបូងឡើង បង្វិលវត្ថុក្រោម `assets/` ទៅឈ្មោះតំណាងធនធានឯករាជ្យ តាម Content-Type ដែលបានកំណត់ក្នុង `mime.json` រួចបន្ទាប់មក ប្រកាស `www/`។ ឈ្មោះតំណាងធនធានត្រូវអនុញ្ញាតឱ្យគេហទំព័រគោអានចម្បងដែន ហើយវិសាលភាព Cookie របស់គេហទំព័រគោ ត្រូវបញ្ចក់ឈ្មោះតំណាងធនធាន។ ឯកសារ HTML និង SEO ស្នាក់នៅគេហទំព័រគោ។

កំណត់ការប្រកាសក្នុង `site/site.nt` ពេលផ្លាស់ប្តូររបៀប គ្រាន់តែបញ្ជាឈ្មោះរបៀប។

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` ជាឌីរិទឈាទិន្នន័យចេញដែលប្រើរួមសម្រាប់របៀបទាំងបី។ `ui_dir` កំណត់ឌីរិទទំព័រក្បម្ម `from` កំណត់ភាសាបើក។
- `page.prefix` កំណត់ផ្លូវធនធាន លម្អិតជា `/a/`។ ប្តូរទៅ `/static/` ធនធានក៏ត្រូវបានរៀបទុកក្នុង `page/static/` ដែរ។
- `s3.prefix` បំពេញដោយឈ្មោះតំណាងធនធានឯករាជ្យ និងផ្លូវ។ សូមជំនួសឈ្មោះតំណាងឧទាហរណ៍មុនពេលប្រកាស។ កំណត់ `s3.extensionless` ជា `false` អាចរក្សាខាត់ដើមរបស់ឯកសារផ្សេងៗ។
- របៀបគេហទំព័រទាំងពីរ អាចកំណត់ `ext: .html` ដើម្បីរក្សាខាត់ទំព័រ និងកំណត់ `cdn_out` ដើម្បីកំណត់ឌីរិទទិន្នន័យចេញធនធានដាច់ដោយឡែក។ ឌីរិទទិន្នន័យចេញត្រូវបានដោះស្រាយធៀបជាមួយឌីរិទប្រតិបត្តិការ ពេលសាងសង់ នឹងត្រូវបានសម្អាត សូមប្រើឌីរិទជាក់លាក់។
- កំណត់ `tran: true` នៅកម្រិតខ្ពស់ អាចដំណើរការការបកប្រែបន្ថែមមុនពេលសាងសង់ លម្អិតបិទ។

`publish` គ្រោងទៅឯកសារកំណត់ JS នៅក្នុងឌីរិទដូចគ្នាជាមួយ `site.nt` ត្រូវបានផ្ទុកពេលសាងសង់។ ឧទាហរណ៍ខាងក្រោមធ្វើឱ្យ Page រៀបចំពឹងផ្អែម ហើយឱ្យ S3 ផ្ទុក `icode` ជានចកំណត់ពី jsDelivr។ បើ Page ក៏ប្រើគម្រោងដូចគ្នា ដាក់ `page: { importmap }` ចូលក្នុងវត្ថុនាំចេញ។

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- គ្រាប់គន្លឹម `importmap` អាចត្រូវគ្នាពិតប្រាកដជាមួយម៉ូឌុល ឬប្រើខ្នាតកញ្ចុំដែលបញ្ចប់ដោយ `/` ដើម្បីត្រូវគ្នាជាមួយផ្លូវក្នុង។ តម្លៃនៃការគ្រោងខ្នាតក៏ត្រូវបញ្ចប់ដោយ `/` ដែរ។ បើមិនបានគ្រោង ប្រើការរៀបចំពឹងផ្អែមក្នុងកន្លែង។ App តែងតែរៀបចំពឹងផ្អែម។
- លម្អិតគ្រាន់តែរក្សាទុកក្នុងថង។ ដើម្បីបង្វិលពេលសាងសង់ បន្ថែម `async upload(key, buf, mime)` ទៅក្នុង `s3` នៃការកំណត់ JS។ សរសេរ `buf` ដដែលទៅវត្ថុដែលគឺ `prefix + key` ដាក់ Content-Type ជា `mime`។ កម្មវិធីសាងសង់រង់ចាំការបង្វិលឱ្យអស់ បើបង្វិលមិនបាន គួរលើកលើក។ តម្លៃបង្វិលមិនចូលរួមក្នុងការដាក់ឈ្មោះទេ។
- ឈ្មោះធនធានមកពីហាសរបស់ទម្រង់ចុងក្រោយ។ កម្មវិធីសាងសង់ដំបូងឡើង ដោះស្រាយឯកសារដែលត្រូវបានយោង រួចសរសេរវិញការយោង និងគណនាហាសរបស់ឯកសារកម្រិតខ្ពស់។ បើក្រងបង្កើតវដ្ត សាងសង់មិនបាន ហើយរៀបរាប់ខ្សែសង្វៀនយោង។

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ឬ `-c` កំណត់ឯកសារកំណត់គេហទំព័រ លម្អិតអាន `site/site.nt`។
- `--preview` ដំណើរការសេវាកម្មមើលមុនក្រោយសាងសង់ អាសយដ្ឋានត្រួតពិនិត្យកំណត់ដោយ `preview.host` និង `preview.port`។

### `i18n`

ស្កេន ពាក្យធាតុប្រមូលទាំងអស់ក្នុងថត compile បង្កើត language pack development ដោយ module ធាតុប្រមូល ឬ production ដោយ content hash រួម។

- `--dir`: ថត array ស្កេន លំនាំល្អ `['ui']`
- `--from`: កូដភាសាប្រភព fallback លំនាំល្អ `zh`
- `--mode`: mode compile គាំទ្រ `prod` និង `dev` លំនាំល្អ `prod`
- `--suffix`: បន្ទប់ឈ្មោះឯកសារ production pack ប្រសិនបើ set ជា empty string បញ្ចេញឈ្មោះ hash ទំន លំនាំល្អ `.js`
- `--out`: local output directory លំនាំល្អ `dist/i18n`
- `--s3`: ផ្ញើ production language pack ទៅ object storage រួចសរសេរ តំណក្នុង `lang_map` លំនាំល្អ `false`
- `--tran`: បម្រើ `tran` បកប្រែ ពាក្យ មុន compile លំនាំល្អ `false`
- `--include-demo`: តើរួមបញ្ចូល ពាក្យក្នុងថត `demo` ឬអត់ លំនាំល្អ `false`

### `tran`

បម្រើ [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ពិនិត្យ syntax `.nt` មួយដង និង interpolation variables រួច បម្រើ [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) បកប្រែ ពាក្យ និង ឯកសារ។

- `--dir`: ថត array ដែលត្រូវបកប្រែ ប្រសិនបើទទេ ហើយ `i18n.nt` មាន តាម rules ឯកសារកំណត់
- `-c, --conf`: កំណត់ path ឯកសារកំណត់ task
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `-t, --to`: កំណត់ កូដភាសា target array គាំទ្រ comma ចែក ឬ បញ្ជាក់ចម្អ
- `--api-conf`: path ឯកសារកំណត់ model API (លំនាំល្អ រក្សា `I18N_API_CONF` ឬ system config directory `i18n.site/api.nt`)
- `-j, --jobs`: ដែនកំណត់ concurrent បកប្រែ global
- `--theirs`: ពេលមាន Git conflict marker ជាលេស adopt merge ផ្នែក លំនាំល្អ `false`
- `--purge`: clear ឯកសារបកប្រែ cache នៅថត target រួច exit មិន request បកប្រែ API លំនាំល្អ `false`
- `--check`: បម្រើ `.nt` ធម្មតា ពិនិត្យ មុនបកប្រែ អាច skip ដោយ `--no-check` លំនាំល្អ `true`
- `--plain`：បង្អែមបង្ហាញព្រីសេសនិទាហភាពបកប្រែតាមជួរ ដោយព្រីម្មត្បវេ ក្នុង terminal នឹងធ្វើបច្ចុប្បន្នភាពជួរព្រីសេសនិទាហភាពដោយស្វ័យប្រវត្តិ ដោយព្រីម្មត្បវេ `false`
- `--quiet`：បិទការបង្ហាញព្រីសេសនិទាហភាពបកប្រែពេលជាក់ស្តែង ដោយព្រីម្មត្បវេ `false`
- `--retry`៖ ចំនួនដងសាកសរសេរឡើងវិញដោយស្វ័យប្រវត្តិ នៅពេលឯកសារខ្លះបរាជ័យ តម្លៃលំនាំដើមគឺ `3`

## ចំណុចប្រទាក់កម្មវិធី

ម៉ូឌុលបញ្ជាបន្ទាប់នីមួយៗស្ថិតនៅក្នុង `@webc.site/cli/cmd/`។ ដោយលំនាំដើម អនុគមន៍ដែលនាំចេញទទួលវត្ថុជម្រើស ឬប៉ារ៉ាម៉ែត្រតាមទីតាំង ដោយឈ្មោះប៉ារ៉ាម៉ែត្រជាទម្រង់ snake_case ដែលត្រូវគ្នានឹងជម្រើសខ្សែបញ្ជា។

- `cmd/new.js`៖ `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` បង្កើតថតគ្រឿងអនុភាគ និងប្រគល់ត្រឡប់ផ្លូវពេញរបស់វា។
- `cmd/dev.js`៖ `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` ដោយលំនាំដើម `comp` ទទេ `port` ជា `3000` និង `host` ជា `127.0.0.1`។ ប្រគល់ត្រឡប់ `{ web, url }` ហើយក្នុងរបៀបគេហទំព័រទាំងមូល រួមមាន `conf` ដែលត្រូវបានធ្វើឱ្យស្តង់ដារផងដែរ។
- `cmd/dl.js`៖ `dl({ ui_dir, cwd, from_lang, out, tran })` ដោយធម្មតាបញ្ចេញទៅ `dist/dl` ហើយប្រគល់ត្រឡប់ `{ out_dir, comp_li, manifest }`។
- `cmd/pub.js`៖ `pub({ dl_dir, cwd, out, name, version })` ដោយធម្មតាអានពី `dist/dl` ហើយបញ្ចេញទៅ `dist/pub` ឈ្មោះកញ្ចប់គឺ `@webc.site/ui` ហើយប្រគល់ត្រឡប់ `{ out_dir, name, version, comp_li }`។
- `cmd/add.js`៖ `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` ដោយធម្មតាប្រភពគឺ `@webc.site/ui` ហើយបញ្ចេញទៅ `src/ui`។ `fetchFn` អាចជំនួសការស្នើសុំតាមបណ្តាញ ខណៈ `cdn_li` កំណត់បញ្ជីម៉ាស៊ីនមេ CDN។ ប្រគល់ត្រឡប់ `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`។
- `cmd/i18n.js`៖ `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` ដោយធម្មតាស្កេន `['ui']` របៀប `prod` ហើយបញ្ចេញទៅ `dist/i18n` ហើយប្រគល់ត្រឡប់ `{ manifest, lang_map, asset_li, diag_li }`។
- `cmd/tran.js`៖ `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`។ បើ `clear` ជាពិត ប្រគល់ត្រឡប់ `{ cleared }` មិនផ្តើមប្រគល់ត្រឡប់លទ្ធផលបកប្រែរបស់ SDK។ `on_progress(ev)` ទទួលព្រឹត្តិការណ៍វឌ្ឍនភាព ដែលវាលព្រឹត្តិការណ៍រួមមាន `kind`、`done`、`total`、`hit`、`fail`、`out` និង `msg`។ ម៉ូឌុលនេះក៏នាំចេញ `progressRender(plain, out)` ផងដែរ ដែលប្រគល់ត្រឡប់អនុគមន៍ត្រឡប់មកវិញសម្រាប់បង្ហាញវឌ្ឍនភាព។
- `cmd/site.js`៖ `site(cwd)` ប្រគល់ត្រឡប់ភារកិច្ចកសាងគេហទំព័រដែលបានកំណត់អនុគមន៍ត្រឡប់មកវិញសម្រាប់បកប្រែ និងអនុគមន៍ត្រឡប់មកវិញសម្រាប់បញ្ចេញសមាសភាគ ដែលអាចបន្តកំណត់ជាខ្សែបន្ត និងហៅ `build()`។

តម្លៃលំនាំដើមរបស់ជម្រើសត្រូវបានប្រមូលផ្តុំនៅក្នុង `@webc.site/cli/const.js` រួមមាន `DEFAULT_UI_DIR`、`DEFAULT_FROM`、`DEFAULT_OUT`、`DEFAULT_DL_OUT`、`DEFAULT_PUB_OUT`、`DEFAULT_DEST`、`DEFAULT_PKG`、`DEFAULT_SUFFIX` និង `DEFAULT_RETRY`។

## ឯកសារកំណត់

### កំណត់ បកប្រែ task `i18n.nt`

ពេល បម្រើ `webc tran` ហើយមិនបានកំណត់ `--dir` នៅ working directory ស្វែងរក `i18n.nt` ៖

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: path ថត `i18n` ដែលត្រូវស្កេន ឬ wildcard pattern
- `from`: កូដភាសាប្រភព
- `to`: list កូដភាសា target ប្រសិនបើមិនបានបញ្ចុះ បកប្រែទៅភាសាទាំងអស់ដែលគាំទ្រ

ឯកសារកំណត់ model API `api.nt` glossary `i18n.term.nt` និង translation cache mechanism ត្រូវបាន [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) គ្រប់គ្រងរួម។

### អថិវរីយ៉ែល ផ្ញើ object storage

ពេលប្រើ `webc i18n --s3` តាមរយៈ [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) បង្វិលកញ្ចុំភាសាតាមហាសទម្រង់ ប្រើ `--suffix` ដើម្បីកំណត់រៀបទុកជាវត្ថុដែលមានខាត់ ឬគ្មានខាត់។
