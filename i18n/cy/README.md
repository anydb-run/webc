# WebC · Fframwaith elfennau tudalennau gwe

System elfennau tudalennau gwe ffwythiannol di-fframwaith sy'n syml iawn, ynghyd â chadwyn offer i adeiladu gwefannau statig amlieithog.

Mae pob modiwl wedi'i storio mewn cyfeiriadur annibynnol sy'n cynnwys y cod ffynhonnell, arddulliau, geiriau amlieithog a phorthladd rhagolwg. Gellir eu hadeiladu'n gynnyrch ESM brodorol heb unrhyw ddibyniaethau npm, a'i lawrlwytho a'i addasu'n uniongyrchol neu ei mewnforio drwy gyfeiriadur ar-lein.

Ar sail [oxc-parser](https://www.npmjs.com/package/oxc-parser), mae'n ailysgrifennu galwadau `$i18n` yn ystod y cyfieithu: yn ystod datblygu, mae'n tynnu geiriau yn ôl enwau allweddeiriau; wrth ryddhau, mae'n tynnu geiriau yn ôl mynegai; wrth newid iaith, mae'n diweddaru testun y rhyngwyneb yn ei le.

## Dechrau'n gyflym

Gosod y offer linell orchymyn gyffredinol (mae angen gosod [Bun](https://bun.sh/) yn gyntaf):

```sh
bun i -g @webc.site/cli
```

Gynnal safle, creu elfennau, rhagolwgio'n lleol, a mewnforio elfennau cyffredinol a adeiladu'r safle statig fel sy'n angenrheidiol:

```sh
# Ymgychwynnu safle newydd yn y cyfeiriadur gweithle (cloni/diweddaru webc a skill ar y cyd a chreu dolenni meddal yn awtomatig)
webc init my-site

# Creu sgafell cydran newydd
webc new Alert

# Dechrau rhagolwg y safle arddangos neu elfen unigol (mynd i http://127.0.0.1:3000)
webc dev
webc dev Copy

# Lawrlwytho elfennau cyffredinol a'u dibyniaethau i ext/webc (heb newid package.json)
webc add Copy Toast

# Adeiladu pecyn elfen annibynnol mewn dau gam (gellir lawrlwytho'r cod ffynhonnell o dist/dl, a mewnforio ar-lein a defnyddio pecyn npm o dist/pub)
webc dl
webc pub

# Adeiladu a rhagolwgio'r safle statig
webc site --preview
```

Gellir hefyd mewnforio'r cynnyrch a adeiladwyd yn y cam ail yn uniongyrchol i'r porwr neu i'r cod blaen-drefn (dim ond mewnforio effaith ochr yw'r elfennau arddull pur):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Wrth ddatblygu ym mharth cod ffynhonnell WebC:

```sh
bun i
bun dev
bun test
```

## Llywyrddu dogfennau

Dechrau'n gyflym:

- [Creu a datblygu safle](./start/init.md): gosod offer, cynnal safle, cyfrifoldebau cyfeiriaduron a chymhwyso datblygu lleol
- [Gonfiguriad safle a threfn dogfennau](./start/site.md): lwybrau `site.nt`, grwpio `index.nt` a `name.md`, a throsi templedau
- [Ail-ddefnyddio elfennau a rheoli dolenni meddal](./start/add.md): defnyddio dolenni meddal i ail-ddefnyddio elfennau cyffredinol a throsglwyddo dibyniaethau drwy `webc add`

Datblygu elfennau:

- [Proses datblygu elfennau](./guide/dev.md): pensaernïaeth ail-ddefnyddio pedwar haen, creu fframwaith, ysgrifennu rhesymeg a phroses derbyn
- [Arddull a safonau dylunio di-dor](./guide/styl.md): system sylfaenol `Lg`/`Bg`/`Btn`, atal gwrthdaro enwau dosbarthiadau a safon gwydr hylifol
- [Canllaw ysgrifennu a thrwbwl demo](./guide/demo.md): rhagolwg heb gefn-gyfrifiadur, amlieithog fel sy'n angenrheidiol, diweddaru poeth a rhestr wirio'r porwr
- [Amlieithog yn ystod y cyfieithu a safonau dogfennu](./guide/i18n.md): fformat geiriau, macro `$i18n`, diweddaru ffynonellau data dynameiddiol a chyfieithu awtomatig drwy `webc tran`
- [Tudalennau elfennau](../../ui/): archwilio'r holl fodiwlau a ryddhawyd a gweld demo rhyngweithiol mewn amser real

Adeiladu a chydweithio:

- [Dosbarthu elfennau mewn dau gam a mewnforio ar-lein](./ship/pack.md): `webc dl`, `webc pub`, mewnforio URL ar-lein a chyfieithu geiriau annibynnol
- [Adeiladu a chyflwyno gwefannau statig](./ship/deploy.md): tri phrif fodd `page`, `s3` a `app`, cynhyrchu mynegai a gosgwynt cyn cyflwyno
- [Cydweithio â deallusrwydd artiffisial a safonau Skill](./ship/skill.md): ymuno awtomatig drwy `webc.skill`, rhestr safonau a chylch cydweithio caeedig

## Strwythur pecyn a chyfeiriaduron

- [@webc.site/3d](../../pkg/3d/): cywasgydd shader WGSL, llwythydd Rspack a phroseswr gwirio WebGPU; gweler [dogfennau offer tri dimensiwn](../../pkg/3d/i18n/zh/README.md) am fanylion
- [@webc.site/cli](../../pkg/cli/): fframwaith, trwbwl, cyfieithu, dosbarthu dau gam, lawrlwytho elfennau a chymhwyso adeiladu gwefannau drwy linell orchymyn; gweler [dogfennau linell orchymyn](../../pkg/cli/i18n/zh/README.md) am fanylion
- [@webc.site/compile](../../pkg/compile/): cyfieithydd coeden ddeallusol `$i18n`, arolygydd dibyniaethau a phroseswr gwirio pecynnau iaith `.nt`
- [@webc.site/pugc](../../pkg/pugc/): cyfieithydd templedau isomorfig Pug sy'n cynhyrchu HTML gwasanaeth-gyfeiriadur a modiwlau DOM cynyddol ar gyfer y porwr
- [@webc.site/rsbuild](../../pkg/rsbuild/): ychwanegiad [Rsbuild](https://rsbuild.dev/) sy'n integreiddio gwirio Stylus, cynhyrchydd arweiniol a throsi cyfieithu `$i18n`
- [@webc.site/site](../../pkg/site/): peiriant gwefannau statig a phecynnu amlieithog ar sail Pug a Markdown; gweler [rhyngwyneb adeiladu safle](../../pkg/site/i18n/zh/README.md) am fanylion

Cyfrifoldebau cyfeiriaduron:

- `ui/<enw modiwl>/`: pob modiwl graddfa gyntaf y gellir ei gyfeirio at ei hun a'i lawrlwytho'n annibynnol, wedi'i rannu'n offer JS pur (enwau camelCase), arddulliau sylfaenol (enwau PascalCase sy'n cynhyrchu effaith ochr arddull pur) ac elfennau rhyngweithiol/trefn/tri dimensiwn (enwau PascalCase, gan gynnwys `demo/` a `i18n/<iaith>/`). Gweler [tudalennau elfennau](../../ui/) am restr lawn.
- `site/`: haen adeiladu'r safle arddangos, sy'n defnyddio [site.nt](../../site/site.nt) a thempledau Pug i adeiladu craidd y safle cyfan a'i ynysoedd rhyngweithiol.

## Safonau Skill ar gyfer deallusrwydd artiffisial

Mae'r storfa arferion gyda'i gilydd `webc.skill` yn cynnwys rheolau manwl a ddyfeisir ar gyfer asiantaid raglennu; mae naill ai rhedeg `webc init my-site` neu redeg `bun i` mewn safle islaw (sy'n sbarduno `webc hook install`) yn cloni/diweddaru `../webc` a `../skill` yn y cyfeiriadur rhiant ar y cyd ac yn creu dolenni meddal cymharol yn awtomatig. Gweler [Arferion Cydweithio Deallusrwydd Artiffisial a Skill](./ship/skill.md) am restr lawn yr arferion a'r broses gydweithio; cyn ddechrau datblygu, gellir ymgynghori'n uniongyrchol â [Chwilio Cyflym ar Gyfer Cydrannau Mewnol](../../skill/ls.md).

## Profi a gwirio

Redeg `bun test` a `bun run check` yng nghanol y parth storio i gwmpasu ailysgrifennu `$i18n` yn ystod y cyfieithu, ymwahanu ffiniau dibyniaethau, rhediadur elfennau pen-là, dealluswyr Markdown/MathML, adeiladu dosbarthu dau gam a phrosesau adeiladu gwefannau statig. Gweler [Amlieithog yn ystod y cyfieithu a safonau dogfennu](./guide/i18n.md), [Adeiladu a chyflwyno gwefannau statig](./ship/deploy.md) a [dogfennau linell orchymyn](../../pkg/cli/i18n/zh/README.md) am fanylion ar ddefnyddio cyfieithu a chyflwyno.
