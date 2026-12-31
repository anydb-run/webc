# Mermaid srauto diagramų konvertavimas į SVG

Demonstravimo zonoje perjunkite talpyklos šakas, nesėkmių kartojimą ir paslaugų grupes – pakanka redaguoti šaltinio kodą, kad iškart matytumėte peržiūrą. Kiekvieno pavyzdžio pakeitimai išsaugomi atskirai; paspaudus „Atkurti pavyzdį" atstatomas tik dabartinis pavyzdys.

Naršyklė ir serveris gali tiesiogiai generuoti srauto diagramas, nereikia pasiekti puslapio elementų. Markdown komponentas `Md` renderintuvą įkelia tik susidūręs su `mermaid` kodo bloku.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Prieigos sluoksnis"]
    direction LR
    A["Sujungimo taškas<br>9000"] --> B["Paslauga"]
  end
  B ==>|rašymas| C[("Saugykla")]`)
```

- `mermaid(src)` sinchroniškai grąžina SVG eilutę. Jei diagramos tipas nepalaikomas arba nėra mazgų, grą
- `isFlowchart(src)` tikrina tik `flowchart` arba `graph` deklaracijas; importuojant atskirai išdėstymo ir piešimo kodas neįkeliamas.
- Jei reikia perskaityti mazgų koordinates, galima nuosekliai iškviesti `parseFlow(src)`, `layoutGraph(parsed)` ir `renderSvg(layout)`. Parskaitymo klaidos atveju `parseFlow` grąžina `null`.

## Išdėstymas

- Palaikomi `TD`, `TB`, `BT`, `LR`, `RL`. Įterptoms grupėms kryptį galima atskirai nurodyti naudojant `direction`.
- Grupės pavadinimas rodomas virš rėmelio, kairėje esanti trumpa linija sulygiuota su rėmeliu. Tarp sluoksnių einančios linijos apvedamos iš vidurinio sluoksnio išorinės pusės. Siaurame ekrane `Md` diagramoje galima slinkti horizontaliai.
- Jungčių abiejose pusėse tarpai gali būti praleisti, pvz., `A-->B`. Norint sujungti šakas, naudokite `A & B --> C`, o savisukimui – `A -.->|Kartoti| A`.
- Mazgus galima skaidyti eilutėmis naudojant `<br>`, `\n` arba kabutėse esančius eilutės perėjimo simbolius. Pirmoje eilutėje rodomas pavadinimas, o tolesnėse – mažesniu šriftu pateikiamas paaiškinimas.
- Palaikomi stačiakampiai, suapvalintų kampų stačiakampiai, kapsulės, cilindrai, rombai, apskritimai ir subprocesų mazgai, taip pat ištisinės, punktyrinės, storos linijos ir abipusės strėlės.

Mazgus taip pat galima užrašyti formatu `A@{ shape: cyl, label: "数据库" }`. Nepalaikomos formos rodomos kaip stačiakampiai su žyma. Jungtys gali turėti numerius, tačiau kol kas animacija ir pasirinktinės kreivės neapdorojamos.

## Plėtra ir patikrinimas

- Pridėjus naujos mazgų sintaksės, `node.js` formų lentelėje reikia užregistruoti pradžios ir pabaigos ženklus bei formos pavadinimą. Ilgesni pradžios ženklai turi būti pateikti prieš trumpesnius, pvz., pirmiausia atpažįstamas `[[`, o tada `[`.
- `scan.js` atsako už sakinio, savybių ir žymų ribų nustatymą. Kabutėse esantys kableliai, taškai-kabutės ir eilutės perėjimai išsaugomi, o savybių reikšmių skliaustai gali būti įterpiami vienas į kitą. Stilių vis dar atskirai tikrina `style.js`.
- `rank.js` mazgus apeina naudodamas eksplicitinį steką, grįžtamasias ir pasikartojančias jungtis pašalindamas tik skaičiuojant lygius. `route.js` portus skirsto pagal pradinę jungčių tvarką, o kreives generuoja tik tada, kai diagramoje yra jungčių žymos.
- Pakeitus sintaksę ar išdėstymą, paleiskite `bun test test/mermaid.test.js test/dist.test.js`, kad patikrintumėte diagramos struktūrą, koordinates ir pagal poreikį įtraukiamo kodo tūrį. Puslapio demonstracijoje dar kartą patikrinkite šakas, savisukimus ir grupes.

## Spalvų schema

Pačios išorinės grupės ir jungčių žymos – skaidrios, įterptos grupės – šviesiai pilkos, mazgai – baltame fone. Jungtys nutrūksta ties žymos rėmeliu, kad nepersectų teksto. Pagal nutylėjimą šešėliai nenaudojami.

- `--mmd-border` vienodai valdo grupių ir mazgų rėmelius.
- `--mmd-accent` valdo pavadinimų trumpas linijas, storas linijas ir jų žymas; pagal nutylėjimą naudojama svetainės pagrindinė spalva `--c-main`. `--mmd-line` valdo įprastas jungtis.
- `--mmd-fg` ir `--mmd-sub` atitinkamai valdo pagrindinį ir aprašomąjį tekstą. Jungčių žymos rašomos pusiau paryškintu šriftu, rėmelis ir tekstas tos pačios spalvos, linijos plotis nustatomas pagal rašto brūkšnelio storį; storų linijų žymos – pagrindine spalva, įprastų – aprašomojo teksto spalva.
- `--mmd-group` valdo įterptų grupių fono spalvą, `--mmd-card` – mazgų fono spalvą. `--mmd-node` gali pakeisti mazgų fono spalvą.
- Diagramoje `style` arba `classDef` nurodytos mazgų spalvos turi pirmenybę prieš numatytuosius stilius.
