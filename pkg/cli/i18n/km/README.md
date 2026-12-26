# @webc.site/cli

ឧបករណ៍ command-line `webc` ទទួលខុសត្រូវការបង្កើត scaffolding សម្រាប់កម្មវិធី ពិសោធន៍ hot-update ការ build web component ឯករាជ្យពីរជំហាន ការសម្របសម្រួលកម្មវិធីដោយស្មើរ git និង symbolic link ផ្លូវ relative ការបកស្រង់កម្មវិធីពហុភាសា និងការបង្កើតគេហទំព័រ static display។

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

Build កម្មវិធីឯករាជ្យពីរជំហាន ឬសម្របសម្រួលកម្មវិធី symbolic link ពីឃ្លាំង `webc` នៃទីតាំងសម្តែង។

```sh
# ជំហានទី ១: compile ui/ ជាធាតុប្រមូលដែលអាចទាញយកបាន ដែលមាន readability ផ្លូវ relative zero-npm dependency (dist/dl)
webc dl

# ជំហានទី ២: generate ពី dist/dl ជាផលិតផល compressed និង online URL import សម្រាប់ CDN/npm ប្រកាស (dist/pub)
webc pub

# Clone ឬ update `../webc` នៅទីតាំងសម្តែង ស្កេនការណ៍របស់ project ហើយ symbolic link កម្មវិធី និង transitive dependency របស់វា ទៅ `ext/webc`
webc add

# បង្កើត symbolic link ដោយផ្ទាល់ទៅកម្មវិធីដែលបានកំណត់ ឬរលូត `git pull` ដើម្បីប្រើឃ្លាំងក្នុងកន្លែងវិញ
webc add Copy --no-pull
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

តួអក្សរដំបូងកំណត់ប្រភេទ scaffolding។ ថតដែលមានស្រាប់មិនត្រូវបានសរសេរជំនួស។

- `webc new motionCurve` ប្រើទម្រង់ឈ្មោះ camelCase បង្កើតចំណុចចូលស្គ្រីបសុទ្ធ `_.js` និង `i18n/<from>/README.md` ដែលទុកមិនចេញផ្សាយជាបណ្តោះអាសន្ន។
- `webc new Alert` ប្រើទម្រង់ឈ្មោះ PascalCase បង្កើតចំណុចចូល component ស្ទីល ឯកសារណែនាំ ពាក្យ component និងការបង្ហាញដាច់ដោយឡែក។

- `<name>`: ពាក្យ positional ធាតុចាំបាច់ ឈ្មោះធាតុប្រមូល
- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--cat`៖ ឈ្មានប្រភេទដែលសរសេរចូល `site/compGroup.js` (កាម៉ែលកេសតូចលំនាំដើមចាត់ទុក `cat_js`)

### `check`

អនុវត្តរួម ការពិនិត្យឯកតាស្ទីល ការការពារក្រមស្តាទិករបស់ឃ្លាំង ការពិនិត្យលីងសុប `ext/webc` (បើមាន ពិនិត្យតាមមូលដ្ឋានស្រប `../webc/ui`) និង `knip`។ ពេលមានកំហុស ចាកចេញដោយកូដស្ថានភាពមិនស្មើសូន្យ។

### `dev [comp]`

Start ការ debug isolated សម្រាប់ component តែមួយ ឬ development server សម្រាប់ គេហទំព័រ display។

