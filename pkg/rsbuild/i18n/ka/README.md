# @webc.site/rsbuild

webc-ისთვის [Rsbuild](https://rsbuild.dev/) კომპილაციის პლგინი, სტილის შემოწმების ინსტრუმენტი და საერთო ბუტსტრაპის გენერატორი.

პასუხობს Stylus კომპილაციისა და კომპონენტთაშორისი სტილის შეზღუდვების შემოწმების შეკრებაზე, `$i18n` მაკროების გადაწერაზე კომპონენტის/დემონსტრაციის საზღვრების მიხედვით, განვითარების ფაზაში საჭირო ენის პაკეტებისა და SSE ცხელი განახლების ინტერფეისის მიწოდებაზე, და runtime ბილიკების მაპირებისა და ბუტსტრაპ კოდის გენერაციაზე.

## გამოყენება

მაგალითი [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ფაილიდან:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus და $i18n კომპი
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// კომპონენტის სტილის წესების ვალიდაცია (კომპონენტებს შორის @import დაშვებული არ არის _.styl ფაილებში)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ინტერფეისი

### rsbuildConf

`rsbuildConf(opts)` ქმნის Rsbuild-ის კონფიგურაციის სრულ ობიექტს:

- უნივერსალური ოპციები: `cwd`, `entry`, `out_dir` (ნაგულისხმევი `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ოუტპუტისა და გვერდის ოპციები: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` და მოვლენების ნაკლის ბილიკი `I18N_WATCH_PATH` (`'/_i18n_watch'`) და დახმარებითი ფუნქციები `compDirFind`, `devLangLoad` გამოტანილია ნაგულისხმევი შესვლის წერტილიდან:

- `.styl`-ის ტრანსფორმაციის წინ ივრცელებება `stylCheck`
- `.js` მოდულის, რომელიც შეიცავს `$i18n`, დამუშავებისას ზევით ძებნა უახლოესი `i18n/<from_lang>/_.nt` (და `demo/` დირექტორიის საზღვარზე ავტომატური გადმოჭრა, რათა დემონსტრაციის ფაილები არ გადავიდნენ საზღვარს და შემთხვევით გამოიყენონ კომპონენტის საკუთარი ტერმინოლოგია)
- პროდუქციის რეჟიმში მთავარი პაკეტის ტერმინოლოგია `manifest`-ის გავლით იკომპილმირება `i18nReg`-ად, დემო პაკეტი `demo_manifest`-ის გავლით `i18nComp`-ად; დეველოპერ სერვერში ინკორპორირებულია `/_i18n/<comp_key>/<lang>.js` თავსებაზე დაფუძნებული კომპილაციის ინტერფეისი და `.nt` ფაილების მოსმენის SSE push

### boot და runtimeMapBuild

`@webc.site/rsbuild/boot.js`-დან იმპორტი:

- `runtimeMapBuild()`：`@webc.site/i18n`-ისა და ჩაშენებული CSS ინჟექტორის რეალურ გზებს ანალიზებს, სინქრონულად აბრუნებს Rsbuild-ის `alias`-სა და `dl`-ის აწყობისთვის `dl_map`-ს
- `i18nBootCode(opts)`: გამოქმედებს განზიარებულ `langConf` და `/_i18n_watch` დეველოპერ მოსმენის boot-კოდს

### stylCheck და stylCompile

`@webc.site/rsbuild/stylCheck.js`-დან იმპორტი:

- `stylCheck(code, file_path)`: შემოწმებს ყველა `/_.styl`-ზე მთავრება მისაბრუნველ ფაილში `@import` წესის არსებობას; კომპონენტებს შორის მითხვემის პოვნისას ამოყრის სტრუქტურულ შეცდომას და იგვირნებს, რომ `_.js`-ში უნდა შესრულდეს import
- `stylCompile(code, file_path, compress = false)`: ჯერ ივრცელებს `stylCheck`-ს, შემდეგ [Stylus](https://stylus-lang.com/) მეშვეობით კომპილაციას pure CSS სტრიქუნად
