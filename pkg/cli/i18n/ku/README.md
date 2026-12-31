# @webc.site/cli

`webc` alaveke komuta xetê ye, berpirs e ji bo çêkirina çarçoveya komponentan, şûnkirina nûvekirina germ, avakirina du-gavî ya komponentên serxwebûyî yên Web, wekheviya komponentan li ser Git û bi girêdanên nermal ên rêyên nisbî, veavakirina wergirandina pirzimanî û çêkirina malpera nîşandana statîk.

Skrîpta çêkirinê bi rêya `@webc.site/site` navbeynkariya malperê bi kar tîne. Veavakirina kontrolkirina projeyê ji `@webc.site/cli/knip.js` tê împort kirin.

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

Avakirina du-gavî ya komponentên serxwebûyî, an jî heman komponentên bi girêdana nermal ji depoya `webc` a pîr.

```sh
# Gava yekem: ui/ wek pêkhateyên daxistinê yên xwendbar, bi rêçên nisbî û parastina girêdayîbûnên derveyî yên pêwîst kompile bike (dist/dl)
webc dl

# Gava duyem: ji dist/dl hilberên kompreskirî yên ji bo weşandina CDN/npm û importkirina serhêl a bi URL çêkin (dist/pub)
webc pub

# Di pîr de `../webc` klon an nûve bike, çavkaniyên projeyê bisekine û komponent û bijumûrên derbasdar bi girêdana nermal li `ext/webc` danîn
webc add

# Komponenta diyarkirî bi girêdana nermal, an jî `git pull` bixebitîne û depoya herêmî bigere
webc add Copy --no-pull
```

Wergerîne û cihê nîşandanê an baskê zimanê ava bike:

```sh
# Rûxana .nt kontrol bikin û bi @i18n.site/sdk wergerandina zêdekirî pêk bînin
webc tran

# Tenê pakêta zimanî ji bo dist/i18n kompîle bike
webc i18n

# Malpera statîk ava bike û pêşdîtinê bike
webc site --preview
```

## Parametreyên xeta fermanan

### Malperê biafirîne

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Bi `--local /path/to/webc` pakêta amûran a herêmî girêde. Pêkhate bi girêdanên nerm ji heman koda çavkaniyê tên parvekirin; dema offline be, `bun run add --no-pull` bimeşîne. Heke lîsteya pêkhateyan û rûpelên hûrgulî pêwîst bin, `ui` li `--pages` zêde bike. Pêkhateyên nû bi awayê xweber taslak in; tu dikarî pêşî bi `webc dev Alert` wan debug bikî.

### `new <name>`

Herfa destpêkî cureya scaffold diyar dike. Pejgeha hebûyî nayê liserîn.

- `webc new motionCurve` bi navdana camelCase ya jêrîn e, bûyera scriptê ya saf `_.js` û `i18n/<from>/README.md` ya weşanê rawestandî çêdike.
- `webc new Alert` bi navdana PascalCase e, bûyera modûlê, şêwe, belgeya ravekirinê, bûyera nûşta modûlê û demo ya serbixwe çêdike.

