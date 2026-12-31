# Veguherandina xêzkarê pêvajoyê Mermaid bo SVG

Di qada nîşandanê de şaxa cache, dubarekirina piştî têkçûnê û komên xizmetê biguherînin; koda çavkaniyê sererast bikin da ku pêşdîtinê bibînin. Her mînak guhertinên xwe bi awayekî serbixwe diparêze; bi klîkkirina «Vegerandina mînakê» tenê mînaka heyî tê resetkirin.

Hem gerok hem aliyê serverê dikarin rasterast xêzkarê pêvajoyê çêkin, bêyî hêviya gihana hêmanên rûpelê. Pêkhateya Markdown `Md` tenê dema ku bi bloka kodê ya `mermaid` re rast tê, renderker bar dike.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Qata gihandinê"]
    direction LR
    A["Derdor<br>9000"] --> B["Xizmet"]
  end
  B ==>|Nivîsandin| C[("Depokirin")]`)
```

- `mermaid(src)` bi awayekî hevdem rêzika SVG vedigere. Dema cureya xêzkarê ne piştgirî be an jî tu girêk tune be, rêzikeke vala vedigere û `Md` bloka kodê ya orîjînal diparêze.
- `isFlowchart(src)` tenê ragihandina `flowchart` an `graph` kontrol dike; dema ku bi tenê were sepandin, kodê veavakirin û xêzkirinê naxebitîne.
- Heke hewce be ku koordînatên girêkan bên xwendin, dikarin bi rêzê `parseFlow(src)`, `layoutGraph(parsed)` û `renderSvg(layout)` bang bikin. Dema şîrovekirin têk biçe, `parseFlow` nirxa `null` vedigere.

## Veavakirin

- Ji bo `TD`, `TB`, `BT`, `LR`, `RL` piştgirî heye. Ji bo komên navxweyî dikare bi `direction` arasteya wan bi serê xwe were diyarkirin.
- Sernavê komê li ser çarçoveyê ye û xeta kurt a çepê bi çarçoveyê re hevrêz e. Girêdanên ku qat derbas dikin ji derveyî qata navîn ve digerin. Li ser ekranên teng, di hundirê xêzkara `Md` de dikare bi asoyî were skrolkirin.
- Li her du aliyên girêdanê valahî dikarin bên paşguhkirin, wek `A-->B`. Bi `A & B --> C` şaxan yek bikin, bi `A -.->|Dubarekirin| A` xwe-girêdanekê xêz bikin.
- Node dikarin `<br>`, `\n` an karakterên nûrêzê yên di nav nîşanên gotinê de bi kar bînin. Rêza yekem navê nîşan dide; rêzên paşîn bi pîvayî tîpa biçûktir ravekirinê nîşan didin.
- Ji bo çargoşe, çargoşeya goşeyên xwar, kapsul, silindir, elmas, dor û girêkên pêvajoyên bindest, herwiha xetên domdar, xetên qutkirî, xetên stûr û tîrên du-alî piştgirî heye.

Node dikare wek `A@{ shape: cyl, label: "数据库" }` jî bê nivîsandin. Şêweyên ku nayên piştgirîkirin bi çargoşeyî label nîşan didin. Girêdan dikarin bi hejmaran bên; niha animasyon û xêzên xwestine nayên rêvebirin.

## Berfirehkirin û piştrastkirin

- Dema ku syntaxê nodeyê tê zêdekirin, di tabloya şêweyên `node.js` de nîşanên destpêk û dawiyê û navê şêweyê tomar bikin. Nîşanên destpêkê yên dirêj berî yên kurt bên danîn; wekî ku pêşî `[[` û paşê `[` bên hevahengkirin.
- `scan.js` berpirsiyarê dîtina sînorên daxuyanî, taybetmendî û labelan e. Kom, xet-virgül û nûrêzên di nav nîşanên gotinê de tên parastin; di nirxên taybetmendiyan de qerebalix dikarin tên navxweşkirin. Şêwe hîn jî bi awayekî serbixwe ji aliyê `style.js` ve tê kontrolkirin.
- `rank.js` bi steka eşkere nodeyan digere û tenê dema ku ast tên hesabkirin, aliyan vegerandinî û aliyên dubare ji holê radike. `route.js` li gorî girêdanên orîjînal portan dabeş dike; tenê dema ku di grafê de labelên girêdanê hene, xêzên xwar tên nimûnekirin.
- Piştî guhertina syntaxê an veavakirinê, `bun test test/mermaid.test.js test/dist.test.js` bimeşînin da ku avahiya grafê, koordînat û mezinahiya ku li gorî pêdiviyê tê danîn kontrol bikin. Bi nîşandana rûpelê şax, xwe-girêdan û komên ji nû ve kontrol bikin.

## Rengdan

Komên herî derve û nîşanên girêdanan zelal in, komên navxweyî bi sewrê sivik in û girêk paşxaneya spî hene. Girêdan li cihê çarçoveya nîşanê tên qutkirin, da ku ji ser nivîsê derbas nebin. Bi awayê bingehîn, siya nayê bikaranîn.

- `--mmd-border` çarçoveyên kom û girêkan bi awayekî yekgirtî kontrol dike.
- `--mmd-accent` xeta kurt a sernavê, xeta stûr û nîşanên wan kontrol dike; bi awayê bingehîn rengê sereke yê malperê `--c-main` bi kar tîne. `--mmd-line` girêdanên asayî kontrol dike.
- `--mmd-fg` û `--mmd-sub` bi rêzê nivîsa sereke û nivîsa raveyan kontrol dikin. Nîşanên girêdanan bi tîpên nîv-stûr tên nivîsandin; çarçove û nivîs heman rengî ne, firehiya xetê li gorî stûra xetên tîpan tê diyarkirin. Nîşanên xetên stûr rengê sereke bi kar tînin, nîşanên asayî jî rengê nivîsa raveyan bi kar tînin.
- `--mmd-group` paşxaneya komên navxweyî kontrol dike, `--mmd-card` paşxaneya girêkan kontrol dike. `--mmd-node` dikare paşxaneya girêkan biguhezîne.
- Di xêzkarê de, rengdana girêkan ku bi `style` an `classDef` hatiye diyarkirin, li ser şêwaza bingehîn pêşî tê sepandin.
