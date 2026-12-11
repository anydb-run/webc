# @webc.site/rsbuild

Webc jaoks mõeldud [Rsbuild](https://rsbuild.dev/) kompilatsiooniplugina, stiilide kontrollija ja ühise käivituskoodi generaator.

Vastutab Stylus’i kompilatsiooni ja komponentidevaheliste stiilipiirangute kontrolli kinnitamise eest, muudab komponentide/demonstratsioonide piiride järgi `$i18n`-makte, pakub arendusfaasis vajaduslikke keelepakke ja SSE-põhist sooja värskendusliidest ning genereerib käitusaja teedehaarduse ja käivituskoodi.

## Kasutamine

Näide [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) failist:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereri konfiguratsioon WebC Stylus’i ja $i18n kompilatsiooniplugina lisaga
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Kontrollib komponentide stiilireegleid (komponentidevaheline @import failis _.styl on keelatud)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Liides

### rsbuildConf

`rsbuildConf(opts)` loob täieliku Rsbuildi konfiguratsiooniobjekti:

- Üldised valikud: `cwd`, `entry`, `out_dir` (vaikeväärtus `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Väljundi ja lehe valikud: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ning sündmusvoogu teed `I18N_WATCH_PATH` (`'/_i18n_watch'`) ja abifunktsioonid `compDirFind` ja `devLangLoad` eksportitakse vaikimisi sisendist:

- `stylCheck` käivitatakse enne `.styl` failide teisendamist
- `$i18n`-i sisaldavaid `.js`-mooduleid teisendades leitakse ülespoole lähim fail `i18n/<from_lang>/_.nt` (lõikamine lõpetatakse automaatselt `demo/`-kataloogi piiril, et vältida demonstratsioonifailide komponentide põhisisu valesid sisse viimist)
- Tootmisrežiimis kompileeritakse põhipaketi sõnad `manifest`-i kaudu `i18nReg`-iks, demonstratsioonipaketi sõnad aga `demo_manifest`-i kaudu `i18nComp`-iks; arendusteenindaja sisaldab sisseehitatud vajaduslikku kompileerimisliidest `/_i18n/<comp_key>/<lang>.js` ning `.nt`-failide jälgimise SSE-edastusi

### boot ja runtimeMapBuild

Impordi failist `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()` analüüsib `@webc.site/i18n` ja sisseehitatud CSS-i sisestaja tegelikud teed ning tagastab sünkroonselt Rsbuildi `alias` ja `dl`-konfigureerimiseks vajaliku `dl_map`
- `i18nBootCode(opts)`: genereerib jagatud `langConf`-i ja `/_i18n_watch` arendusjälgimise käivituskoodi

### stylCheck ja stylCompile

Impordeeritakse `@webc.site/rsbuild/stylCheck.js` failist:

- `stylCheck(code, file_path)`: kontrollib, kas failides, mis lõpevad `/_.styl`, esineb `@import` reegleid; komponentidevahelise viide avastamisel visatakse struktureeritud viga ja soovitatakse importida `_.js` failis
- `stylCompile(code, file_path, compress = false)`: käivitab esmalt `stylCheck`, seejärel koostab [Styluse](https://stylus-lang.com/) abil puhtaks CSS stringiks
