# Kthimi i diagramit rrjedhës Mermaid në SVG

Në zonën e demonstrimit ndërroni degët e cache-s, përsëritjet e dështimeve dhe grupet e shërbimeve; ndryshoni kodin burimor për ta parë paraqitjen paraprake. Secili shembull i ruan ndryshimet e veta veçmas, dhe klikimi i 「Rikthe shembullin» rimazëson vetëm shembullin aktual.

Si shfletuesi, ashtu edhe serveri mund të gjenerojnë drejtpërdrejt diagramet rrjedhëse, pa pasur nevojë të aksesohen elementet e faqes. Komponenti Markdown `Md` e ngarkon renderuesin vetëm kur has një bllok kod `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Shtresa e aksesit"]
    direction LR
    A["Gateway<br>9000"] --> B["Shërbimi"]
  end
  B ==>|Shkrim| C[("Ruajtja")]`)
```

- `mermaid(src)` kthen në mënyrë sinkrone vargun SVG. Kur lloji i diagramit nuk mbështetet ose kur nuk ka nyje, kthen një varg bosë dhe `Md` e mban bllokun e kodit siç është.
- `isFlowchart(src)` kontrollon vetëm deklaratat `flowchart` ose `graph`; kur përdoret veçmas, nuk i ngarkon layout-in dhe kodin e vizatimit.
- Nëse nevojiten koordinatat e nyjeve, mund të thirren me radhë `parseFlow(src)`, `layoutGraph(parsed)` dhe `renderSvg(layout)`. Kur analizimi dështon, `parseFlow` kthen `null`.

## Layout-i

- Mbështet `TD`, `TB`, `BT`, `LR` dhe `RL`. Për grupimet e ndërthurura, drejtimi mund të caktohet veçmas me `direction`.
- Titulli i grupimit vendoset mbi kornizë, ndërsa vija e shkurtër e majtë rreshtohet me kornizën. Lidhjet ndërshtresore anashkalohen nga pjesa e jashtme e shtresës së mesme. Në ekranet e ngushta, brenda diagramit `Md` mund të bëhet shfletim horizontal.
- Hapat në të dyja anët e lidhjes mund të lihen bosh, p.sh. `A-->B`. Përdorni `A & B --> C` për të bashkuar degët dhe `A -.->|përsëritje| A` për të vizatuar një unazë vetiare.
- Nodat mund të ndahen në rreshta me `<br>`, `\n` ose me simbolet e ndërrimit të rreshtit brenda të thonjve. Rreshti i parë shfaq emrin, ndërsa rreshtat e mëvonshme shfaqin përshkrimin me gërma më të vogla.
- Mbështet nyje drejtkëndore, me kënde të rrumbullakosura, kapsulë, cilindrike, rombike, rrumbullake dhe nën-procese, si edhe vija të plota, të ndërprera, të trasha dhe shigjeta me dy drejtime.

Nodat mund të shkruhen edhe si `A@{ shape: cyl, label: "数据库" }`. Forma pa mbështetje shfaqen me një katror që mban etiketën. Lidhjet mund të kenë numër, ndërsa animacionet dhe kurbat e personalizuara për momentin nuk trajtohen.

## Zgjerime dhe verifikim

- Kur shtohet sintaksa e nodave, regjistrohen simbolet e fillimit dhe të mbylljes dhe emrat e formave në tabelën e formave në `node.js`. Simboli më i gjatë i fillimit vendoset para atij më të shkurtër, p.sh. së pari përputhet `[[` dhe më pas `[`.
- `scan.js` mban përgjegjësinë për lokalizimin e kufijve të deklarimeve, vetive dhe etiketave. Presjet, pikëzgjegjat dhe simbolet e ndërrimit të rreshtit brenda të thonjve ruhen, ndërsa kllapat në vlerat e vetive mund të vendosen brenda njëra-tjetrës. Stili vazhdon të validohet veçmas nga `style.js`.
- `rank.js` përdor një shteg eksplisit për të përshkuar nodat dhe heq anët e kthimit dhe anët e përsëdorura vetëm gjatë llogaritjes së shtresave. `route.js` cakton portet sipas lidhjeve origjinale dhe mat kurbat vetëm kur grafiku ka etiketa lidhjesh.
- Pas ndryshimeve në sintaksë ose në renditje, ekzekuto `bun test test/mermaid.test.js test/dist.test.js` për të kontrolluar strukturën e grafikut, koordinatat dhe peshën e importimeve me kërkesë. Përdor demonstrimin në faqe për të rikontrulluar degët, unazat vetiare dhe grupet.

## Skema e ngjyrave

Grupimi më i jashtëm dhe etiketat e lidhjeve janë transparente, grupimet e ndërthurura janë gri të zbehta, ndërsa nyjet kanë sfond të bardhë. Lidhjet ndërpriten pranë kornizës së etiketës, për të shmangur kalimin mbi tekst. Hijet nuk përdoren në mënyrë të parazgjedhur.

- `--mmd-border` kontrollon në mënyrë të unifikuar kornizat e grupimeve dhe nyjeve.
- `--mmd-accent` kontrollon vijën e shkurtër të titullit, vijën e trashë dhe etiketat e tyre; në mënyrë të parazgjedhur përdor ngjyrën kryesore të sitit `--c-main`. `--mmd-line` kontrollon lidhjet e zakonshme.
- `--mmd-fg` dhe `--mmd-sub` kontrollojnë përkatësisht tekstin kryesor dhe tekstin shpjegues. Etiketët e lidhjeve përdorin stil gjysmë të trashë, kornizat kanë të njëjtën ngjyrë me tekstin, trashësia e vijave caktohet sipas trashësisë së vijave të shkronjave, etiketët me vija të trasha përdorin ngjyrën kryesore, ndërsa etiketët e zakonshëm përdorin ngjyrën e tekstit shpjegues.
- `--mmd-group` kontrollon ngjyrën e sfondit të grupeve të anichuara, `--mmd-card` kontrollon ngjyrën e sfondit të nyjeve. `--mmd-node` mund ta mbulojë ngjyrën e sfondit të nyjeve.
- Në diagram, ngjyrat e nyjeve të caktuara me `style` ose `classDef` kanë përparësi mbi stilin parazgjedhur.
