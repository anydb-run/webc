# Pārvērst Mermaid plūsmas diagrammu par SVG

Demo zonā pārslēdziet kešatmiņas zarus, kļūdu atkārtojumus un pakalpojumu grupas — rediģējot avota kodu, apskatīsit priekšskatījumu. Katrs piemērs saglabā izmaiņas atsevišķi; noklikšķinot uz «Atgriezt piemēru», tiek atiestatīts tikai pašreizējais piemērs.

Gan pārlūkprogramma, gan serveris var tieši ģenerēt plūsmas diagrammu, neapmeklējot lapas elementus. Markdown komponents `Md` ielādē renderētāju tikai tad, ja sastop `mermaid` koda bloku.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Piekļuves slānis"]
    direction LR
    A["Vārteja<br>9000"] --> B["Pakalpojums"]
  end
  B ==>|Rakstīšana| C[("Uzglabāšana")]`)
```

- `mermaid(src)` sinhroni atgriež SVG virkni. Ja diagrammas tips nav atbalstīts vai nav mezglu, tiek atgriezta tukša virkne; `Md` saglabā sākotnējo koda bloku.
- `isFlowchart(src)` pārbauda tikai `flowchart` vai `graph` deklarāciju; atsevišķi importējot, tas neielādē izkārtojuma un zīmēšanas kodu.
- Ja nepieciešams nolasīt mezglu koordinātas, secīgi izsaukiet `parseFlow(src)`, `layoutGraph(parsed)` un `renderSvg(layout)`. Ja parsēšana neizdodas, `parseFlow` atgriež `null`.

## Izkārtojums

- Atbalstīti `TD`, `TB`, `BT`, `LR` un `RL`. Iegultām grupām virzienu var norādīt atsevišķi ar `direction`.
- Grupas virsraksts atrodas virs apmales, bet kreisā īsā līnija ir izlīdzināta ar apmali. Starpslāņu savien
- Telpus abās savienojuma pusēs var izlaist, piem., `A-->B`. Lietojiet `A & B --> C`, lai apvienotu zarus, un `A -.->|atkārtojums| A`, lai zīmētu cila cilpu.
- Mezglam var izmantot `<br>`, `\n` vai pārrakstiem iekšā rindas pārrīku, lai atdalītu rindas. Pirmajā rindā tiek rādīts nosaukums, nākamajās — apraksts ar mazāku fontu.
- Atbalstīti taisnstūra, noapaļotu stūru taisnstūra, kapsulas, cilindra, romba, apļa un apakšprocesu mezgli, kā arī taisnas, pārtrauktas un resnas līnijas un divvirzienu bultiņas.

Mezglu var rakstīt arī kā `A@{ shape: cyl, label: "数据库" }`. Netiek atbalstītās formas tiek rādītas kā taisstūris ar etiķeti. Savienojumiem var būt numuri; animācijas un pielāgotas līknes pagaidām netiek apstrādātas.

## Paplašināšana un validācija

- Pievienojot mezglu sintaksi, reģistrējiet sākuma un beigu simbolus un formu nosaukumus `node.js` formu tabulā. Garākus sākuma simbolus ievieto pirms īsākiem, piem., vispirms atpazīst `[[`, tad `[`.
- `scan.js` atbild par teikumu, atributu un etiķešu robežu noteikšanu. Pārrakstiem iekšā komatas, puspunktī un rindas pārrīki tiek saglabāti; atributu vērtībās iekavas var būt iekļautas. Stili joprojām tiek validēti atsevišķi ar `style.js`.
- `rank.js` izmanto eksplītu sākni, lai izietu cauri mezgliem, un noņem tikai atpakaļgaitas un dubulto malas, aprēķinot līmeņus. `route.js` piešķir portus saskaņā ar sākotnējiem savienojumiem; līknes tiek paraugdotas tikai tad, kad diagrammā ir savienojumu etiķetes.
- Pēc sintakses vai izkārtojuma izmaiņām palaiet `bun test test/mermaid.test.js test/dist.test.js`, lai pārbaudītu diagrammas struktūru, koordinātas un pēc pieprasījuma iekļauto elementu apjumu. Izmantojiet lapas demonstrāciju, lai pārbaudītu zarus, cila cilpas un grupas.

## Krāsu shēma

Ārējās grupas un savienojumu etiķetes ir caurspīdīgas, iekšējās grupas — gaiši pelēkas, mezgli — ar baltu fonu. Savienojumi pārtraucas pie etiķetes apmales, lai neietu caur tekstu. Noklusējumā ēnas netiek izmantotas.

- `--mmd-border` vienoti kontrolē grupu un mezglu apmales.
- `--mmd-accent` kontrolē virsraksta īso līniju, resno līniju un to etiķetes; noklusējumā tiek izmantota vietnes galvenā krāsa `--c-main`. `--mmd-line` kontrolē parastos savienojumus.
- `--mmd-fg` un `--mmd-sub` atsevišķi kontrolē galveno tekstu un skaidrojuma tekstu. Savienojumu etiķetes izmanto pusbiezo fontu, apmales krāsa sakrīt ar teksta krāsu, līnijas biezums tiek iestatīts atbilstoši teksta zīmju biezumam, resno līniju etiķetēm izmanto galveno krāsu, parasto etiķešu — skaidrojuma teksta krāsu.
- `--mmd-group` kontrolē iekšējo grupu fona krāsu, `--mmd-card` — mezglu fona krāsu. `--mmd-node` var pārrakstīt mezglu fona krāsu.
- Attēlā ar `style` vai `classDef` norādīta mezglu krāsu shēma ir prioritārā pret noklusējuma stilu.
