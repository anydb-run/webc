# Umrita Mermaid-flæðrit yfir í SVG

Í sýningarsvæðinu má skipta um geymslugrein, endurhæfingu við mistök og þjónustuhópa. Breyttu frumkóðanum til að fá forskoðun. Hvert dæmi varðveitir breytingar sínar aðskilið; þegar smellt er á „Endurstilla dæmi“ er aðeins núverandi dæmi endurstilt.

Vafri og þjónnir geta beint búið til flæðrita án þess að þurfa að fá aðgang að vefsíðuefnum. Markdown-þátturinn `Md` hleður ritkerfinu inn aðeins þegar hann rekst á `mermaid`-kóðablokk.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Aðgengislag"]
    direction LR
    A["Gátt<br>9000"] --> B["Þjónusta"]
  end
  B ==>|Skrifa| C[("Geymsla")]`)
```

- `mermaid(src)` skilar SVG-streng samfærandi. Ef myndgerð er óstuðnuð eða engir hnútar eru til staðar skilar hún tómri streng og `Md` varðveitir upprunalegu kóðablokkina.
- `isFlowchart(src)` athugar aðeins `flowchart`- eða `graph`-tilkynningu; þegar henni er einleitt hleðst hún ekki útfærslu- eða teiknikóða inn.
- Ef þörf er á að lesa hnútahnit má kalla `parseFlow(src)`, `layoutGraph(parsed)` og `renderSvg(layout)` í þessari röð. Ef greining tekst ekki skilar `parseFlow` gildið `null`.

## Uppsetning

- Styður `TD`, `TB`, `BT`, `LR` og `RL`. Hægt er að tilgreina sérstaka stefnu fyrir innfellda hópa með `direction`.
- Titill hóps er fyrir ofan rammann og stutta línin vinstra megin er stillt í jafnröð við rammann. Tengingar sem ganga milli laga fara út um miðlagann. Á þröngum skjá er hægt að fletta lárétt innan `Md`-myndarinnar.
- Hægt er að sleppa bilum beggja vegna tengingar, til dæmis `A-->B`. Notaðu `A & B --> C` til að sameina greinar og `A -.->|Endurhæfing| A` til að teikna sjálfslykkju.
- Hnúta má skipta í línur með `<br>`, `\n` eða nýrrar línu tákninu innan gætilætis. Fyrsta línan sýnir nafnið en næstu línur sýna lýsingu með minni leturstærð.
- Styður rétthyrnda, hringlaga rétthyrnda, kapsúlulaga, sívalningslaga, rombúlaga, hringlaga og undirferlis-hnúta, auk heilla lína, strikaðra lína, þykkra lína og tvíhliðarra.

Hnút má einnig skrifa sem `A@{ shape: cyl, label: "数据库" }`. Form sem ekki eru studd eru sýnd sem rétthyrningar með merkingunni. Tengingar geta borið númer; hreyfimyndir og sérsniðnar ferlar eru ekki meðhöndluð ennþá.

## Endurnýjan og staðfesting

- Þegar hnútasetningu er bætt við skaltu skrá byrjunar- og endatákn ásamt formheiti í formaskránni í `node.js`. Setja skal löng byrjunartákn fyrir skömmu táknin, til dæmis að mæla fyrst með `[[` og síðan með `[`.
- `scan.js` sér um að finna mörk setninga, eiginleika og merkja. Kommur, punktkommur og nýjar línur innan gætilætis varðveitast; svigrúmmar í gildum eiginleika geta flekkaðst. Stíll er samt staðfestur aðskilið af `style.js`.
- `rank.js` fer yfir hnúta með vísum stakka og fjarlægir afturhnífar og tvíteknu tengingar aðeins þegar lög eru reiknuð. `route.js` úthlitar höfum samkvæmt upprunalegum tengingum og sýnir ferla aðeins þegar myndin hefur tengimerkingar.
- Eftir breytingar á setningum eða uppsetningu skaltu keyra `bun test test/mermaid.test.js test/dist.test.js` til að skoða myndbyggingu, hnit og stærð þeirra hluta sem eru innleiddir að beiðni. Endurskoðaðu greinar, sjálfslykkjur og hópa með sýningarsíðunni.

## Litaval

Ysti hópinn og merkingar tenginga eru gegnsær, innfelldir hópar eru ljósgráir og hnútar hafa hvítan bakgrunn. Tengingar eru brotnar við ramma merkingsa til að forða því að þær fari yfir texta. Enginn skuggi er notaður sjálfsskipað.

- `--mmd-border` stjórnar rammum hópa og hnúta samkvæmt einni reglu.
- `--mmd-accent` stjórnar stuttri línunni við titil, þykkri línunni og merkingu hennar og notar aðallit vefsíðunnar `--c-main` sjálfsskipað. `--mmd-line` stjórnar venjulegum tengingum.
- `--mmd-fg` og `--mmd-sub` stýra aðaltexta og skýringartexta í sömu röð. Merkingar tenginga eru í hálfþykkri leturgerð, rammarnir eru í sama lit og textinn og línubreiddin er stillt eftir þykkt textastrika. Merkingar þykkra lína eru í aðallitinu en venjulegar merkingar í lit skýringartextans.
- `--mmd-group` stjórnar bakgrunnsliti innfelldra hópa en `--mmd-card` stjórnar bakgrunnsliti hnúta. `--mmd-node` getur yfirskrifað bakgrunnslit hnúta.
- Litaháð hnúta sem tilgreind er með `style` eða `classDef` í myndinni hefur forgang fram yfir sjálfsskipt útlit.
