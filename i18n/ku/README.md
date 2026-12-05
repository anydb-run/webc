# webc

Sîstema pêkhateyên fonksiyonel a bê-çarçove û zincîra amûrên avakirinê ya Web û Lynx.

Her pêkhate di peldankeke serbixwe de çavkanî, şêwaz, tomarên pirzimanî û ketina pêşdîtinê digire; qonaxa avakirinê piştgirî dide derxistina berhemên ESM yên xwecî yên bêyî girêdana npm, ku rasterast dikarin werin daxistin û guherandin an jî bi URL-ya serhêl `import` bibin.

Li ser bingeha [oxc-parser](https://www.npmjs.com/package/oxc-parser) di dema berhevkirinê de banganên `$i18n` wekî gihîştina pakêta zimanê ku bi îndeksa cih tê xwendin ji nû ve dinivîse; dema ziman tê guhertin, nivîsa navrûyê li cihê xwe nûjen dike bêyî ji nû ve barkirina rûpelê.

Di dema pêşkeftinê de tomar li gorî pêkhateyê bi hewceyê têne barkirin û nûjenkirina germ tê piştgirîkirin; pakêta weşanê ya serbixwe li gorî pêkhateyê zimanê têkildar bi hewceyê bar dike; avakirina tevaya malperê li gorî zimanê di pelên bi hash-ya naverokê de tê yekkirin, bi vebijarkî dikare bo hilanîna objeyan were barkirin an jî bo peldankeke xwecî were nivîsandin.

## Sazkirin

Amûra xêza fermanê bi awayekî gerdûnî saz bike (pêşî divê [Bun](https://bun.sh/) were sazkirin):

```sh
bun i -g @webc.site/cli
```

## Bikaranîn

Pêkhateyekê biafirîne, pêşdîtina malpera pêşangehê dest pê bike, pakêta pêkhateya serbixwe bi du gavan ava bike û bo projeya bikarhêner daxe:

```sh
# Iskêleta pêkhateya nû biafirîne
webc new Alert

# Pêşdîtina malpera pêşangehê ya hemû pêkhateyan dest pê bike
webc dev

# Debuga îzole ya pêkhateyeke yekane dest pê bike (bi vebijarkî herika debuga Lynx veke)
webc dev Copy --lynx

# Gava yekem: pêkhateyên xwendinbar ên bêyî girêdana npm û yên daxistinbar di dist/dl de ava bike
webc dl

# Gava duyem: ji dist/dl pakêta du qatan a ji bo referansa URL-ya serhêl û weşana npm di dist/pub de ava bike
webc pub

# Pêkhate û girêdanên wê bêyî npm ji CDN an peldankeke xwecî bo src/ui daxe (package.json nayê guhertin)
webc add Copy Toast -o src/ui

# Çavkaniyên hilberînê yên tevaya malperê û pakêtên zimanê bi hash-ya naverokê ava bike
webc build --target all
```

Her wisa, berhema gava duyem dikare rasterast di gerok an koda pêşiyê de bi URL-ya serhêl were import kirin:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktura pakêtê

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): amûra xêza fermanê, ku iskêlet, debug, wergerandin, avakirina du gavan, daxistina bêyî npm û pêvajoya pakêtkirina tevaya malperê li hev tîne
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): berhevkera dara sentaksa abstrakt a `$i18n`, skanera girêdanên importê û verastkera berhevkirina pakêta zimanê `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): rêveberiya rewşa pirzimanî, busa gerdûnî ya navbera înstansan, weşana navbera taban û barkera dema xebitandinê ya du aliyan
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugîna [Rsbuild](https://rsbuild.dev/) ya ku veavakirina avakirina Web û [Lynx](https://lynxjs.org/) yek dike û midlwareya malpera pêşangehê
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): xebatên girêkên xwecî yên gerokê, derzîkirina şêwazê, girêdana bûyeran, klîpboard û prîmîtîvên benda gerînê ya virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): prîmîtîvên girêkên hevhatî yên du aliyan ên li ser bingeha Lynx Element PAPI û pira du têlan a navbera sereke û paşxanê
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): konteynera nirxên reaktîv a fonksiyona saf a herî sade û prîmîtîvên abonetiya jêderketî

## Peldanka pêkhateyan

Her pêkhate di bin `ui/<navê pêkhateyê>/` de ye û hemû çavkaniyên dema xebitandinê û belgeyan di xwe de digire:

- `_.js`: ketina sereke ya pêkhateyê, fonksiyona mountê `(dom, ...args) => unmount` eksport dike
- `_.styl`: şêwaza [Stylus](https://stylus-lang.com/), di bin qada navê çîna root a pêkhateyê de tê nivîsandin, di navbera pêkhateyan de `@import` nayê kirin
- `i18n/<ziman>/_.nt`: tomarên key-value yên qatekî û rast, piştgirî dide interpolasyona şablonê ya [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<ziman>/README.md`: belgeya ravekirina pêkhateyê, sernavê rêza yekem ji bo kurtasaya îndeksa malpera pêşangehê tê bikar anîn
- `demo/`: ketina pêşdîtina serbixwe, dema avakirina pakêta daxistinê ya serbixwe bixweber tê paşguhkirin

## Pêkhateyên hundirîn

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): karta konteynerê ya bi etîket û ravekirina pirrêz
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): bişkoka kopîkirinê ya bi yek klîk, bi nîşana rewşê û vegerandina bixweber
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): hilbijêra zimanê daketî
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): konteynera benda gerînê ya float a xwerû ya nav-platform
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panela taban a guhertina rewşê
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): nîşana sivik a jorîn, piştgirî dide girtina bixweber, cîhgirtina dorê û derketin bi pêlkirina Esc

## Veavakirina wergerandinê

Dema `webc tran` were xebitandin an `--tran` di fermana avakirinê de were dayîn, tomarên `.nt` û belge bi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) têne wergerandin.

Mînaka `i18n.nt` ya peldanka root a depoyê:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: wildcard a peldankên wergerandinê yên ku dê werin skankirin
- `from`: koda zimanê çavkaniyê
- `to`: lîsteya kodên zimanê armanc, dema neyê nivîsandin bo hemû zimanên armanc ên hundirîn ên amûrê tê wergerandin

Ravekirina navrûyên her pakêta binî û lîsteya tam a parametreyên xêza fermanê di belgeya [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) de bi hûrgulî têne dîtin.
