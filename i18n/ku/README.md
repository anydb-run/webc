# WebC · Çarçoveya Pêkhateyên Rûpelê Webê

Sîstema fonksiyonel a bêçarçove û pir hêsan ji bo pêkhateyên rûpelê webê, bi zincîra amûran a avakirina malperên statîk ên pirzimanî.

Her modul di peldankeke serbixwe de kodê çavkanî, şêwe, têgehên pirzimanî û deriyê pêşdîtinê dihewîne; dikare wekî berhemeke ESM a xwemalî bê avakirin ku sifir girêdayîbûnên npm hebe, rasterast bê daxistin û guhertin, an jî bi rêya navnîşana serhêl bê importkirin.

Li ser bingeha [oxc-parser](https://www.npmjs.com/package/oxc-parser), di dema wergerandinê de bangkirinên `$i18n` tên guhertin: di pêşxistinê de gotin bi navê mifteyê tên standin, di weşandinê de bi indeksê tên standin, û dema ziman tê guhertin, nivîsên rûpelê li cihê xwe nû tên kirin.

## Destpêka Bilez

Amûra xeta fermanê ya giştî saz bikin (pêşî divê [Bun](https://bun.sh/) bê saz kirin):

```sh
bun i -g @webc.site/cli
```

Malperê destpê bikin, pêkhateyan biafirînin, li herêmî pêşdîtinê bikin, pêkhateyên giştî li gorî hewcedariyê bixin nav û malpera statîk ava bikin:

```sh
# Di peldanka kargehê de xwebateke nû destpêke (bi awayekî hevdem webc û skill klone/rojane bike û girêdanên nerm ên xweber ava bike)
webc init my-site

# Afirandina scaffold-a komponenta nû
webc new Alert

# Pêşdîtinê Malpera Nîşandanê an Pêkhateyeke Yekane Dest Pê Bikin (serdana http://127.0.0.1:3000 bikin)
webc dev
webc dev Copy

# Pêkhateyên Giştî û Girêdayîbûnên Wan Daxînin ext/webc (package.json neguherînin)
webc add Copy Toast

# Di Du Gavên de Pakêteke Pêkhateyê ya Serbixwe Ava Bikin (dist/dl kodê çavkanî dikare bê daxistin, dist/pub serhêl importkirin û pakêteke npm)
webc dl
webc pub

# Malpera Statîk Ava Bikin û Pêşdîtinê Bikin
webc site --preview
```

Hikarek jî dikare berhema gava duyemîn rasterast di gerokê an kodê pêşve de bê importkirin (pêkhateyên tenê şêweyê tenê ji bo bandorên alî tên importkirin):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Dema di depoya kodê çavkanî ya WebC de pêşxistinê dikin:

```sh
bun i
bun dev
bun test
```

## Rêberiya Belgeyan

Destpêka Bilez:

- [Afirandin û Pêşxistina Malperê](./start/init.md): sazkirina amûran, destpêkirina malperê, erkên peldankan û fermanên pêşxistina herêmî
- [Konfîgurasyona Malperê û Rêxistina Belgeyan](./start/site.md): rêçên `site.nt`, komkirina `index.nt` û `name.md`, û sernivîskirina şablonan
- [Bikaranîna Ji Nû ve ya Pêkhateyan û Rêvebirina Girêdanên Nerm](./start/add.md): bi `webc add` pêkhateyên giştî ji nû ve bi girêdanên nerm bikar bînin û girêdayîbûnan derbas bikin

Pêşxistina Pêkhateyan:

- [Pêvajoya Pêşxistina Pêkhateyan](./guide/dev.md): avahiya bikaranîna ji nû ve ya çar-qatî, afirandina bi scaffolding, nivîsandina mantiqê û pêvajoya pejirandinê
- [Şêwe û Standardên Sêwiranê yên Bêkêmasî](./guide/styl.md): pergala bingehîn a `Lg`/`Bg`/`Btn`, pêşîlêgirtina nakokiyên navên klasan û standarda camê şil
- [Rêberiya Nivîsandina Nîşandanê û Çareserkirina Pirsgirêkan](./guide/demo.md): pêşdîtin bê backend, pirzimanî li gorî hewcedariyê, nûkirina germ û lîsteya kontrolkirinê ya gerokê
- [Pirzimanî Di Dema Wergerandinê de û Standardên Belgeyan](./guide/i18n.md): forma têgehan, makroya `$i18n`, nûkirina çavkaniyên daneyan ên dînamîk û wergerandina xweber bi `webc tran`
- [Rûpelên Pêkhateyan](../../ui/): hemû modûlên weşandî bibînin û nîşandanên interaktîf ên dema rastîn bikar bînin

Avakirin û Hevkarî:

- [Belavkirina Pêkhateyan Di Du Gavên de û Importkirina Serhêl](./ship/pack.md): `webc dl`, `webc pub`, importkirina URL-ya serhêl û wergerandina têgehên serbixwe
- [Avakirin û Bicihkirina Malperên Statîk](./ship/deploy.md): sê modên `page`, `s3` û `app`, afirandina indeksê û kontrola berî radestkirinê
- [Hevkarî bi Aqilmendiya Çêkirî re û Standarda Skill](./ship/skill.md): girêdana xweber a `webc.skill`, lîsteya standardan û gera girtî ya hevkarî

## Avahiya Pakêtan û Peldankan

- [@webc.site/3d](../../pkg/3d/): kompresora şêderên WGSL, barînera Rspack û amûra piştrastkirina WebGPU; ji bo hûrguliyan binêre [Belgeyên Amûrên Sê-Dimensiyonî](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): scaffolding, çareserkirina pirsgirêkan, wergerandin, belavkirina du-gavî, daxistina pêkhateyan û xeta fermanê ya avakirina malperê; ji bo hûrguliyan binêre [Belgeyên Xeta Fermanê](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): wergerandera dara hevokan a `$i18n`, skanera girêdayîbûnan û piştrastkera pakêtên zimanî yên `.nt`
- [@webc.site/pugc](../../pkg/pugc/): wergerandera şablonên isomorfîk a Pug, ku HTML-ya aliyê serverê û modûlên DOM ên zêdekirî yên aliyê gerokê diafirîne
- [@webc.site/rsbuild](../../pkg/rsbuild/): pêveka [Rsbuild](https://rsbuild.dev/) ku piştrastkirina Stylus, afirînerê rêberiyê û veguherandina wergerandina `$i18n` yek dike
- [@webc.site/site](../../pkg/site/): motorê malperên statîk û pakêtkirina pirzimanî ya li ser bingeha Pug û Markdown; ji bo hûrguliyan binêre [Rûbirûya Avakirina Malperê](../../pkg/site/i18n/zh/README.md)

Erkên Peldankan:

- `ui/<navê modulê>/`: hemû modûlên asta yekem ku dikarin bi serbixwe bên referanskirin û daxistin; ew tên dabeşkirin wekî amûrên tenê JS (bi navên camelCase), şêweyên bingehîn (bi navên PascalCase, tenê deriyên bandorên şêweyê) û pêkhateyên interaktîf/avakirin/sê-dimensiyonî (bi navên PascalCase, bi `demo/` û `i18n/<ziman>/`). Ji bo lîsteya temam binêre [Rûpelên Pêkhateyan](../../ui/).
- `site/`: qata kombûna malpera nîşandanê; li ser bingeha [site.nt](../../site/site.nt) û şablonên Pug, skeleta tevahiya malperê û giravên interaktîf diafirîne.

## Standarda Skill Ji bo Aqilmendiya Çêkirî

Depoya standardên hevpar a `webc.skill` rêzikên kurt û xur ên ji bo ajanên bernamekirinê dihewîne; bi pêkanîna `webc init my-site` an jî bi xebitandina `bun i` di xwebatên jêrîn de (ku `webc hook install` çalak dike), katalogên dêûbav ên `../webc` û `../skill` bi awayekî hevdem tên klonekirin/rojankirin û girêdanên nerm ên nisbî bi awayekî xweber tên avakirin. Lîsteya temam a standardan û rêbaza hevkariyê li [Standardên Hevkariya Bi Îstîxbariya Hunerî û Skill](./ship/skill.md) de ye; berî destpêkirina pêşxistinê dikare rasterast [Rêbera Lezgî ya Pêkhateyên Navxweyî](../../skill/ls.md) binêre.

## Test û verastkirin

Di koka depoyê de `bun test` û `bun run check` pêk bînin; ev testên guherandina `$i18n` di dema wergerandinê de, veqetandina sînorên girêdayîbûnan, dema xebitandina pêkhateyên bêserê, analîzkirina Markdown/MathML, avakirina belavkirina du-gavî û avakirina malperên statîk vedihewînin. Ji bo bikaranîna wergerandinê û bicihkirinê binêre [Pirzimanî Di Dema Wergerandinê de û Standardên Belgeyan](./guide/i18n.md), [Avakirin û Bicihkirina Malperên Statîk](./ship/deploy.md) û [Belgeyên Xeta Fermanê](../../pkg/cli/i18n/zh/README.md).
