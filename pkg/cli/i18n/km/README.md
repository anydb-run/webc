# @webc.site/cli

`webc` ជាឧបករណ៍ command-line ដែលទទួលខុសត្រូវ ក្នុងការបង្កើត scaffolding ធាតុប្រមូល ការ debug hot-update ការ build ធាតុប្រមូល Web ឯករាជ្យ 2 ជំហាន ការទាញយក និងដំឡើងធាតុប្រមូល zero-npm ការបកប្រែ និង compile ភាសាច្រើន ព្រមទាំងការ build ផលិតកម្ម Web និង Lynx។

ពាក្យបញ្ជាកូននីមួយៗ ត្រូវបាន export ជា module តាម path អាច invoke ដោយរបៀប programmatic នៅក្នុង script Node ឬ Bun។

## ដំឡើង

ដំឡើងឧបករណ៍ command-line ទូទៅ (ត្រូវដំឡើង [Bun](https://bun.sh/) ជាមុន) ៖

```sh
bun i -g @webc.site/cli
```

## ប្រើ

បង្កើត និងមើល ធាតុប្រមូលតែមួយ ឬ វេបសាយបង្ហាញពេញលេញ ៖

```sh
# បង្កើត ធាតុប្រមូល រូបរាង ពាក្យ និង ទំព័រមើល ក្រោម ui/Alert
webc new Alert

# ដំណើរការ server development វេបសាយបង្ហាញទាំងមូល
webc dev

# ដំណើរការ server debug ធាតុប្រមូលតែមួយ រួមបញ្ចូល Lynx bundle service និង desktop container
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

បកប្រែ និង build វេបសាយទាំងមូល ឬ application 2 ផ្នែក ៖

```sh
# ពិនិត្យ syntax .nt រួច run បកប្រែ incremental តាមរយៈ @i18n.site/sdk
webc tran

# compile តែ language pack 2 ផ្នែក ទៅ dist/i18n
webc i18n --target all

# compile language pack រួច build ផលិតផល production Web និង Lynx
webc build --target all

# build វេបសាយបង្ហាញឯករាជ្យ (export /c/ ធាតុប្រមូល online ក្នុងពេលតែមួយ) អាចដំណើរការ local preview service ផង
webc site --preview
```

## ពាក្យ command-line

### `new <name>`

បង្កើត scaffolding ធាតុប្រមូល functional លុបតែ ក្នុងថតធាតុប្រមូលដែលបានកំណត់។

- `<name>`: ពាក្យ positional ធាតុចាំបាច់ ឈ្មោះធាតុប្រមូល
- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`

### `dev [comp]`

ដំណើរការ server development ធាតុប្រមូលតែមួយ ឬ វេបសាយបង្ហាញទាំងមូល។

- `[comp]`: ឈ្មោះធាតុប្រមូល optionable ប្រសិនបើមិនបានបញ្ចុះ ដំណើរការវេបសាយបង្ហាញទាំងមូល
- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--port`: ព្រិល Web debug លំនាំល្អ `3000` (Lynx service ប្រើ `port + 1`)
- `--host`: អាស័យភាព host ដែល listen លំនាំល្អ `127.0.0.1`
- `--lynx`: ដំណើរការ Lynx compile development server និង `/_webc_reload` auto-reload channel ក្នុងពេលតែមួយ លំនាំល្អ `false`
- `--desktop`: បើក Lynx debug រួចដំណើរការ `desktop/lynxtron` desktop debug host លំនាំល្អ `false`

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
- `--from`: ប្រភពធាតុប្រមូល គាំទ្រ npm ឈ្មោះ package ថត local ឬ remote HTTP address លំនាំល្អ `@webc.site/ui`
- `-o, --out`: ថត target write លំនាំល្អ `src/ui`
- `--lang`: កំណត់ list កូដភាសាដែលទាញយក (fallback ភាសាប្រភព តែងបានរក្សា; ប្រសិនបើមិនបានបញ្ចុះ ទាញយកភាសាទាំងអស់ដែលមាន)
- `--force`: ពេលមានឯកសារដែលបាន edit manual local បង្ខំ overwrite លំនាំល្អ `false`

### `site`

build វេបសាយបង្ហាញធាតុប្រមូល static ដែលអាចប្រកាសបាន បញ្ចេញ component list JSON និង Markdown ឯកសារ ក្នុងភាសានីមួយៗ រួច mount ឯករាជ្យ ប្រកាស pack នៅ `/c/` (រួមបញ្ចូល `/c/dl/`)។

- `--ui-dir`: ថត root របស់ component library លំនាំល្អ `ui`
- `--site-dir`: ថត source code វេបសាយបង្ហាញ លំនាំល្អ `site`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--out`: output directory លំនាំល្អ `dist/site`
- `--suffix`: បន្ទប់ឈ្មោះឯកសារ language pack content hash លំនាំល្អ `.js`
- `--s3`: ផ្ញើ production language pack ទៅ object storage តាមរយៈ [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) លំនាំល្អ `false`
- `--tran`: បម្រើ `tran` បកប្រែ incremental មុន build លំនាំល្អ `false`
- `--preview`: បន្ទាប់ពី build ដំណើរការ local HTTP preview service (រួម SPA fallback) លំនាំល្អ `false`
- `--port`: ព្រិល local preview លំនាំល្អ `4173`
- `--host`: អាស័យភាព host local preview លំនាំល្អ `127.0.0.1`

### `i18n`

ស្កេន ពាក្យធាតុប្រមូលទាំងអស់ក្នុងថត compile បង្កើត language pack development ដោយ module ធាតុប្រមូល ឬ production ដោយ content hash រួម។

- `--dir`: ថត array ស្កេន លំនាំល្អ `['ui']`
- `--from`: កូដភាសាប្រភព fallback លំនាំល្អ `zh`
- `--target`: គោលដៅ compile គាំទ្រ `web`, `lynx` ឬ `all` លំនាំល្អ `web`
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
- `--retry`៖ ចំនួនដងសាកល្បងឡើងវិញដោយស្វ័យប្រវត្តិ នៅពេលមានឯកសារខ្លះបរាជ័យ តម្លៃលំនាំដើមគឺ `1`

### `build`

បម្រើ production language pack compile, `$i18n` abstract syntax tree replace និង Rsbuild 2 ផ្នែក build។

- `--entry`: path ឯកសារ entry ប្រសិនបើមិនបានបញ្ចុះ auto រក `demo/_.js` ឬ `_.js` ក្រោមធាតុប្រមូលដំបូង
- `--dir`: ថត array ស្កេន ពាក្យ លំនាំល្អ `['ui']`
- `--from`: កូដភាសាប្រភព លំនាំល្អ `zh`
- `--target`: គោលដៅ build គាំទ្រ `web`, `lynx` ឬ `all` លំនាំល្អ `web`
- `--suffix`: បន្ទប់ production language pack លំនាំល្អ `.js`
- `--out`: root output directory លំនាំល្អ `dist`
- `--s3`: ផ្ញើ language pack ទៅ object storage និង inject online URL ទៅ entry config លំនាំល្អ `false`
- `--tran`: បម្រើ `tran` ដោយ auto មុន build លំនាំល្អ `false`
- `--desktop`: រួម build Lynx ផលិតផល និង copy `main.lynx.bundle` ទៅ `desktop/lynxtron` លំនាំល្អ `false`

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