- `[comp]`: ឈ្មោះធាតុប្រមូល optionable ប្រសិនបើមិនបានបញ្ចុះ ដំណើរការវេបសាយបង្ហាញទាំងមូល
- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--site-dir`: ថត source code វេបសាយបង្ហាញ លំនាំល្អ `site`
- `--conf, -c`：ផ្លូវ config file សម្រាប់ គេហទំព័រ, ដោយខ្លួនឯង មើល `<site-dir>/site.nt`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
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

### `add [comp..]`

នៅទីតាំងសម្តែងនៃ project ម្ចាស់ clone ឬ fast-forward pull ឃ្លាំង `webc` ដោយស្វៀយប្រវត្តិ (ដោយ default `../webc`) ស្កេន source code នៃ project ព្រមទាំង built-in view ដែលបើកនៅ `site.nt` រួច symbolic link កម្មវិធីដែលត្រូវការ និង transitive dependency របស់វា តាមផ្លូវ relative ទៅ `ext/webc`។ ប្រសិនបើ workspace មានការបម្រែបម្រួលមិនទាន់ commit ឬ offline នឹងរក្សា local copy និងបន្តសម្របសម្រួល symbolic link។

- `[comp..]`៖  argument ទីតាំងដែលអាចជ្រើសរើស បើមិនបានកំណត់ នឹងស្កេនការណ៍របស់ project ដោយស្វៀយប្រវត្តិ បើបានកំណត់ នឹងបង្កើត symbolic link តាមកម្មវិធីដែលបានផ្ដល់ និង transitive dependency របស់វា
- `--ext, --out`៖  directory ខាងក្រៅសម្រាប់កម្មវិធី ដោយ default `ext/webc`
- `--from`៖  កំណត់ថ្នក `ui` ក្នុងកន្លែងដោយផ្ទាល់ រលូត `git clone` និង `git pull`
- `--repo`៖  អាស័យដ្ឋាន ឃ្លាំង Git ដែលប្រើពេល clone `webc` ដោយ default `https://atomgit.com/anydb/webc.git`
- `--site-dir`៖  សម្រាប់ស្កេនការកំណត់ site និង directory ចូល ដែលបើក built-in view ដោយ default `site`
- `--pull` / `--no-pull`៖  តើប្រព្រឹត្តរក្សា `git pull` ឬអត់ នៅពេលឃ្លាំង `webc` បានមានចាំណាស់នៅទីតាំងសម្តែង ដោយ default `true`
- `--list`៖  បង្ហាញបញ្ជីកម្មវិធីដែលបាន symbolic link ព្រមទាំងស្ថានភាពរបស់វា
- `--check`៖  ពិនិត្យមើលតើមាន symbolic link រអ័ល ខុស ឬជ្រៀតជ្រែក ឬទេ បើមានបញ្ហា នឹង exit ដោយ status មិនមែន 0
- `--prune`៖  ទម្លាក់ symbolic link ដែល source code នៃ project ឬ transitive dependency មិនបានណែវវាទៀត

កម្មវិធីដែលប្រើពហុភាសា នឹង dependency តាម relative import របស់ `$i18n/_.js`។ `webc dl` នឹង compile entry point នៃកម្មវិធី JS module ជំនួយដែល entry point បានណែវ ព្រមទាំង macro `$i18n` នៅក្នុង `default.js`។ `webc add` នឹង symbolic link module នេះ និង transitive dependency របស់វា ដោយស្វៀយប្រវត្តិ ពេល symbolic link ដាច់ដោយឡែក ប្រើ `webc add '$i18n'` បន្ទាប់ពី publish ទៅ CDN គឺត្រូវគ្នានឹង `$i18n.js`។

### `site [mode]`

