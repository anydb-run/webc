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

build ធាតុប្រមូលឯករាជ្យ zero-npm dependency 2 ជំហាន រួចទាញយកទៅថតគោលដៅ ៖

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

### `site`

Build គេហទំព័រ display component static ដែលអាច publish, បង្កើត HTML ពហុភាសា, `/ls/<lang>.json`, language pack demo ធីរកិច្ច ដោយឯករាជ្យ `/i18n/demo/<Comp>/<lang>.js` ព្រមទាំង ធីរកិច្ច online ឆ្លងក្លា ផ្សព្វផ្សាយ `/c/`។

- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--site-dir`: ថត source code វេបសាយបង្ហាញ លំនាំល្អ `site`
- `--conf, -c`：ផ្លូវ config file សម្រាប់ គេហទំព័រ, ដោយខ្លួនឯង មើល `<site-dir>/site.nt`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--ext`：extension សម្រាប់ តំណ route (ឧ. `.html` ឬ ខ្សែអក្សរទទេ)
- `--out`: output directory លំនាំល្អ `dist/site`
- `--suffix`: បន្ទប់ឈ្មោះឯកសារ language pack content hash លំនាំល្អ `.js`
- `--s3`：upload ធីរកិច្ច language pack production របស់ គេហទំព័រ មេ តាមរយៈ [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) ទៅ object storage, ដោយខ្លួនឯង `false`
- `--tran`：មុន build, ដំណើរការ `tran` បកប្រែ incremental (បើមាន `i18n.nt` នៅ root directory គឺបកប្រែទាំងមុខតាម rules របស់វា), ដោយខ្លួនឯង `false`
- `--preview`：បន្ទាប់ពី build, start សេវា HTTP preview ក្នុង local (រួមទាំង 404 fallback), ដោយខ្លួនឯង `false`
- `--port`: ព្រិល local preview លំនាំល្អ `4173`
- `--host`: អាស័យភាព host local preview លំនាំល្អ `127.0.0.1`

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

ពេល បើក `--s3` តាមរយៈ [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) ផ្ញើ language pack តាម content hash ប្រើ `--suffix` កំណត់ ថា តើ បានសរសេរ ជា object ដែលមាន extension ឬ object គ្មាន បន្ទប់។
