# webc

System a chaddwyn offer adeiladu cydrannau ffwythiannol heb fframwedd ar gyfer y We a Lynx.

Mae pob cydran yn cadw ei chod ffynhonnell, steil, geiriau aml-iaith a phorth rhagolwg mewn cyfeiriadur annibynnol; mae'r cam adeiladu'n cefnogi allbynnu cynnyrch ESM brodorol heb unrhyw ddibyniaethau npm, y gellir eu lawrlwytho a'u haddasu'n uniongyrchol neu eu `import`io drwy URL ar-lein.

Ar sail [oxc-parser](https://www.npmjs.com/package/oxc-parser), mae galwadau `$i18n` yn cael eu hailysgrifennu yn ystod y cyfieithu i gyfeirio at bhecynnau iaith drwy mynegai safle, gan adnewyddu testun y rhyngwyneb ar y safle wrth newid iaith heb ail-lwytho'r dudalen.

Yn ystod datblygu, mae geiriau'n cael eu llwytho ar ofal fesul cydran gyda chefnogaeth diweddaru poeth; mae pecynnau rhyddhau annibynnol yn llwytho'r iaith gyfatebol ar ofal fesul cydran; wrth adeiladu'r wefan gyfan, maent yn cael eu cyfuno yn ôl iaith yn ffeiliau â hash cynnwys, gydag opsiwn o'u huchwytho i storio gwrthrychau neu'u hysgrifennu i gyfeiriadur lleol.

## Gosod

Gosod yr offer llinell-gorchymyn yn gymwrol (yn rhaid gosod [Bun](https://bun.sh/) yn gyntaf):

```sh
bun i -g @webc.site/cli
```

## Defnydd

Creu cydran, dechrau rhagolwg y safle arddangos, adeiladu pecyn cydran annibynnol mewn dau gam a'i lawrlwytho i brosiect defnyddiwr:

```sh
# Creu sgraffaith cydran newydd
webc new Alert

# Dechrau rhagolwg safle arddangos pob cydran
webc dev

# Dechrau darganfod un cydran yn annibynnol (gellir dechrau llif darganfod Lynx yn dewisol)
webc dev Copy --lynx

# Cam 1: Adeiladu cydran darllenadwy, heb unrhyw ddibyniaethau npm, y gellir ei lawrlwytho i dist/dl
webc dl

# Cam 2: Adeiladu pecyn dwy haen o dist/dl ar gyfer cyfeirio drwy URL ar-lein a rhyddhau ar npm i dist/pub
webc pub

# Lawrlwytho cydran a'i ddibyniaethau heb unrhyw npm o CDN neu gyfeiriadur lleol i src/ui (heb newid package.json)
webc add Copy Toast -o src/ui

# Adeiladu adnoddau cynhyrchu'r wefan gyfan a phecynnau iaith â hash cynnwys
webc build --target all
```

Gellir hefyd fewnfudo cynnyrch adeiladu cam dau drwy URL ar-lein yn uniongyrchol yn y porwr neu'r cod blaen:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Strwythur y pecyn

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): offer llinell-gorchymyn sy'n integreiddio sgraffaith, darganfod, cyfieithu, adeiladu dau gam, lawrlwytho heb npm a phroses pecynnu'r wefan gyfan
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): cyfieithydd coeden synwyrol abstract `$i18n`, sganiwr dibyniaethau mewnfudo a chadarnhwr cyfieithu phecynnau iaith `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): rheoli cyflwr aml-iaith, fws gymwrol rhwng enghreifftiau, darllediad rhwng tabiau a llwythydd amser-rhedeg dwy ochr
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): ychwanegiad [Rsbuild](https://rsbuild.dev/) a chanolrwydd safle arddangos sy'n unio cyfluniadau adeiladu'r We a [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): gweithrediadau nodau brodorol y porwr, mewnbynnu steil, bandio digwyddiadau, clipbord a phrifrymau sgrolwyr rhithwir
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): prifrymau nodau alinedig dwy ochr ar sail Lynx Element PAPI, a bont dwy hedyn rhwng y prif a'r cefndir
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): cynhwysydd gwerthoedd ymatebol gwirion ffwythiannol hynod syml a phrifrymau tanysgrifio deilliadol

## Cyfeiriadur cydrannau

Mae pob cydran yn gorwedd o dan `ui/<enw-cydran>/`, gan gynnwys yr holl adnoddau amser-rhedeg a dogfennu:

- `_.js`: prif fynedfa'r cydran, yn allforio ffwythiant mowntio `(dom, ...args) => unmount`
- `_.styl`: steil [Stylus](https://stylus-lang.com/), wedi'u hysgrifennu o fewn cwmpas enw dosbarth gwreiddiol y cydran, heb `@import` rhwng cydrannau
- `i18n/<iaith>/_.nt`: geiriau allwedd-gwerth fflat mewn haen unigol, sy'n cefnogi rhyngosod templedau [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<iaith>/README.md`: dogfen disgrifiadol y cydran, gyda theitl y llinell gyntaf ar gyfer crynodeb mynegai'r safle arddangos
- `demo/`: porth rhagolwg annibynnol, a chanwybyddir yn awtomatig wrth adeiladu pecyn lawrlwytho annibynnol

## Cydrannau mewnol

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): cerdyn cynhwysydd gyda labelau a disgrifiadau lluosog-linell
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): botwm copïo un clic, gyda dangosydd cyflwr a hailosod awtomatig
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): dewiswr iaith gwriodl
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): cynhwysydd sgrolwyr arnofiol arbenig ar draws platfformau
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panel tabiau ar gyfer newid cyflwr
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): hysbysiad ysgafn ar y brig, sy'n cefnogi cau awtomatig, disodli'r ciw a gadael drwy wasgu Esc

## Cyfluniad cyfieithu

Wrth weithredu `webc tran` neu drosglwyddo `--tran` i'r gorchymyn adeiladu, defnyddir [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) i gyfieithu geiriau `.nt` a dogfennau.

Dengysgol `i18n.nt` yng nghyfeiriadur gwreiddiol y storthsaf:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: nod mas ar gyfer cyfeiriaduron i'w sganio am gyfieithu
- `from`: cod iaith ffynhonnell
- `to`: rhestr o godau ieithoedd targed; os caiff ei hepgor, cyfieithir i bob iaith targed a fewnosod yn yr offer

Gweler dogfennau [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) ar gyfer disgrifiadau rhyngwyneb pob is-pecyn a rhestr lawn o baramedrau'r llinell-gorchymyn.