- `<name>`: parametreya cihê pêwîst, navê pêkhateyê
- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--from`：zimanê çavkanî; bi xweber ji `from`-a malperê tê wergirtin, heke nehatibe sazkirin `zh` tê bikaranîn
- `--cat`：Navê kategoriyê nav `site/compGroup.js` dinivîse. Bi xweberî, amûrên bi şêwaza camelCase tên bicihkirin di `cat_js` de, û pêkhateyên bi şêwaza PascalCase di `cat_ui` de. Adapterên `.api` jî pêkhateyên bi heman navê dişopînin.

### `check`

`webc check` û hooka commitê heman yekeyên şêwazê, standardên kodê, girêdayîbûnên pêkhateyan, girêdanên nerm û kontrolên Knip bi hev re bi kar tînin. Malpera nîşandana pêkhateyan kontrol dike ka pêkhateyên eşkere û nîşandanên wan bi taslakan girêdayî ne an na. Dema pêkhateyên nû tên afirandin an kontrolkirin, her du caran jî rêza `GROUP_LI` ya di `site/compGroup.js` de tê xwendin; navên di şîroveyan de wekî qeydkirî nayên hesibandin.

- `import-cycle` çerxên girtî yên ku ji importên statîk û re-exportan çêdibin lîste dike. Importên dînamîk, bangkirinên `require` û çavkaniyên ku li gorî nivîsa orîjînal an navnîşanê tên xwendin, di vê nirxandinê de beşdar nabin.
- `import-layer` referansên di navbera qatan de nîşan dide. Pêkhate nikarin malper, backend an jî amûrên avakirinê referans bikin; malper nikare rasterast backend referans bike; pakêtên amûran jî nikarin projeya malperê an backend referans bikin. Importên dînamîk jî van sînoran dişopînin.

Di peldanka kokê ya projeyê de `knip.config.js` konfîgurasyona parvekirî ji `@webc.site/cli/knip.js` vedixwîne. `siteKnip(import.meta.dirname)` cihên destpêkirina avakirinê yên ku rastîn in û dîtinên bi rêyên navigasyonê hatine çalak kirin tomar dike. Knip bi `bun test`-a di `package.json` de testan nas dike. Tenê piştî çalakkirina nîşandana pêkhateyan, pêkhate û cihên destpêkirina nûmayîşê wekî modulên serbixwe tên destnîşankirin. Fonksiyonên amûrî hîn jî divê xwediyê bangkerên rastîn bin.

### `dev [comp]`

Servera pêşdebirinê ya debugkirina îzolekirî ya pêkhateyekê an malpera pêşangehê dest pê dike. Heke `--from` neyê dayîn, zimanê çavkaniyê yê malperê tê bikaranîn; pirtûkxaneya pêkhateyên serbixwe bi awayê xweber `zh` bi kar tîne.

- `[comp]`: navê pêkhateyê ya vebijarkî; heke neyê diyarkirin, xizmeta pêşandana malbata temam dest pê dike
- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--site-dir`: peldanka koda çavkanî ya malbata pêşandanê, standard `site`
- `--conf, -c`: Rêya pelgeha veavakirina cihê, bi rasterast `<site-dir>/site.nt` dixwîne
- `--from`：zimanê çavkanî; bi xweber ji `from`-a malperê tê wergirtin, heke nehatibe sazkirin `zh` tê bikaranîn
- `--port`: Porta debugê ya Webê, bi awayê bingehîn `3000`
- `--host`: navnîşana hostê ku li bendê ye, standard `127.0.0.1`

### `dl`

Rewşa weşandinê li gorî `i18n/<from>/README.md` a zimanê çavkaniyê tê diyarkirin. Pêkhateyên bi `publish: false` nakevin pakêta daxistinê. Heke pêkhateyeke giştî rasterast an nerasterast bi taslakan ve girêdayî be, ferman berî paqijkirina dojeha derxistinê xeletiyê dide û zincîra girêdayîbûnan rêz dike.

Pêkhateyên ku dikarin bên weşandin wek dojehên ESM yên serbixwe yên xwendbar, bi parastina girêdayîbûnên derveyî yên pêwîst kompile bike (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, demjimêrka parvekirî `_/` û `manifest.json`).

- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--from`：zimanê çavkanî; bi xweber ji `from`-a malperê tê wergirtin, heke nehatibe sazkirin `zh` tê bikaranîn
- `--out`: peldanka derketinê, standard `dist/dl`
- `--tran`: berî avakirinê wergerandina zêdekirî ya `tran` pêk bînin, standard `false`

### `pub`

Li gorî navê dosye û kurtasiya `dl/manifest.json` pakêta daxistinê bixwîne û dosyeyên derveyî lîsteyê paşguh bike. Heke dosye kêm be, rêç nederbasdar be an kurtasî li hev neyê, raweste. Pakêtek weşanê ya du qatan çêbike: di koka wê de `<Comp>.js` a kompreskirî (CSSa navxweyî, `svg/<hash>.js` a ji nû ve hatî veqetandin û dubarekirin jê hatî rakirin, û dojeha pêkhateyekê `i18n/<Comp>/<lang>.js`) û jêrzdojeha `dl/`.

- `--dl`: peldanka encama gava yekem, standard `dist/dl`
- `--out`: peldanka derketina pakêta weşanê, standard `dist/pub`
- `--name`: navê pakêta `package.json` ya ku tê çêkirin, standard `@webc.site/ui`
- `--ver`: hejmara guhertoya pakêta diyarkirî; heke neyê diyarkirin, `package.json` a peldanka kar a niha tê xwendin an jî `0.1.0` tê bikaranîn

### `add [comp..]`

Di peldanka dêbavê ya projeya mêzban de depoya `webc` bi awayekî xweber tê klonkirin an bi fast-forward tê kişandin (bi xweber `../webc`); koda çavkaniya projeyê, şêweyên sazkirî û dîtinên hundirîn ên çalak tên skankirin, û pêkhateyên pêwîst bi girêdayiyên wan ên derve bi rêyên nisbî wekî girêdanên nerm bi peldanka `ext` a `site.nt` ve tên girandin. Dema paqijkirina girêdanên nerm, heman koma cihên destpêkirinê tê bikaranîn. Heke di qada xebatê de guhertinên nehatine şandin hebin, kişandin tê derbaskirin. Heke kişandin têk biçe, xeletî tê dayîn; bi `--no-pull` dikare bi awayekî eşkere guhertoya herêmî were hilbijartin.

- `[comp..]`: argumana li cihê bijînbar; dema ne-be, bixweber çavkaniyên projeyê bisekine, dema diyarkirî bi komponentên diyarkirî û bijumûrên derbasdar girêdana nermal çêbike
- `--ext, --out`：peldanka armanc, `ext`-a malperê diguhezîne; heke nehatibe sazkirin `ext/webc` tê bikaranîn
- `--from`: rasterê `ui` ya derûnî diyar bike, `git clone` û `git pull` bixebitîne
- `--repo`: nûsneya Git a ji bo klonkirina `webc`, bi bixweber `https://atomgit.com/anydb/webc.git`
- `--site-dir`: cihê config û nûsneya malperê ji bo sekandina nêrînavên bixweber, bi bixweber `site`
- `--pull` / `--no-pull`: dema `webc` di pîr de hebe, `git pull` çêbike, bi bixweber `true`
- `--list`: komponentên bi girêdana nermal û rewşa wan binivîse
- `--check`: kontrol bike ka girêdanên nermal ên birîn, şaş an têkiliyî hebin, dema anormal be bi rewşa ne-sifir derkeve
- `--prune`: girêdanên nermal ên ku ji çavkaniyên projeyê an bijumûrên derbasdar nayên bikaranîn paqij bike

Komponentên bi zimanên pir bi rêya nisbî `$i18n/_.js` bi girêdana nermal bixebitîne. `webc dl` vebikare komponenta destpêkê, modûlên JS ên alîkar ên bi girêdana nermal ji destpêkê û makroya `$i18n` di `default.js` de. `webc add` bi bixweber vê modûlê û bijumûrên derbasdar bi girêdana nermal bixebitîne, dema bi nermalê bi tena serê xwe `webc add '$i18n'` bikar bîne, piştî belavkirina CDN wek `$i18n.js`.

### `site [mode]`

Bi `webc site app`, `webc site page` an `webc site s3` modêla avakirinê hilbijêrin. Heke nayê diyarkirin, `page` tê avakirin. Di nav depoyê de dikarin `bun site` li şûna `webc site` bi kar bînin.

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

