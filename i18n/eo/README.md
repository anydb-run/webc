# WebC · Rete Komponenta Kadraro

Tre simpla senkadrara funkciaga retpaĝa komponenta sistemo kaj plurlingva statika reteja konstru-ila ĉeno.

Ĉiu modulo havas propran dosieraron por fontkodo, stiloj, plurlingvaj vortoj kaj antaŭrigejo; eblas konstrui ĝin kiel natuvan ESM-produktaĵon kun nulo npm-dependecoj, rekta elŝeto kaj modifado, aŭ enportado per reta adreso.

Bazita sur [oxc-parser](https://www.npmjs.com/package/oxc-parser), ĝi reskribas `$i18n`-vokojn je kompiltelo: dum disvolvo preni vortojn laŭ ŝlosila nomo, dum eldonado preni laŭ subindekso; ŝanĝi lingvon loke refreŝigas la interfacan tekston.

## Rapida komenco

Instalu la tutan komandlinian ilon (antaŭ instalu [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicializu retejon, kredu komponenton, antaŭrigu loke, enportu komunajn komponentojn laŭ bezono kaj konstruu statikan retejon:

```sh
# Inisialigi novan retejon en la laborspaca katalogo (konkuren kloni/ĝisdatigi webc kaj skill kaj aŭtomate krei molajn ligilojn)
webc init my-site

# Kre novan komponantan ŝablonon
webc new Alert

# Lanĉu demonstran retejon aŭ solan komponentan antaŭrigon (aliru http://127.0.0.1:3000)
webc dev
webc dev Copy

# Elŝutu komunajn komponentojn kaj iliajn dependecojn al ext/webc (sen ŝanĝi package.json)
webc add Copy Toast

# Duŝtapa konstruo de aŭtonoma komponenta pakaĵo (dist/dl por elŝetebla fontkodo, dist/pub por reta enportado kaj npm-pakaĵo)
webc dl
webc pub

# Konstruu kaj antaŭrigu statikan retejon
webc site --preview
```

Oni ankaŭ povas rekta enporti la duan paŝan konstru-produktaĵon en retumilo aŭ fronta kodu (pura stila komponento enportata nur por sia efiko):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Dum disvolvo en la WebC fonta depozito:

```sh
bun i
bun dev
bun test
```

## Dokumenta navigado

Rapida komenco:

- [Kreo kaj disvolvo de retejo](./start/init.md)：ila instalado, reteja inicigo, dosieraraj roloj kaj lokaj disvolvaj komandoj
- [Reteja agordo kaj dokumenta organizado](./start/site.md)：`site.nt`-routero, `index.nt` kaj `name.md`-gruppetoj kaj ŝablon-superŝatoj
- [Komponenta reuzo kaj maldolga ligo-administro](./start/add.md)：per `webc add` maldolga ligo por komuni komponentoj kaj trajnaj dependecoj

Komponenta disvolvo:

- [Komponenta disvolva procezo](./guide/dev.md)：kvarŝtupa reuz-arkitekturo, skafold-kreco, logika verkado kaj kontroleja procezo
- [Stila kaj senŝova dezajnormo](./guide/styl.md)：`Lg`/`Bg`/`Btn`-bazaj sistemo, klasnoma konflikto-evito kaj likvida vitro normo
- [Demonstraj verkado kaj ĝustiga gvidilo](./guide/demo.md)：nula-dorserva antaŭrigado, bezonbasata plurlingvo, varma ĝisdatigo kaj retumila kontrolejo-listo
- [Kompiltela plurlingvo kaj dokumenta normo](./guide/i18n.md)：vorta formo, `$i18n`-makro, dinamika datumfonta ĝisdatigo kaj `webc tran` aŭtomata traduko
- [Komponenta paĝo](../../ui/)：fariĝu ĉiujn publikigitajn modulojn kaj realtempajn interagitajn demonstraciojn

Konstruado kaj kunlaboro:

- [Duŝtapa komponenta dissendo kaj reta enportado](./ship/pack.md)：`webc dl`、`webc pub`、reta URL-enportado kaj aŭtonoma vorta kompilo
- [Statika reteja konstruo kaj deplojado](./ship/deploy.md)：`page`、`s3`、`app`-traj modoj, indeksgenerado kaj antaŭsenda barilo
- [AI-kunlaboro kaj Skill-normo](./ship/skill.md)：`webc.skill` aŭtomata kuniĝo, normo-listo kaj kunlabora fermita ĉirko

## Paketa strukturo kaj dosieraro

- [@webc.site/3d](../../pkg/3d/)：WGSL-ŝadila kompresilo, Rspack-a ŝargilo kaj WebGPU-verkilo; pli da detaloj en [Treslima gvidilo](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/)：skafoldo, ĝustigo, traduko, duŝtapa dissendo, komponenta elŝuto kaj reteja konstru komandlinio; pli da detaloj en [Komandlinia gvidilo](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/)：`$i18n` sintaksa arba kompililo, dependec-skanilo kaj `.nt` lingvo-pakaĵa kontrolilo
- [@webc.site/pugc](../../pkg/pugc/)：Pug izomorfisma ŝablona kompililo, generanta dorservan HTML-on kaj retumilan inkrementan DOM-modulon
- [@webc.site/rsbuild](../../pkg/rsbuild/)：integrita Stylus-kontrolo, ekiga generilo kaj `$i18n`-kompila transformo por [Rsbuild](https://rsbuild.dev/)-pluĝo
- [@webc.site/site](../../pkg/site/)：Pug- kaj Markdown-baza statika reteja kaj plurlingva pak-subdivida inĝeno; pli da detaloj en [Reteja konstru-interfaco](../../pkg/site/i18n/zh/README.md)

Dosieraraj roloj:

- `ui/<modulo-nomo>/`：ĉiuj unuarangaj moduloj, kiujn oni povas nepende referenci kaj elŝuti, divitaj en puraj JS-ilaroj (malgranda kamela nomado), bazaj stiloj (grandkamelo pura stila efik-enirejo) kaj interaga/tipografia/treslima komponentoj (grandkamelo, kun `demo/` kaj `i18n/<lingvo>/`). Plena listo en [Komponenta paĝo](../../ui/).
- `site/`：demonstra reteja kunig-nivelo, bazita sur [site.nt](../../site/site.nt) kaj Pug-ŝablonoj por monti la tutan retpaĝan skeleton kaj interajn insulojn.

## Por-Artifika-Inteligente Skill-Normo

La komuna normodeponejo `webc.skill` enhavas rafinitajn regulojn por programaj agentoj; plenumi `webc init my-site` aŭ ruli `bun i` en suba retejo (kio aktivigas `webc hook install`) ambaŭ konkuren klonos/ĝisdatigos la gepatran katalogon `../webc` kaj `../skill` kaj aŭtomate establos relativajn molajn ligilojn. Por la kompleta listo de normoj kaj kunlaboraj proceduroj, vidu [Kunlaboro pri artefarita inteligenteco kaj Skill-normoj](./ship/skill.md); antaŭ evoluigo vi povas rekte konsulti la [Rapidan referencon pri enkonstruitaj komponantoj](../../skill/ls.md).

## Testado kaj verifo

En la depozita radika dosieraro laktu `bun test` kaj `bun run check`, kovrante `$i18n`-kompiltelan reskribon, dependecan randizoladon, senkapan komponentan funkciatempon, Markdown/MathML-interpretilojn, duŝtapan dissendan konstruon kaj statikan retejan konstruon. Pli da detaloj pri traduko kaj deplojado en [Kompiltela plurlingvo kaj dokumenta normo](./guide/i18n.md), [Statika reteja konstruo kaj deplojado](./ship/deploy.md) kaj [Komandlinia gvidilo](../../pkg/cli/i18n/zh/README.md).
