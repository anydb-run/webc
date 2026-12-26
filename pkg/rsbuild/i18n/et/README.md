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

`rsbuildConf(opts = {})` loob täieliku Rsbuild-i konfiguratsiooniosendi:

- `cwd`: projekti juurkataloog, vaikimisi `process.cwd()`.
- `entry`: Rsbuild-i sisendiosend, näiteks `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: väljundkataloog, suhteline `cwd`-su, vaikimisi `'dist'`.
- `html_template`: lehe malli tee, kehtib ainult siis, kui HTML-i pistikprogrammi pole keelatud.
- `asset_prefix`: ressursiaadressi eesliide; puudumisel kasutatakse Rsbuild-i vaikimisi väärtust.
- `clean_dist`: kas väljundkataloog tühjendatakse enne koostamist, vaikimisi lubatud tootmisrežiimis.
- `flat_hash`: väärtuse `true` korral paigutatakse ressursid tasapinnaliselt väljundi juurkataloogi, kasutades 12-märgilist sisuhästi ja `flat_ext_li`-ga määratud laiendit. Seda režiimi kasutatakse demode vaatlemisel ja saidi koostamisel.
- `single_bundle`: väärtuse `true` korral keelatakse asünkroonsed koodiplokid ja sisseehitatud stiilid ning pildid jm ressursid teisendatakse Data URL-ideks, luues ühe võrguühenduseta pakkida.
- `imports`: väliste sõltuvuste kaardistus; võtmeks on mooduli nimi või lõppu `/`-ga eesliide, vastavad impordid jäetakse algupärase ESM-i välisimpordina.
- `flat_ext_li`: `flat_hash`-režiimi `[js, css, font, svg, png]` laiendite loend, vaikimisi `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: lähtekeel, vaikimisi `zh`.
- `is_prod`: kas tootmisrežiim on lubatud, vaikimisi `false`. Lubamisel seatakse `mode: 'production'` ja edastatakse pistikprogrammidele.
- `manifest` ja `demo_manifest`: tootmisrežiimi keelepakettide loendid, mida kasutatakse `i18nReg`i ja `i18nDemo` luomisel.
- `define`: kompilatsiooniaegne konstantide asendustabel.
- `disable_html`: väärtuse `true` korral keelatakse HTML-i pistikprogramm.
- `emit_manifest`: väärtuse `true` korral luuakse Rsbuild-i manifestifail.
- `onI18n`: sõnastiku uuendamise tagasiside `onI18n(comp_key)`; puudumisel saadetakse värskendus SSE kaudu.
- `extra_plugins`: Rsbuild-i pistikprogrammide loend, mis lisatakse WebC-i pistikprogrammide taha.
- `extra_alias`: teekonnaliasid, mis lisatakse koodiaja aliaside taha ning võivad sisseehitatud kaardistusi üle kirjutada.

Konfiguratsioon kasutab alati `web`-keskkonda; jälgimisel ignoreeritakse `.git`, `node_modules` ja igal tasemel asuvaid `i18n`-katalooge.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eksporditakse vaikimisi sisendist; kõik väljad on valikulised, `cwd` vaikimisi `process.cwd()`, `from_lang` vaikimisi `zh`, `is_prod` vaikimisi `false`, loendid vaikimisi tühjad objektid.

Arenduspäringute eesliide `DEV_I18N_PREFIX` ja sündmustevoo tee `I18N_WATCH_PATH` eksporditakse failist `@webc.site/rsbuild/const.js`, vastavalt `/_i18n/` ja `/_i18n_watch`. Pistikprogrammi käitumine hõlmab:

- Enne `.styl`-failide teisendamist täidetakse `stylCheck` ja seejärel kompileeritakse need `@1-/stylus` abil.
- `.pug`-mallid kompileeritakse brauseripoolseks DOM-i uuendamise mooduliks.
- `@webc.site/compile`-i `i18nFile` teisendab `$i18n`-maku impordivad moodulid, otsides üles lähima `i18n/<from_lang>/_.nt`-faili ja lõikates automaatselt `demo/`-kataloogi piiril, et vältida demofailide komponentide põhisisu teiste piiride taga kasutamist.
- Tootmisrežiimis kompileeritakse põhipaketi sõnaüksused `manifest` kaudu `i18nReg`-iks ja demopaketi sõnaüksused `demo_manifest` kaudu `i18nDemo`-ks.
- Arendustserver pakub `/_i18n/<comp_key>/<lang>.js` vajaduspõhise kompileerimise liidest ja `/_i18n_watch` SSE-saatmist. `.nt`-failide muutumise korral kutsutakse välja `onI18n(comp_key)`; puudumisel saadetakse SSE-klientidele üldine teave.

### boot ja runtimeMapBuild

Impordi failist `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: lahendab `@webc.site/rsbuild/css.js` ja `@webc.site/pugc/rt.js` tegelikud teed ning tagastab `{ alias, dl_map }`. `alias` aitab Rsbuild-il lahendada koodiaja imporde, `dl_map` kaardistab moodulinime vormingusse `[allalaadimisfaili_nimi, absoluutne_tee]`.
- `i18nBootCode(opts)`: genereerib keelejuhtkoodi stringi. `opts` toetab järgmisi välju:
  - `ui_root`: komponentide kataloog, mida kasutatakse `ui/$i18n/_.js` asukoha määramiseks.
  - `lang_li`: saadaval olevate keelte loend.
  - `from_lang`: lähtekeel, vaikimisi tühi string.
  - `lang_expr`: algkeeleks edastatav väljendi string; puudumisel tuvastab koodi aeg selle automaatselt.
  - `lang_hash_li`: kogu saidi keelepakettide häšiliste loend; esitamisel luuakse `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: keelepakettide eesliide, vaikimisi `'/'`.
  - `dev_watch`: väärtuse `true` korral imporditakse `$i18n/dev.js`-st `devWatch` ja ühendatakse kuumuuenduste sündmustevooga.

### stylCheck ja stylCompile

Impordeeritakse `@webc.site/rsbuild/stylCheck.js` failist:

- `stylCheck(code, file_path)` kontrollib kõiki `/_.styl`-ga lõppevaid faile, kas neis esineb `@import`-reegleid. Komponentidevahelise viite avastamisel visatakse struktureeritud viga `[10, message]` ja soovitatakse impordi tegemist failis `_.js`.
- `stylCompile(code, file_path)` täidab esmalt `stylCheck`i ja kompileerib seejärel `@1-/stylus` abil CSS-i stringi, säilitades algupärase põimitud struktuuri. Seda sisendpunkti kasutavad ühiselt arendusvaatlus, saidi koostamine ja komponentide levitamine.

### Stiilide sisestamine ja sündmustevood

- `css(txt, root = globalThis.document)`：Imporditud failist `@webc.site/rsbuild/css.js`. Süstitab stiiliteksti määratud dokumenti või Shadow Rooti, eemaldab dubleeritud sisendid konteineri põhjal, tagastab süstitud `CSSStyleSheet` või `<style>` elemendi; korduvate või kehtetute juhtude korral tagastatakse `null`.
- `cssLoad(url, doc = globalThis.document)`：Süstitab dokumenti viidi aadressile `url` stiililehe lingi, eemaldab dubleeritud aadressid, tagastab `<link>` elemendi või `null`.
- `sseHub()`：Imporditud failist `@webc.site/rsbuild/sse.js`, tagastab `{ serve, broadcast, close }`. `serve(req, res)` võtab üle SSE-vastuse, `broadcast(data = 'reload')` edastab sõnumu kõigile klientidele, `close()` lõpetab ühenduse ja tühjendab kõik kliendid.
