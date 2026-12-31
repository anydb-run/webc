# WebC · Rammasnún vefsíðutækja

Almenningslitt rammulaust fallbundin kerfi fyrir vefsíðutæki og verkfærakeðja fyrir fjöltyngðar staðlaðar vefsíður.

Hver eining er vistuð í eigin möppu með kóða, stíl, fjöltyngðum orðafærslum og inngangi til forskoðunar; mögulegt er að smíða upprunalega ESM-afurð án nokkurra npm-undirstöðupakka, sem hægt er að hlaða niður og breyta beint eða innleiða með netfangi.

Með [oxc-parser](https://www.npmjs.com/package/oxc-parser) eru `$i18n`-kall endurskrifuð á þýðingartíma: í þróunartíma eru orð sótt með lykilnafni, við útgáfu með vísitölu, og við skiptingu á tungumáli er texti viðmóts uppfærður á staðnum.

## Fljótlegt upphaf

Setjið upp alhliða skipanalínutæki (þarf fyrst að setja upp [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Stofnið vefsíðu, búið til tæki, skoðið staðbundið, innleiðið almennt tæki að þörfum og smíðið staðlaða vefsíðu:

```sh
# Stofna nýjan vettvang í vinnusvæðismöppunni (klóna/uppfæra webc og skill samtímis og búa sjálfkrafa til mjúka hlekk)
webc init my-site

# Bú til nýjan smíðaramma fyrir þátt
webc new Alert

# Ræsið sýningarsíðu eða forskoðun á einu tæki (farið á http://127.0.0.1:3000)
webc dev
webc dev Copy

# Hlaðið niður almennum tækjum og undirstöðupökkum þeirra í ext/webc (án þess að breyta package.json)
webc add Copy Toast

# Smíðið sjálfstætt tækjapakka í tveimur skrefum (dist/dl inniheldur niðurhalsfæran kóða, dist/pub er ætlað fyrir innleiðingu á netinu og npm-pakka)
webc dl
webc pub

# Smíðið og skoðið staðlaða vefsíðu
webc site --preview
```

Hægt er einnig að innleiða afurðina frá öðru skrefi beint í vafrann eða framenda-kóðann (tæki með aðeins stíl eru innleidd aðeins vegna aukaverkana):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Þegar þróað er inni í kóðageymslu WebC:

```sh
bun i
bun dev
bun test
```

## Leiðsögn um skjöl

Fljótlegt upphaf:

- [Stofnun og þróun vefsíðu](./start/init.md): uppsetning tækja, stofnun vefsíðu, hlutverk möppna og staðbundnar þróunarskipanir
- [Stillingar vefsíðu og skipulag skjala](./start/site.md): `site.nt`-leiðir, `index.nt` og `name.md`-flokkun ásamt yfirskriftun sniðmáta
- [Endurnýting tækja og stjórnun mjúkra tengla](./start/add.md): endurnýting almennra tækja með mjúkum tenglum og miðlun undirstöðupakka með `webc add`

Þróun tækja:

- [Ferli við þróun tækja](./guide/dev.md): fjögurra laga endurnýtingarbygging, stofnun með verkfærum, ritun logík og samþykktarferli
- [Stíl og reglur um óaðskiljanlega hönnun](./guide/styl.md): grunnkerfi `Lg`/`Bg`/`Btn`, forðun á nafnsamráði flokka og reglur um fljótandi gler
- [Leiðbeiningar um ritun og villuleit sýninga](./guide/demo.md): forskoðun án bakhliðar, tungumál að þörfum, heit uppfærsla og athyglilisti fyrir vafrasmíði
- [Fjöltyngd á þýðingartíma og reglur um skjöl](./guide/i18n.md): snið orðafærsla, `$i18n`-stórmerki, uppfærsla gagnagrunna í rauntíma og sjálfvirk þýðing með `webc tran`
- [Tækjasíður](../../ui/): skoðið allar gefnar einingar og gagnvirkar sýningar í rauntíma

Smíði og samvinna:

- [Tvískrefadreifing tækja og innleiðing á netinu](./ship/pack.md): `webc dl`, `webc pub`, innleiðing með netfangi og sjálfstæð þýðing orðafærsla
- [Smíði og útkoma staðlaðrar vefsíðu](./ship/deploy.md): þrír aðstæður — `page`, `s3` og `app` — ásamt gerð efnisyfirlits og gátum fyrir innsendingu
- [Samvinna við gervigreind og reglur um Skill](./ship/skill.md): sjálfvirk tenging `webc.skill`, yfirlit reglna og lokað samvinnuferli

## Pakkauppbygging og möppur

- [@webc.site/3d](../../pkg/3d/): WGSL-litrithjöppun, Rspack-hleðslutæki og WebGPU-gæðakönnun; sjá [skjöl um þrívíddartæki](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): verkfæri, villuleit, þýðing, tvískrefadreifing, niðurhal tækja og skipanalína fyrir vefsíðugerð; sjá [skjöl um skipanalínu](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): þýðari fyrir `$i18n`-setningargrein, undirstöðuskanni og sannvottari fyrir `.nt`-tungumálapakka
- [@webc.site/pugc](../../pkg/pugc/): samhverfur sniðmátatýðari fyrir Pug sem býr til HTML fyrir þjón og DOM-einingar með aukningu fyrir vafrann
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-viðbót sem sameinar Stylus-sannvottun, ræsimyndanir og `$i18n`-þýðingu
- [@webc.site/site](../../pkg/site/): vél fyrir staðlaðar vefsíður og fjöltyngdar undirpökkar byggðar á Pug og Markdown; sjá [viðmót fyrir vefsíðusmíði](../../pkg/site/i18n/zh/README.md)

Hlutverk möppna:

- `ui/<einingarnafn>/`: allar einingar af fyrsta stigi sem hægt er að vísa til og hlaða niður sjálfstætt, skiptar í hrein JS-verkfæri (smástafir með stórum staf í miðju), grunnstíl (stórstafir, aðeins stíl sem aukaverkun) og gagnvirk/tafla-/þrívíddartæki (stórstafir, með `demo/` og `i18n/<tungumál>/`). Heildayfirlit má sjá á [tækjasíðunni](../../ui/).
- `site/`: samsetningarlaga vefsíðunnar, byggð á [site.nt](../../site/site.nt) og Pug-sniðmátum til að smíða heildargrind síðunnar og gagnvirka eyjar.

## Reglur um Skill fyrir gervigreind

Sameiginlega staðlaða geymslan `webc.skill` inniheldur afmarkaðar reglur fyrir forritunaraðila; hvort sem er keyrt er `webc init my-site` eða `bun i` í niðurstraums vettvangi (sem kallar á `webc hook install`) verða `../webc` og `../skill` í yfirmöppunni klónaðar/uppfærðar samtímis og hliðstæðir mjúkir hlekkir búnir til sjálfkrafa. Fyrir fullan lista yfir staðla og samvinnuferli sjá [Samvinna gervigreindar og Skill-staðlar](./ship/skill.md), og áður en þróun er hafð má skoða [Flýtihandbók fyrir innbyggða íhluti](../../skill/ls.md).

## Prófun og staðfesting

Keyrið `bun test` og `bun run check` í rótarskrá geymslunnar til að prófa endurskrifun `$i18n` á þýðingartíma, aðskilnað undirstöðumarka, keyrslu án höfuðs fyrir tæki, greiningu Markdown/MathML, tvískrefadreifingu og smíði staðlaðrar vefsíðu. Nánari upplýsingar um þýðingu og útkomu má finna í [fjöltyngd á þýðingartíma og reglum um skjöl](./guide/i18n.md), [smíði og útkomu staðlaðrar vefsíðu](./ship/deploy.md) og [skjölum um skipanalínu](../../pkg/cli/i18n/zh/README.md).
