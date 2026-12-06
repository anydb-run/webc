# @webc.site/cli

Amûra xeta fermanan a `webc`, ji bo çêkirina şablonên pêkhateyan, debugkirina nûvekirina germ, avakirina pêkhateyên Web ên serbixwe bi du gav, daxistin û sazkirina pêkhateyên bê npm, wergerandin û kompîlasyona pirzimanî, û pakêtkirina hilberînê ya Web û Lynx berpirsiyar e.

Her fermaneke binjêr di heman demê de wekî modulek li gorî rêçê tê derxistin û dikare di skriptên Node an Bun de bi awayê bernameyî were gazîkirin.

## Sazkirin

Amûra xeta fermanan a giştî saz bikin (pêdivî ye pêşî [Bun](https://bun.sh/) were sazkirin):

```sh
bun i -g @webc.site/cli
```

## Bikaranîn

Pêkhateyekê çêkin û pêşdîtinê wê bibînin, an jî malbateke temam a pêşandanê vekekin:

```sh
# Di binê ui/Alert de şablonên pêkhate, şêwe, têgeh û pêşdîtinê çêkin
webc new Alert

# Servera pêşxistina malbata pêşandana hemû pirtûkxaneyê dest pê bikin
webc dev

# Servera debugkirina pêkhateyekê dest pê bikin, bi xizmeta Lynx bundle û konteynera sermaseyê re
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Malbata temam an sepana her du aliyî wergerînin û ava bikin:

```sh
# Rûxana .nt kontrol bikin û bi @i18n.site/sdk wergerandina zêdekirî pêk bînin
webc tran

# Tenê pakêtên zimanî yên her du aliyî bişewitînin bo dist/i18n
webc i18n --target all

# Pakêtên zimanî bişewitînin û hilberên hilberînê yên Web û Lynx ava bikin
webc build --target all

# Malbateke pêşandanê ya serbixwe ava bikin (pakêtên pêkhateyên serhêl ên /c/ jî bi hev re derxin), û dikarin xizmeta pêşdîtinê ya herêmî jî dest pê bikin
webc site --preview
```

## Parametreyên xeta fermanan

### `new <name>`

Di peldanka pêkhateya diyarkirî de şablonên pêkhateyên tenê fonksiyonel çêkin.

- `<name>`: parametreya cihê pêwîst, navê pêkhateyê
- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--from`: koda zimanê çavkanî, standard `zh`

### `dev [comp]`

Servera pêşxistina pêkhateyekê an malbata temam a pêşandanê dest pê bikin.

- `[comp]`: navê pêkhateyê ya vebijarkî; heke neyê diyarkirin, xizmeta pêşandana malbata temam dest pê dike
- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--from`: koda zimanê çavkanî, standard `zh`
- `--port`: portê debugkirina Web, standard `3000` (xizmeta Lynx `port + 1` bi kar tîne)
- `--host`: navnîşana hostê ku li bendê ye, standard `127.0.0.1`
- `--lynx`: di heman demê de servera pêşxistina kompîlasyona Lynx û kanala nûvekirina xweber a `/_webc_reload` dest pê bikin, standard `false`
- `--desktop`: debugkirina Lynx çalak bikin û hostê debugkirina sermaseyê `desktop/lynxtron` dest pê bikin, standard `false`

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
- `--from`: çavkaniya pêkhateyê; navê pakêta npm, peldanka herêmî an navnîşana HTTP ya dûr piştgirî dike, standard `@webc.site/ui`
- `-o, --out`: peldanka armanc a nivîsandinê, standard `src/ui`
- `--lang`: lîsteya kodên zimanên ku tên daxistin (zimanê çavkanî her tim tê parastin; heke neyê diyarkirin, hemû zimanên berdest tên daxistin)
- `--force`: heke guhertineke destan a herêmî hebe, bi zorê sernivîs bikin, standard `false`

### `site`

Malbateke statîk a pêşandana pêkhateyan a ji bo weşandinê ava bikin; di her zimanî de lîsteya pêkhateyan a JSON û belgeyên Markdown derxin, û di `/c/` de pakêtên weşandî yên serbixwe (tevî `/c/dl/`) girêdin.

- `--ui-dir`: peldanka bingehîn a pirtûkxaneya pêkhateyan, standard `ui`
- `--site-dir`: peldanka koda çavkanî ya malbata pêşandanê, standard `site`
- `--from`: koda zimanê çavkanî, standard `zh`
- `--out`: peldanka derketinê, standard `dist/site`
- `--suffix`: paşveka navê pelê pakêta zimanî ya bi heşeya naverokê, standard `.js`
- `--s3`: pakêtên zimanî yên hilberînê bi [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) ber bi depoya objeyan ve bar bikin, standard `false`
- `--tran`: berî avakirinê wergerandina zêdekirî ya `tran` pêk bînin, standard `false`
- `--preview`: piştî avakirinê xizmeta pêşdîtinê ya HTTP ya herêmî dest pê bikin (tevî vegerandina SPA), standard `false`
- `--port`: portê pêşdîtinê ya herêmî, standard `4173`
- `--host`: navnîşana hostê ya pêşdîtinê ya herêmî, standard `127.0.0.1`

### `i18n`

Di peldankê de hemû têgehên pêkhateyan bipelînin û pakêtên zimanî yên pêşxistinê li gorî moduleyên pêkhateyan an pakêtên zimanî yên berfirehkirî bi heşeya naverokê yên hilberînê çêkin.

- `--dir`: lîsteya peldankên ku tên pelîstin, standard `['ui']`
- `--from`: koda zimanê çavkanî ya vegerandinê, standard `zh`
- `--target`: armanca kompîlasyonê; `web`, `lynx` an `all` piştgirî dike, standard `web`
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

### `build`

Kompîlasyona pakêtên zimanî yên hilberînê, guherandina darika hevberî ya abstrakt a `$i18n` û avakirina her du aliyî bi Rsbuild pêk bînin.

- `--entry`: rêça pelê destpêkê; heke neyê diyarkirin, bi xweberî di pêkhateya yekem de `demo/_.js` an `_.js` tê dîtin
- `--dir`: lîsteya peldankên pelîstina têgehan, standard `['ui']`
- `--from`: koda zimanê çavkanî, standard `zh`
- `--target`: armanca avakirinê; `web`, `lynx` an `all` piştgirî dike, standard `web`
- `--suffix`: paşveka pakêtên zimanî yên hilberînê, standard `.js`
- `--out`: peldanka bingehîn a derketinê, standard `dist`
- `--s3`: pakêtên zimanî ber bi depoya objeyan ve bar bikin û URL-ên serhêl di konfîgurasyona destpêkê de têxin, standard `false`
- `--tran`: berî avakirinê `tran` bi xweberî pêk bînin, standard `false`
- `--desktop`: di heman demê de hilberên Lynx ava bikin û `main.lynx.bundle` kopî bikin bo `desktop/lynxtron`, standard `false`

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