- `app` ji bo WebView-a mobîlê guncaw e. Xalê destpêkê bi rêya rêçên bi şêwaza `#/zh/doc/dev` tê destnîşankirin. Daneyên rûpelê, nîşandan, têgeh û hemû pêdiviyên kodê di yek JSê de tên berhevkirin. Şêwe di nav pakêtê de tên entegrekirin û tîpên pergalê tên bikaranîn. Hîn jî API-yên bazirganî ji aliyê sepanê ve tên peyda kirin.
- `page` tevahiya `page/` li koka malperê belav dike. Server divê `/zh/doc/dev` li `/zh/doc/dev.html` nexşîne. Guhastinên hundirê malperê JSON li gorî pêdiviyê bar dikin. 404, RSS, nexşeya malperê û îkon tên parastin. Tenê dema ku pêşangeha pêkhateyan çalak be û pêkhateyên weşandinê hebin, pakêta pêkhateyan a `/c/` tê çêkirin.
- `s3` tenê di bîrê de tê çêkirin. Navbera çavkaniyê çavkanîên haş û metna `<hash>.md` peyda dike; malperê sereke rûpelan, nîşanan û naxşeya malperê peyda dike. Navbera çavkaniyê divê xwendina navberî ji malperê sereke bawer bike. Rûpela sereke `index.html` bikar tîne, rûpelên din jî rasterast bi şêwirên objekta wek `zh`, `zh/doc/dev` tên bikaranîn. Girêdayîya kevn `/zh/` bi 301 ber bi `/zh` ve diçe, parametreyên pirsê tên parastin.