ប្រើ `webc site app` `webc site page` ឬ `webc site s3` ដើម្បីជ្រើសរើសរបៀបសាងសង់។ បើមិនបានបញ្ជាក់ ទីនោះសាងសង់ `page`។ ក្នុងផ្ទះឃ្លាន អាចប្រើ `bun site` ជំនួស `webc site`។

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` សមស្របសម្រាប់ WebView លើទូរសព្ទ។ ច្រកចូលប្រើផ្លូវទម្រង់ `#/zh/doc/dev`។ ទិន្នន័យទំព័រ ការបង្ហាញ ពាក្យទស្សន៍ និងពឹងផ្អែមកូដ ទាំងអស់រួមបញ្ចូលក្នុង JS មួយ។ រចនាប័ទ្យបង្កប់ក្នុងកញ្ចុំ ប្រើពត័យប្រព័ន្ធ។ API ប្រតិបត្តិការនៅតែផ្តល់ដោយកម្មវិធី។
- `page` ដាក់ឱ្យប្រើ `page/` ទាំងមូលនៅឌីរ៉ិចទូរីឡូតគេហទំព័រ។ ម៉ាស៊ីនមេត្រូវផ្គូផ្គង `/zh/doc/dev` ទៅ `/zh/doc/dev.html`។ ការផ្លាស់ទំព័រក្នុងគេហទំព័រផ្ទុក JSON តាមតម្រូវការ។ រក្សាទុក 404, RSS, ផែនទីគេហទំព័រ, រូបតំណាង និងកញ្ចប់សមាសភាគ `/c/`។
- `s3` បង្កើតត្រឹមនៅក្នុង memory ប៉ុណ្ណោះ។ Domain ធនធានផ្តល់ធនធាន hash និងខ្លឹមសារ `<hash>.md` ខណៈពេលគេហទំព័រចម្បងផ្តល់ទំព័រ បញ្ជី និង sitemap។ Domain ធនធានត្រូវអនុញ្ញាតឱ្យគេហទំព័រចម្បងអានឆ្លង domain។ ទំព័រដើមប្រើ `index.html` ទំព័រផ្សេងៗប្រើគ្លឺ object ដូចជា `zh` `zh/doc/dev` ដោយផ្ទាល់។ Link ចាស់ `/zh/` បញ្ជូន 301 ទៅ `/zh` រក្សា query parameter។

