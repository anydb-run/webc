# Mermaid-eko fluxograma SVG bihurtzea

Demo-eremuan biltegitako adarra, huts egiterako berriz saiaketa eta zerbitzu-taldeak aldatu; iturri-kodea editatzean aurrebista ikus dezakezu. Adibide bakoitzak bere aldaketak bereizita gordetzen ditu; «Adibidea leheneratu» sakatzean, une hartako adibidea soilik berrezarriko da.

Nabigatzaileak eta zerbitzariak zuzenean sor ditzakete fluxogramak, orriko elementuetara sartu beharrik gabe. `Md` Markdown osagaiak errendatzailea kargatzen du `mermaid` kode-bloke baten aurrean baino ez.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Sarrera-geruza"]
    direction LR
    A["Ataria<br>9000"] --> B["Zerbitzua"]
  end
  B ==>|Idatzi| C[("Biltegiratzea")]`)
```

- `mermaid(src)`-ek SVG katea sinkronoki itzultzen du. Diagrama mota ez bada onartuta edo nodoik ez badago, kate hutsa itzultzen du, eta `Md`-k jatorrizko kode-blokea gordetzen du.
- `isFlowchart(src)`-ek `flowchart` edo `graph` deklarazioak bakarrik egiaztatzen ditu; bereizita kargatzean, ez du diseinu- edo marrazte-kodea kargatzen.
- Nodoen koordenatuak irakurri nahi badira, jarraian deitu daitezke `parseFlow(src)`, `layoutGraph(parsed)` eta `renderSvg(layout)`. Azalpenak huts egiten badu, `parseFlow`-ek `null` itzultzen du.

## Diseinua

- `TD`, `TB`, `BT`, `LR` eta `RL` moduak onartzen dira. Talde nestatuetarako, `direction` erabil daiteke norabidea bereizita zehazteko.
- Taldearen izenburua markoaren gainetik agertzen da, eta ezkerreko marra laburra markoarekin lerrokatuta dago. Geruzen arteko loturak geruza ertainaren kanpoaldetik biratzen dira. Pantaila estuetan, `Md` diagramaren barruan horizontalean korrika egin daiteke.
- Loturen bi aldeetan espazioak utz ditzakete, adibidez `A-->B`. `A & B --> C` erabiliz adarrak elkartu daitezke, eta `A -.->|Berriz saiatu| A` erabiliz auto-zirkulua marraztu.
- Nodoak `<br>`, `\n` edo komatxoen arteko itzulipurdiketaz lerrokatu daitezke. Lehen lerroan izena agertzen da, eta geroagoetan azalpena letra-tamaina txikiagoan.
- Erpintzak, erpintza-angelu biribilduak, kapsulak, zilindroak, romboidesak, zirkuluak eta azpidiagrama-nodoak onartzen dira; baita lerro jarraituak, etenak, lodiak eta bi noranzkoetako geziak ere.

Nodoak honela ere idatzi daitezke: `A@{ shape: cyl, label: "数据库" }`. Ezi onartutako formak laukizuzen bidez erakusten dira, etiketa barne. Loturek zenbakia izan dezakete; oraingoz ez dira animazioak edo kurbak pertsonalizatzen.

## Hedapenak eta baliozkotzea

- Nodo-sintaxia gehitzean, hasiera- eta amaiera-markak eta forma-izenak `node.js`-eko forma-taulan erregistratu. Hasiera-marka luzeak laburren aurretik jarri, adibidez, lehenik `[[` eta gero `[` parekatuz.
- `scan.js`-ak esamoldeen, atributuen eta etiketen mugak kokatzen ditu. Komaak, puntu eta komak eta itzulipurdiketak komatxoen artean gordetzen dira; atributu-balioetako parentesiak sartu daitezke. Estiloak `style.js`-ek bereizita egiaztatzen ditu.
- `rank.js`-ak nodoak bilatzen ditu bilakaera bidez, eta mailak kalkulatzean soilik kentzen ditu itzulerako eta bikoiztako ertzak. `route.js`-ak jatorrizko loturen arabera esleitzen ditu atakak; irudian lotura-etiketak daudenean soilik lagintzen dira kurbak.
- Sintaxia edo diseinua aldatu ondoren, exekutatu `bun test test/mermaid.test.js test/dist.test.js` irudiaren egitura, koordenatuak eta behar adina inportatzearen tamaina egiaztatzeko. Orriko demonekin berrikusi adarrak, auto-zirkuluak eta taldeak.

## Kolore-paleta

Kanpoko taldearen eta lotura-etiketaren atzealdea gardenak dira; talde nestatuenak gris argiak dira, eta nodoen atzealdea zuria. Loturak eteten dira etiketaren markoan, testua zeharkatzen ez duten. Lehenetsiz, ez da itzalik erabiltzen.

- `--mmd-border`-ek taldeen eta nodoen markoak batera kontrolatzen ditu.
- `--mmd-accent`-ek izenburuko marra laburra, lerro lodia eta haien etiketak kontrolatzen ditu; lehenetsiz, gunearen kolore nagusia (`--c-main`) erabiltzen du. `--mmd-line`-ek lotura arruntak kontrolatzen ditu.
- `--mmd-fg` eta `--mmd-sub`-ek, hurrenez hurren, testu nagusia eta azalpen-testua kontrolatzen dituzte. Lotura-etiketetan letra lodi arina erabiltzen da; markoak eta testuak kolore bera dute, eta lerroaren lodiera testuaren marren lodieraren arabera ezartzen da. Lerro lodiaren etiketak kolore nagusia erabiltzen du; etiketa arruntek, berriz, azalpen-testuaren kolorea.
- `--mmd-group`-ek talde nestatuen atzealdea kontrolatzen du, eta `--mmd-card`-ek nodoen atzealdea. `--mmd-node`-k nodoen atzealdea gainidatzi dezake.
- Diagraman `style` edo `classDef` bidez zehaztutako nodoen koloreek lehentasuna dute lehenestutako estiloen gainean.