Her du awayên serhêl di peldanka kokê ya malperê de [llms.txt](https://llmstxt.org/) û `sitemap.xml` belav dikin. Model ji `/llms.txt` ziman hilbijêre, paşê ji `/zh/llms.txt` nivîsa sereke ya Markdownê ya têkildar digere. Motoreyên lêgerînê tenê hewce ne ku `/sitemap.xml` bişînin; ew parçeyên gzip ên her zimanî rêz dike. Adresa nivîsa sereke ya `page` bi awayê `/zh/doc/dev.md` e, lê adresa nivîsa sereke ya `s3` ji `s3.prefix` û navê dosyeyê pêk tê. Bawer bikin ku nivîsa sereke dikare bi awayekî giştî were xwendin.

Mîhengên belavkirinê di `site/site.nt` de binivîsin; `url` ji bo çêkirina navnîşên standard û girêdanên mutleq di nifşê de tê bikaranîn.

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

- `out` sererêkê outputê `page` û `app` diyar dike. `from` zimanê çavkanî ya ku dema skana rûpel û wergeran tê bikar anîn diyar dike.
- `lang.default` ziman e ku dema zimanê mêvan neyê hevgirtin tê bikaranîn，bi destpêkê `en` e，divê zimanek bibe ku saita piştgirî daye；`lang.order` rêza zimanên menuyê diyar dike。
- Dema wergera rûpelên belavkirî tune be, vala be an wekî taslak were nîşankirin, avakirin hemû kêmasiyan carekê rêz dike û peldanka belavkirinê ya paşîn diparêze.
- `page.prefix` rêya çavkaniyan diyar dike; nirxa wê ya standard `/a/` e. Heke ew were guhertin bo `/static/`, çavkanî herwiha di `page/static/` de tên nivîsandin.
- `s3.prefix` domeya serbixwe ya çavkaniyan û rêya wê binivîsin. Berî weşandinê, domeya nimûneyê biguherînin. Heke `s3.extensionless` li `false` were danîn, pêveçên orîjînal ên pelan tên parastin.
- `page` dikare `cdn_out` destnîşan bike da ku dojeha derxistina çavkaniyan a cuda diyar bike. Dojeha derxistinê li gorî qada xebatê tê şîrovekirin. Ji kerema xwe dojeheke taybet bi kar bîne; piştî ku çêkirin bi serkeftî biqede, ew bi tevahî tê guhertin.
- Di asta serke de `tran: true` diyar bike, beriya avakirina herêmî wergerana zêdekirinê tê meşandin. Modeya S3 tenê wergerên heyî dixwîne.

`publish.js` û `site.nt` di heman peldankê de ne û di dema avakirinê de tê barkirin. Nerîneya jêrîn dihêle Page girêdayî pak bike, S3 jî `lang`-a versiyoneke diyarkirî ji jsDelivr bar bike. Heke Page jî heman mapa bi kar bîne, `page: { importmap }` li objeya derxistinê zêde bike.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Mifteyên `importmap` dikarin bi modûlan re bi awayekî tam li hev bên an jî bi pêşgirê pakêtê yê ku bi `/` bi dawî dibe, binêrên jêr-rêyan li hev bînin. Nirxên nexşeya pêşgirê jî divê bi `/` bi dawî bibin. Heke nexşe neyê diyarkirin, pêdiviyên herêmî tên pakêtkirin. App her dem pêdiviyên xwe pakêt dike.
- Di `publish.js` de `s3.publish(assets, pages)` raster bikin. Bîner lîsteya temam di bînda de kom dike û ji baskê ji bo temamkirina weşandinê dide. Her du komên objektan rêya wekî kiltar û `[Buffer, cureya MIME]` wekî nirx hê diparêzin. Gava bask neyê rasterkirin, tenê avakirin tê kirin.
- S3 HTML-ê li gorî her zimanê ve derdixe û tê xopandin. Rûpel bi rêya `/B.js` ya sabîk, şêwe, nexşeya veguhastinê û skriptên xebitandinê bar dikin. Girêdanên pir-zimanî li nexşeya cihê tên nivîsandin.
- Di weşandinê de, li gorî cureya objekte `Content-Type` diyar bike. Pêşî çavkaniyên hashê rabe. Di yekem girêdanê de, pêşî `B.js` binivîse, paşê rûpelayên asayî û rûpela sereke binivîse. Di weşandinên paşê de, piştî rûpela sereke `B.js` biguherîne. Ji bo `/B.js` `Cache-Control: no-store` saz bike, û CDN û xizmetkara servîsê ji cache derbas bike.
- `webc site s3 --preview` rûpel û çavkaniyên statîk rasterast ji bînda peyda dike, baskê weşandinê derbas dike. Ji dera rêya kokê, her çara ku bi serega tenê diqewime bi 301-ê ber bi wê cihê ve tê veguhertin ku serega tenê tune ye, û parametreya pirsgirêkê tê parastin.
- Navê çavkaniyê ji hash-a naveroka dawî tê. Avaker pêşî pelên referanskirî derdixe, paşê referansan ji nû ve dinivîse û hash-a pelên asta jorîn hesab dike. Heke parçekirin çerxekê çêbike, avakirin têk diçe û zincîra referansan tê lîstekirin.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` an `-c` pelê mîhengê yê malperê diyar dike; bixweber `site/site.nt` tê xwendin.
- `--preview` piştî avakirinê xizmeta pêşdîtinê dest pê dike; navnîşana guhdarîkirinê ji `preview.host` û `preview.port` tê diyarkirin.

### `i18n`

Di avakirina fermî de, li gorî ravekirina zimanê çavkanî pêkhateyên herêmî û derveyî tên parzûnkirin; dema peldanka kokê ya projeyê tê skankirin, taslak jî tên derxistin. Heke peldanka taslakan bi awayekî eşkere were diyarkirin, xeletî tê dayîn. Ferhenga pêşdebirinê dikare taslakan dihewîne, lê nikare were barkirin. Ferman nûneriya di navbera ziman û navê pelan de derdixe.

- `--dir`: lîsteya peldankên ku tên pelîstin, standard `['ui']`
- `--from`：zimanê çavkanî; bi xweber ji `from`-a malperê tê wergirtin, heke nehatibe sazkirin `zh` tê bikaranîn
- `--mode`：moda komîlkirinê; `prod`, `comp` û `dev` piştgirî dike, bi xweber `prod`
- `--suffix`: paşveka navê pelê pakêta hilberînê; heke vala were danîn, tenê navê heşeyê tê derxistin, standard `.js`
- `--out`: dojeha derxistinê ya herêmî; di moda pêşdebirinê de bi awayê xweber `.cache/i18n`, di modên din de bi awayê xweber `dist/i18n`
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