របៀបអនឡាញទាំងពីរ នឹងប្រចាំ [llms.txt](https://llmstxt.org/) និង `sitemap.xml` នៅឌីរិចឫសរបស់គេហទំព័រ។ ម៉ូដែលជ្រើសរើសភាសាពី `/llms.txt` រួចស្វែងរកខ្លឹមសារ Markdown ដែលត្រូវគ្នាពី `/zh/llms.txt`។ ម៉ាស៊ីនស្វែងរកគ្រាន់តែផ្ញើ `/sitemap.xml` វានឹងរាយបញ្ជីអង្កត់ gzip នៃភាសានីមួយៗ។ អាសយដ្ឋានខ្លឹមសាររបស់ `page` មានទម្រង់ដូច `/zh/doc/dev.md` ចំណែកអាសយដ្ឋានខ្លឹមសាររបស់ `s3` រៀបចំដោយ `s3.prefix` និងឈ្មោះឯកសារ។ សូមប្រាកដថាខ្លឹមសារអាចអានបានដោយសាធារណៈ។

សរសេរការកំណត់ចេញផ្សាយទៅក្នុង `site/site.nt` ដែល `url` ប្រើសម្រាប់បង្កើតអាសយដ្ឋានស្តង់ដារ និងតំណពេញនៅក្នុងបញ្ជី។

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` បញ្ជាក់ root directory បញ្ចេញសម្រាប់ `page` និង `app`។ `from` បញ្ជាក់ source language ដែលប្រើពេល scan ទំព័រ និងបកប្រែ។
- `lang.default` ជាភាសាដែលប្រើនៅពេលភាសារបស់អ្នកចូលមើលមិនត្រូវគ្នា ដោយខ្លាំងបង្អស់គឺ `en` វាត្រូវតែជាភាសាដែលគេសន្និដ្ឋានសង្ក្រីនគាំទ្រ; `lang.order` កំណត់លំដាប់អាទិភាពនៃមឯកសារភាសា។
- ប្រសិនបើអត្ថបទបកប្រែរបស់ទំព័រដែលបានចេញផ្សាយខ្វះ ទទេ ឬត្រូវបានសម្គាល់ថាជា"រាបស្នៀប" ការបង្កើតនឹងរៀបចំបញ្ជីឯកសារដែលខ្វះទាំងអស់ក្នុងម្តង ហើយរក្សាទុកឌីរ៉ិចទូរីឡូតនៃការចេញផ្សាយលើកមុន។
- `page.prefix` កំណត់ផ្លូវធនធាន លម្អិតជា `/a/`។ ប្តូរទៅ `/static/` ធនធានក៏ត្រូវបានរៀបទុកក្នុង `page/static/` ដែរ។
- `s3.prefix` បំពេញដោយឈ្មោះតំណាងធនធានឯករាជ្យ និងផ្លូវ។ សូមជំនួសឈ្មោះតំណាងឧទាហរណ៍មុនពេលប្រកាស។ កំណត់ `s3.extensionless` ជា `false` អាចរក្សាខាត់ដើមរបស់ឯកសារផ្សេងៗ។
- `page` អាចកំណត់ `cdn_out` ដើម្បីបញ្ជាក់ directory ធនធានបញ្ចេញផ្ទាល់ខ្លួន។ Directory បញ្ចេញត្រូវ resolve តាម working directory ហើយពេល build ត្រូវបានសម្អាត សូមប្រើ directory ឯកជន។
- កំណត់ `tran: true` នៅ top-level អាចរត់ incremental translation មុន local build។ S3 mode គ្រាន់តែរក្សា translation ដែលមានរួច។

`publish.js` និង `site.nt` ស្ថិតនៅក្នុងថតដូចគ្នា ហើយត្រូវបានផ្ទុកពេល build។ ឧទាហរណ៍ខាងក្រោមឱ្យ Page bundle dependency ហើយឱ្យ S3 ផ្ទុក `lang` version ជាក់លាក់ពី jsDelivr។ ប្រសិនបើ Page ក៏ប្រើ mapping ដូចគ្នា បន្ថែម `page: { importmap }` ចូលក្នុង export object។

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- គ្រាប់គន្លឹម `importmap` អាចត្រូវគ្នាពិតប្រាកដជាមួយម៉ូឌុល ឬប្រើខ្នាតកញ្ចុំដែលបញ្ចប់ដោយ `/` ដើម្បីត្រូវគ្នាជាមួយផ្លូវក្នុង។ តម្លៃនៃការគ្រោងខ្នាតក៏ត្រូវបញ្ចប់ដោយ `/` ដែរ។ បើមិនបានគ្រោង ប្រើការរៀបចំពឹងផ្អែមក្នុងកន្លែង។ App តែងតែរៀបចំពឹងផ្អែម។
- កំណត់ `s3.publish(assets, pages)` ក្នុង `publish.js`។ Builder ប្រមូលបញ្ជីពេញលេញនៅក្នុងមេម៉ូរី រង់ចាំ callback ប្រកាសបញ្ចប់។ ធាតុទាំងពីរ ប្រើ path ជា key និង `[Buffer, MIME type]` ជា value។ បើមិនកំណត់ callback ក៏ build តែមួយ។
- S3 បង្កើត និង compress HTML តាមភាសា។ ទំព័រ ផ្ទុក styles, import mapping និង business scripts តាម `/B.js` ថេរ។ តំណភ្ជាប់ពហុភាសា ត្រូវបាន សរសេរ ចូល sitemap។
- ពេលបញ្ចេញ ត្រូវកំណត់ `Content-Type` តាមប្រភេទអង្គភាព។ ផ្ញើឡើងធនធានហាសជាមុនសិន។ ពេលភ្ជាប់ជាលើកដំបូង ត្រូវសរសេរ `B.js` មុន បន្ទាប់មកសរសេរទំព័រធម្មតា និងទំព័រដើម។ ក្នុងការបញ្ចេញលើកក្រោយ បន្ទាប់ពីទំព័រដើម ត្រូវប្តូរទៅ `B.js`។ សម្រាប់ `/B.js` ត្រូវកំណត់ `Cache-Control: no-store` ហើយឱ្យ CDN និងថ្នេរការងាររបស់សេវាកម្មលោតផុតកាស្ជ។
- `webc site s3 --preview` ផ្តល់ ទំព័រ និង ធនធាន ស្តាតិក ដោយផ្ទាល់ពី មេម៉ូរី បំលែង callback ប្រកាស។ លើកលែងតែ root path អាសយៈដែលមាន trailing slash ត្រូវបាន 301 redirect ទៅ អាសយៈគ្មាន trailing slash ហើយ រក្សា query parameters។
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
- `cmd/dev.js`៖ `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })` ដែលតម្លៃលំនាំដើមរបស់ `comp` គឺទទេ `port` គឺ `3000` និង `host` គឺ `127.0.0.1`។ វាត្រឡប់មកវិញជា `{ web, url }` ហើយរបៀបគេហទំព័រទាំងមូលក៏រួមមាន `conf` ដែលបានធ្វើឱ្យស្តង់ដារផងដែរ។
- `cmd/dl.js`៖ `dl({ ui_dir, cwd, from_lang, out, tran })` ដោយធម្មតាបញ្ចេញទៅ `dist/dl` ហើយប្រគល់ត្រឡប់ `{ out_dir, comp_li, manifest }`។
- `cmd/pub.js`៖ `pub({ dl_dir, cwd, out, name, version })` ដោយធម្មតាអានពី `dist/dl` ហើយបញ្ចេញទៅ `dist/pub` ឈ្មោះកញ្ចប់គឺ `@webc.site/ui` ហើយប្រគល់ត្រឡប់ `{ out_dir, name, version, comp_li }`។
- `cmd/add.js`៖  `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` clone ឬ pull ឃ្លាំង `webc` នៃទីតាំងសម្តែង ហើយ symbolic link កម្មវិធី និង transitive dependency តាមផ្លូវ relative ត្រឡប់មក `{ created, skipped, repo, action }` ក្រៅពីនេះ export `addCheck(cwd, ext_dir, from)` `addPrune(cwd, ext_dir, from, site_dir)` ព្រមទាំង constant ស្ថានភាព `ST_OK` `ST_WRONG` `ST_REAL` `ST_BROKEN`។
- `cmd/i18n.js`៖ `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` ដោយធម្មតាស្កេន `['ui']` របៀប `prod` ហើយបញ្ចេញទៅ `dist/i18n` ហើយប្រគល់ត្រឡប់ `{ manifest, lang_map, asset_li, diag_li }`។
- `cmd/tran.js`៖ `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`។ បើ `clear` ជាពិត ប្រគល់ត្រឡប់ `{ cleared }` មិនផ្តើមប្រគល់ត្រឡប់លទ្ធផលបកប្រែរបស់ SDK។ `on_progress(ev)` ទទួលព្រឹត្តិការណ៍វឌ្ឍនភាព ដែលវាលព្រឹត្តិការណ៍រួមមាន `kind`、`done`、`total`、`hit`、`fail`、`out` និង `msg`។ ម៉ូឌុលនេះក៏នាំចេញ `progressRender(plain, out)` ផងដែរ ដែលប្រគល់ត្រឡប់អនុគមន៍ត្រឡប់មកវិញសម្រាប់បង្ហាញវឌ្ឍនភាព។
- `cmd/site.js`៖ `site(cwd)` ប្រគល់ត្រឡប់ភារកិច្ចកសាងគេហទំព័រដែលបានកំណត់អនុគមន៍ត្រឡប់មកវិញសម្រាប់បកប្រែ និងអនុគមន៍ត្រឡប់មកវិញសម្រាប់បញ្ចេញសមាសភាគ ដែលអាចបន្តកំណត់ជាខ្សែបន្ត និងហៅ `build()`។

តម្លៃ default នៃ options កណ្តាលនៅ `@webc.site/cli/const.js` រួមមាន `DEFAULT_UI_DIR` `DEFAULT_SITE_DIR` `DEFAULT_EXT_DIR` `DEFAULT_FROM` `DEFAULT_OUT` `DEFAULT_DL_OUT` `DEFAULT_PUB_OUT` `DEFAULT_PKG` `DEFAULT_WEBC_REPO` `DEFAULT_SUFFIX` និង `DEFAULT_RETRY`។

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
