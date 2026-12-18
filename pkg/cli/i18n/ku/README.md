# @webc.site/cli

Amreta lîsteya feremana `webc` e, ku berpirsiya çêkirina skeletê perçeyan, debugkirina nûbûna giwmî, avakirina perçeyên serbixwe yên Web bi du qawm, daxwaz û sazkirina perçeyên bêyî npm, wergerandina bi pirzimanî û derxistina nivîsîn, û avakirina cihê nîşandana statîk e.

Her fermaneke binjêr di heman demê de wekî modulek li gorî rêçê tê derxistin û dikare di skriptên Node an Bun de bi awayê bernameyî were gazîkirin.

## Sazkirin

Amûra xeta fermanan a giştî saz bikin (pêdivî ye pêşî [Bun](https://bun.sh/) were sazkirin):

```sh
bun i -g @webc.site/cli
```

## Bikaranîn

Pêkhateyekê çêkin û pêşdîtinê wê bibînin, an jî malbateke temam a pêşandanê vekekin:

```sh
# Di bin `ui/Alert` de perçe, şêwe, term û şablona dîmendariyê çêke
webc new Alert

# Servera pêşxistina malbata pêşandana hemû pirtûkxaneyê dest pê bikin
webc dev

# Destpêkirina servera debugê ya yek-pêkhateyî
webc dev Copy
```

`webc add api` bi kar bînin da ku mîhengên standard ên daxwazên malperê, kodên piştrastkirinê û pencereyên pop-up ên têketinê bên sazkirin. Her modûleke ku di destpêkirinê de beşdar dibe `default.js`-a xwe diparêze; piştî guhertinên herêmî, sazkirina dubare ev guhertinan diparêze. Bi `--force` guhertinên herêmî tên sernivîskirin. Ji bo hûrguliyan, binêre [Destpêkirina tevahiya malperê](https://webc.site/zh/ui/api).

Du gavên avakirina pêkhateyên serbixwe bi kar bînin û wan ber bi peldanka armanc ve daxînin.

```sh
# Gava yekem: ui/ bişewitînin bo pêkhateyên daxistbar ên xwendbar, bi rêçên nisbî û bê npm (dist/dl)
webc dl

# Gava duyem: ji dist/dl hilberên kompreskirî yên ji bo weşandina CDN/npm û importkirina serhêl a bi URL çêkin (dist/pub)
webc pub

# Copy û pêkhateyên wê yên girêdayî ji CDN-ya standard a npm ber bi src/ui ve daxînin (bê guhertina package.json)
webc add Copy

# Li gorî pêdiviyê tenê zimanên diyarkirî daxînin û çavkanî an peldanka derketinê xweşînin
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Wergerîne û cihê nîşandanê an baskê zimanê ava bike:

```sh
# Rûxana .nt kontrol bikin û bi @i18n.site/sdk wergerandina zêdekirî pêk bînin
webc tran

# Tenê pakêta zimanî ji bo dist/i18n kompîle bike
webc i18n

# Cihê nîşandana serbixwe ava bike (baskê perçeyên torê /c/ û baskê zimanê dîmendariyê ya bi derxistina dereng bi perçe wekhev derxe), pêşbîniya herêmî dest pê bike
webc site --preview
```

## Parametreyên xeta fermanan

### `new <name>`

Di peldanka perçeya diyarkirî de skeleta perçeya fonksiyonel a saf çêke, her wiha `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` û `demo/i18n/<from>/_.nt` jî çêke.

- `<name>`: parametreya cihê pêwîst, navê pêkhateyê
- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--from`: koda zimanê çavkanî, standard `zh`

### `dev [comp]`

Serveya danasîna perçeyekî veqetandî an serwerê pêşbûna cihê nîşandanê dest pê bike.

- `[comp]`: navê pêkhateyê ya vebijarkî; heke neyê diyarkirin, xizmeta pêşandana malbata temam dest pê dike
- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--site-dir`: peldanka koda çavkanî ya malbata pêşandanê, standard `site`
- `--conf, -c`: Rêya pelgeha veavakirina cihê, bi rasterast `<site-dir>/site.nt` dixwîne
- `--from`: koda zimanê çavkanî, standard `zh`
- `--ext`: Navê beraweriya rêvekirina cihê biguherîne
- `--port`: Porta debugê ya Webê, bi awayê bingehîn `3000`
- `--host`: navnîşana hostê ku li bendê ye, standard `127.0.0.1`

### `dl`

Gava yekem a avakirinê: peldanka pêkhateyê bişewitînin bo peldankeke ESM ya serbixwe ya xwendbar û bê npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, demjimêrên hevpar ên `_/` û `manifest.json`).

- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--from`: koda zimanê çavkanî, standard `zh`
- `--out`: peldanka derketinê, standard `dist/dl`
- `--tran`: berî avakirinê wergerandina zêdekirî ya `tran` pêk bînin, standard `false`

### `pub`

Gava duyem a avakirinê: tenê peldanka derketinê ya `dl` bixwînin û pakêta weşanê ya duqat çêkin; di peldanka bingehîn de `<Comp>.js`-a kompreskirî (CSS-a hundirîn, `svg/<hash>.js`-a ji hev veqetandî û bê dubarekirin, `i18n/<Comp>/<lang>.js`-a pêkhateyekê) û binpeldanka `dl/` dihewîne.

- `--dl`: peldanka encama gava yekem, standard `dist/dl`
- `--out`: peldanka derketina pakêta weşanê, standard `dist/pub`
- `--name`: navê pakêta `package.json` ya ku tê çêkirin, standard `@webc.site/ui`
- `--ver`: hejmara guhertoya pakêta diyarkirî; heke neyê diyarkirin, `package.json` a peldanka kar a niha tê xwendin an jî `0.1.0` tê bikaranîn

### `add <comp..>`

Pêkhateyên bê npm û girêdayiyên wan ên derbasî ji hilbera gava yekem a `dl` ber bi peldanka armanc ve daxînin, bêyî guhertina `package.json` a hostê; di peldanka derketinê de `cache.csv` diparêze da ku guhertinên destan ên herêmî biparêze (heke guhertineke herêmî were dîtin, standard tê derbas kirin û nayê sernivîskirin).

- `<comp..>`: parametreya cihê pêwîst; navê pêkhateyê (`Copy`), navê pakêta bi sînor (`@scope/pkg@ver/Comp`) an URL-ya serhêl piştgirî dike
- `--from, --src`: Çavkaniya perçeyan, navê baskê npm, peldanka herêmî an nava HTTP-ya dûr destnûşîn dike, rasterast `@webc.site/ui`
- `-o, --out`: peldanka armanc a nivîsandinê, standard `src/ui`
- `--lang`: lîsteya kodên zimanên ku tên daxistin (zimanê çavkanî her tim tê parastin; heke neyê diyarkirin, hemû zimanên berdest tên daxistin)
- `--force`: heke guhertineke destan a herêmî hebe, bi zorê sernivîs bikin, standard `false`

Pêkhateyên pirzimanî bi rêya importkirina nisbî pêdiviya xwe bi `$i18n/_.js` re datînin. `webc dl` xalê destpêkê yê pêkhateyê, modûlên JS ên alîkar ên ku jê tên referanskirin û makroyên `$i18n` di `default.js` de derdixe. `webc add` ev modûl bixweber saz dike; ji bo sazkirina wê bi serê xwe, `webc add '$i18n'` bi kar bînin. Piştî weşandinê li CDNê, têkildarî wê `$i18n.js` e.

### `site [mode]`

Bi `webc site app`, `webc site page` an `webc site s3` modêla avakirinê hilbijêrin. Heke nayê diyarkirin, `page` tê avakirin. Di nav depoyê de dikarin `bun site` li şûna `webc site` bi kar bînin.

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

- `app` ji bo WebView-a mobîlê guncaw e. Xalê destpêkê bi rêya rêçên bi şêwaza `#/zh/doc/dev` tê destnîşankirin. Daneyên rûpelê, nîşandan, têgeh û hemû pêdiviyên kodê di yek JSê de tên berhevkirin. Şêwe di nav pakêtê de tên entegrekirin û tîpên pergalê tên bikaranîn. Hîn jî API-yên bazirganî ji aliyê sepanê ve tên peyda kirin.
- `page` tevahiya `page/` ber bi koka malperê ve belav dike. Her rêç bixweber `index.html` di peldanka têkildar de diafirîne; bi serdana `/zh/doc/dev` dikarin belgeya pêş-derxistî bixwînin. Derbasbûnên hundirê malperê JSONê li gorî pêdiviyê bar dikin. Rûpelên 404, RSS, nexşeya malperê, îkon û pakêta pêkhateyên `/c/` tên parastin.
- `s3` pêşî objeyên di bin `assets/` de li gorî Content-Type-ya ku di `mime.json` de hatiye nîşankirin ber bi domeyeke serbixwe ya çavkaniyan ve bar dike, paşê `www/` belav dike. Divê domeya çavkaniyan destûr bide ku malpera sereke ji wê bixwîne (cross-origin), û domaina Cookie-yên malpera sereke divê domeya çavkaniyan nekeve nav xwe. Pelên HTML û SEO li ser malpera sereke dimînin.

Mîhengên weşandinê binivîsin `site/site.nt`; dema modêl tê guhertin, tenê navê modêlê bişînin.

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

- `out` koka derketinê ye ku her sê modêl bi hevpar bi kar tînin. `ui_dir` peldanka pirtûkxaneya pêkhateyan, `from` jî zimanê çavkanî diyar dike.
- `page.prefix` rêya çavkaniyan diyar dike; nirxa wê ya standard `/a/` e. Heke ew were guhertin bo `/static/`, çavkanî herwiha di `page/static/` de tên nivîsandin.
- `s3.prefix` domeya serbixwe ya çavkaniyan û rêya wê binivîsin. Berî weşandinê, domeya nimûneyê biguherînin. Heke `s3.extensionless` li `false` were danîn, pêveçên orîjînal ên pelan tên parastin.
- Di her du modêlên malperê de dikarin `ext: .html` bidin da ku pêveçên rûpelan bên parastin, û `cdn_out` bidin da ku peldanka derketinê ya cuda ya çavkaniyan were diyarkirin. Peldanka derketinê li gorî peldanka kar tê şîrovekirin; dema avakirinê tê paqijkirin, ji ber vê yekê peldaneyeke taybet bi kar bînin.
- Bi danîna `tran: true` di asta herî jorîn de, berî avakirinê wergera zêdekirî tê xebitandin; ev taybetmendî bixweber girtî ye.

`publish` ber bi pelê mîhengê yê JSê re nîşan dide, ku di heman peldanka `site.nt` de ye û dema avakirinê tê barkirin. Mînaka jêrîn dihêle ku Page pêdiviyên xwe pakêt bike û S3 guhertoya diyarkirî ya `icode` ji jsDelivr bar bike. Heke Page jî heman nexşeyê bi kar bîne, di objeya derxistinê de `page: { importmap }` zêde bikin.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Mifteyên `importmap` dikarin bi modûlan re bi awayekî tam li hev bên an jî bi pêşgirê pakêtê yê ku bi `/` bi dawî dibe, binêrên jêr-rêyan li hev bînin. Nirxên nexşeya pêşgirê jî divê bi `/` bi dawî bibin. Heke nexşe neyê diyarkirin, pêdiviyên herêmî tên pakêtkirin. App her dem pêdiviyên xwe pakêt dike.
- Bixweber tenê li ser dîskê tê nivîsandin. Ji bo ku dema avakirinê were barkirin, ji bo `s3` di mîhengê JSê de `async upload(key, buf, mime)` zêde bikin. `buf` bi awayekî orîjînal di objeya têkildarî `prefix + key` de tê nivîsandin û Content-Type li `mime` tê danîn. Avaker li benda temamkirina barkirinê dimîne; heke barkirin têk biçe, divê xeletiyek were avêtin. Nirxa vegerê di navandinê de roleke nîne.
- Navê çavkaniyê ji hash-a naveroka dawî tê. Avaker pêşî pelên referanskirî derdixe, paşê referansan ji nû ve dinivîse û hash-a pelên asta jorîn hesab dike. Heke parçekirin çerxekê çêbike, avakirin têk diçe û zincîra referansan tê lîstekirin.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` an `-c` pelê mîhengê yê malperê diyar dike; bixweber `site/site.nt` tê xwendin.
- `--preview` piştî avakirinê xizmeta pêşdîtinê dest pê dike; navnîşana guhdarîkirinê ji `preview.host` û `preview.port` tê diyarkirin.

### `i18n`

Di peldankê de hemû têgehên pêkhateyan bipelînin û pakêtên zimanî yên pêşxistinê li gorî moduleyên pêkhateyan an pakêtên zimanî yên berfirehkirî bi heşeya naverokê yên hilberînê çêkin.

- `--dir`: lîsteya peldankên ku tên pelîstin, standard `['ui']`
- `--from`: koda zimanê çavkanî ya vegerandinê, standard `zh`
- `--mode`: moda kompîlasyonê; `prod` û `dev` piştgirî dike, standard `prod`
- `--suffix`: paşveka navê pelê pakêta hilberînê; heke vala were danîn, tenê navê heşeyê tê derxistin, standard `.js`
- `--out`: peldanka derketinê ya herêmî, standard `dist/i18n`
- `--s3`: pakêtên zimanî yên hilberînê ber bi depoya objeyan ve bar bikin û girêdanên vegerandî di `lang_map` de binivîsin, standard `false`
- `--tran`: berî kompîlasyonê têgehên `tran` wergerînin, standard `false`
- `--include-demo`: gelo têgehên di peldanka `demo` de têne têxistin an na, standard `false`

### `tran`

Pêşî bi [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) rûxana yekqatî ya `.nt` û guherokên interpolekirî kontrol bikin, paşê bi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) têgeh û belgeyan wergerînin.

- `--dir`: lîsteya peldankên ku divê werin wergerandin; heke vala be û `i18n.nt` hebe, li gorî rêzikên konfîgurasyonê tê xebitandin
- `-c, --conf`: rêça konfîgurasyona erkê diyar bike
- `--from`: koda zimanê çavkanî, standard `zh`
- `-t, --to`: lîsteya kodên zimanên armanc; bi koma an bi gelek caran têne veguhestin piştgirî dike
- `--api-conf`: rêça konfîgurasyona interfeysa modelê (standard `I18N_API_CONF` an peldanka konfîgurasyona pergalê `i18n.site/api.nt` dixwîne)
- `-j, --jobs`: sînorê giştî yê hevdemîbûna wergerandinê
- `--theirs`: heke nîşanên nakokiya Git hebin, aliyê yekbûyî tercîh bikin, standard `false`
- `--purge`: depoya wergerandina peldanka armanc vala bikin û derkevin; daxwazên interfeysa wergerandinê nayên şandin, standard `false`
- `--check`: berî wergerandinê kontrolkirina avahiya `.nt` pêk bînin; bi `--no-check` dikare were derbas kirin, standard `true`
- `--plain`：Pêşveçûna wergerandinê rêz bi rêz derxîne; bi asayî di termînalê de rêza pêşveçûnê xweber nû dike, bijêr `false`
- `--quiet`：Pêşveçûna wergerandinê ya rast-demî bigire, bijêr `false`
- `--retry`：Hejmara carên ku di serkeftî nebûna hin pelan de bi awayekî xweber ji bo temamkirin û dubarekirina wergerê tê ceribandin, bi awayê bingehîn `3`

## API-ya bernamekirinê

Modûlên her fermana jêrîn di `@webc.site/cli/cmd/` de ne. Fonksiyona wan a standard objeya vebijarkan an jî argumanên bi cihê xwe werdigire; navên argumanan bi şêwaza snake-case ji vebijarkên têkildar ên xeta fermanê tên çêkirin.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` peldaneya pêkhateyê diafirîne û rêya wê ya mutleq vedigere.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`; bixweber `comp` vala, `port` `3000` û `host` `127.0.0.1` e. `{ web, url }` vedigere; modêla tevahiya malperê herwiha `conf`-a normalîzekirî dihewîne.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`; bixweber derketin `dist/dl` e û `{ out_dir, comp_li, manifest }` vedigere.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`; bixweber `dist/dl` dixwîne, `dist/pub` derdixe, navê pakêtê `@webc.site/ui` e û `{ out_dir, name, version, comp_li }` vedigere.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, çavkaniya bingehîn `@webc.site/ui` û derketin `src/ui` e. `fetchFn` dikare daxwazên torê biguhezîne, `cdn_li` jî lîsteya hosteyên CDN diyar dike. Encam `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` e.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, bi awayê bingehîn `['ui']` vedikole, mod `prod` e û derketin `dist/i18n` e; encam `{ manifest, lang_map, asset_li, diag_li }` e.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Dema `clear` rast be, `{ cleared }` vedigere; wekî din, encamên wergerandina SDK-yê vedigere. `on_progress(ev)` bûyerên pêşveçûnê werdigire; qadên bûyerê `kind`, `done`, `total`, `hit`, `fail`, `out` û `msg` dihewînin. Modûl herwiha `progressRender(plain, out)` derdixe, ku fonksiyoneke vegerandina pêşveçûnê vedigere.
- `cmd/site.js`: `site(cwd)` peywira avakirina malperê vedigere ku fonksiyonên vegerandina wergerê û weşandina pêkhateyan pêkve hatiye saz kirin; paşê dikare bi awayê zincîreyî were sazkirin û `build()` were gazîkirin.

Bihayên bingehîn ên vebijarkan di `@webc.site/cli/const.js` de hatine komkirin, di nav de `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` û `DEFAULT_RETRY` hene.

## Konfîgurasyon

### Konfîgurasyona erka wergerandinê `i18n.nt`

Dema `webc tran` tê xebitandin û `--dir` nayê diyarkirin, di peldanka kar de `i18n.nt` tê lêgerîn:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: rêça peldanka `i18n` ku divê were pelîstin an pola bi wildcard
- `from`: koda zimanê çavkanî
- `to`: lîsteya kodên zimanên armanc; heke neyê diyarkirin, hemû zimanên piştgirîkirî tên wergerandin

Konfîgurasyona interfeysa modelê `api.nt`, lîsteya terîman `i18n.term.nt` û mekanîzmaya depoya wergerandinê bi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) bi awayekî yekgirtî tên rêvebirin.

### Guherokên jîngehê yên barandina depoya objeyan

Dema `webc i18n --s3` tê xebitandin, pakêtên zimanî bi [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) li gorî heşeya naverokê tên barkirin; `--suffix` diyar dike ka objektên bi dirêjkirinê bên nivîsandin an yên bê dirêjkirin.
