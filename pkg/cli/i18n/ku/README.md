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

Pêkhateyên serbixwe yên bê npm bi du gavan ava bikin û wan ber bi peldanka armanc ve daxînin:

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

### `site`

Cihê nîşandana perçeyên statîk ku belavbar e ava bike, HTML-ya bi pirzimanî, `/ls/<lang>.json`, baskê zimanê dîmendariyê ya serbixwe ya perçeyan `/i18n/demo/<Comp>/<lang>.js` û baskê belavkirina perçeyên torê `/c/` derxe.

- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--site-dir`: peldanka koda çavkanî ya malbata pêşandanê, standard `site`
- `--conf, -c`: Rêya pelgeha veavakirina cihê, bi rasterast `<site-dir>/site.nt` dixwîne
- `--from`: koda zimanê çavkanî, standard `zh`
- `--ext`: Navê beraweriya girêdana rêvekirinê (wek `.html` an zincîra vala)
- `--out`: peldanka derketinê, standard `dist/site`
- `--suffix`: paşveka navê pelê pakêta zimanî ya bi heşeya naverokê, standard `.js`
- `--s3`: Baskê zimanê hilberîna cihê sereke bi rêya [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) veguhêze ber bi qewareya perçeyan, rasterast `false`
- `--tran`: Berî avakirinê wergerandina zêdekirî ya `tran` bike (demê di peldanka koka de `i18n.nt` hebe, li gorî qawalên wê wergerandina giştî bike), rasterast `false`
- `--preview`: Piştî avakirinê xizmeta pêşbîniya HTTP-ya herêmî dest pê bike (bi vegerandina 404), rasterast `false`
- `--port`: portê pêşdîtinê ya herêmî, standard `4173`
- `--host`: navnîşana hostê ya pêşdîtinê ya herêmî, standard `127.0.0.1`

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

Dema `--s3` tê çalak kirin, pakêtên zimanî bi [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) li gorî heşeya naverokê tên barandin; `--suffix` diyar dike ka objekt bi paşveka navê pelê tê nivîsandin an bê paşveka navê pelê.
